-- NeuroBloom Parent / Doctor / Child workflow
ALTER TABLE public.game_assignments
  ADD COLUMN IF NOT EXISTS parent_released_at timestamptz;

CREATE TABLE IF NOT EXISTS public.care_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id uuid NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  complaint_id uuid NOT NULL REFERENCES public.parent_complaints(id) ON DELETE CASCADE,
  sender_id uuid NOT NULL REFERENCES public.profiles(id),
  recipient_id uuid NOT NULL REFERENCES public.profiles(id),
  body text NOT NULL CHECK (length(trim(body)) BETWEEN 1 AND 5000),
  created_at timestamptz NOT NULL DEFAULT now(),
  read_at timestamptz
);

CREATE INDEX IF NOT EXISTS care_messages_complaint_idx
  ON public.care_messages (complaint_id, created_at);
CREATE INDEX IF NOT EXISTS care_messages_recipient_idx
  ON public.care_messages (recipient_id);

ALTER TABLE public.care_messages ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT ON public.care_messages TO authenticated;

DROP POLICY IF EXISTS "care participants read messages" ON public.care_messages;
CREATE POLICY "care participants read messages"
ON public.care_messages FOR SELECT TO authenticated
USING (
  auth.uid() IN (sender_id, recipient_id)
  AND (public.is_guardian(child_id)
       OR public.is_assigned_doctor(child_id)
       OR public.is_platform_admin())
);

DROP POLICY IF EXISTS "care participants send messages" ON public.care_messages;
CREATE POLICY "care participants send messages"
ON public.care_messages FOR INSERT TO authenticated
WITH CHECK (
  sender_id = auth.uid()
  AND (public.is_guardian(child_id)
       OR public.is_assigned_doctor(child_id)
       OR public.is_platform_admin())
  AND EXISTS (
    SELECT 1
    FROM public.parent_complaints pc
    WHERE pc.id = care_messages.complaint_id
      AND pc.child_id = care_messages.child_id
      AND (
        (public.is_guardian(care_messages.child_id)
          AND pc.submitted_by = auth.uid()
          AND pc.assigned_doctor_id = care_messages.recipient_id)
        OR
        (public.is_assigned_doctor(care_messages.child_id)
          AND pc.assigned_doctor_id = auth.uid()
          AND pc.submitted_by = care_messages.recipient_id)
      )
  )
);

-- Verified doctors can see unassigned complaints in the shared inbox.
DROP POLICY IF EXISTS "verified doctors view open complaints" ON public.parent_complaints;
CREATE POLICY "verified doctors view open complaints"
ON public.parent_complaints FOR SELECT TO authenticated
USING (
  assigned_doctor_id IS NULL
  AND status IN ('submitted', 'available')
  AND EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.doctor_verifications dv ON dv.doctor_id = p.id
    WHERE p.id = auth.uid()
      AND p.role = 'doctor'
      AND p.account_status = 'active'
      AND dv.verification_status = 'verified'
  )
);

-- Atomic claim: only one doctor can claim an unassigned complaint.
CREATE OR REPLACE FUNCTION public.claim_parent_complaint(target_complaint uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  claimed_child uuid;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.profiles p
    JOIN public.doctor_verifications dv ON dv.doctor_id = p.id
    WHERE p.id = auth.uid()
      AND p.role = 'doctor'
      AND p.account_status = 'active'
      AND dv.verification_status = 'verified'
  ) THEN
    RAISE EXCEPTION 'Only an active verified doctor can claim complaints';
  END IF;

  UPDATE public.parent_complaints
  SET assigned_doctor_id = auth.uid(),
      status = 'under_review'
  WHERE id = target_complaint
    AND assigned_doctor_id IS NULL
    AND status IN ('submitted', 'available')
  RETURNING child_id INTO claimed_child;

  IF claimed_child IS NULL THEN
    RETURN false;
  END IF;

  INSERT INTO public.doctor_assignments
    (doctor_id, child_id, assigned_by, status)
  VALUES
    (auth.uid(), claimed_child, auth.uid(), 'active')
  ON CONFLICT (doctor_id, child_id)
  DO UPDATE SET
    status = 'active',
    assigned_by = EXCLUDED.assigned_by;

  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.claim_parent_complaint(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.claim_parent_complaint(uuid) TO authenticated;

-- Parent releases an assigned activity to the child-facing page.
CREATE OR REPLACE FUNCTION public.parent_release_game_assignment(target_assignment uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  changed integer;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  UPDATE public.game_assignments ga
  SET parent_released_at = now()
  WHERE ga.id = target_assignment
    AND ga.parent_released_at IS NULL
    AND public.is_guardian(ga.child_id)
    AND ga.status = 'active';

  GET DIAGNOSTICS changed = ROW_COUNT;
  RETURN changed = 1;
END;
$$;

REVOKE ALL ON FUNCTION public.parent_release_game_assignment(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.parent_release_game_assignment(uuid) TO authenticated;