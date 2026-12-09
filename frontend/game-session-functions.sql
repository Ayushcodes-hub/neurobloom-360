-- NeuroBloom: parent-authenticated child game sessions.
-- The parent uses the same login for both portals and selects a child profile.
-- A session is created only for a child owned/linked by the authenticated parent
-- and an active, published, parent-released assignment.

CREATE OR REPLACE FUNCTION public.start_child_game_session(
  target_assignment uuid,
  target_child uuid
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  new_session uuid;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = auth.uid()
      AND p.role = 'parent'
      AND p.account_status = 'active'
  ) THEN
    RAISE EXCEPTION 'An active parent account is required';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.children c
    WHERE c.id = target_child
      AND (
        c.created_by = auth.uid()
        OR EXISTS (
          SELECT 1 FROM public.guardian_children gc
          WHERE gc.guardian_id = auth.uid()
            AND gc.child_id = c.id
        )
        OR EXISTS (
          SELECT 1 FROM public.child_accounts ca
          WHERE ca.linked_by = auth.uid()
            AND ca.child_id = c.id
        )
      )
  ) THEN
    RAISE EXCEPTION 'You are not authorized to play for this child profile';
  END IF;

  INSERT INTO public.game_sessions
    (assignment_id, child_id, game_id, difficulty, completion_status)
  SELECT ga.id, ga.child_id, ga.game_id, ga.difficulty, 'in_progress'
  FROM public.game_assignments ga
  JOIN public.game_catalog gc ON gc.id = ga.game_id
  WHERE ga.id = target_assignment
    AND ga.child_id = target_child
    AND ga.status = 'active'
    AND ga.parent_released_at IS NOT NULL
    AND (ga.start_date IS NULL OR ga.start_date <= CURRENT_DATE)
    AND (ga.end_date IS NULL OR ga.end_date >= CURRENT_DATE)
    AND gc.is_published = true
  RETURNING id INTO new_session;

  IF new_session IS NULL THEN
    RAISE EXCEPTION 'This activity is not available or has not been released';
  END IF;

  RETURN new_session;
END;
$$;

REVOKE ALL ON FUNCTION public.start_child_game_session(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.start_child_game_session(uuid, uuid) TO authenticated;


CREATE OR REPLACE FUNCTION public.finish_child_game_session(
  target_session uuid,
  target_child uuid,
  final_attempts integer,
  final_correct_responses integer,
  final_hints_used integer,
  final_duration_seconds integer,
  final_status text DEFAULT 'completed'
)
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

  IF NOT EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = auth.uid()
      AND p.role = 'parent'
      AND p.account_status = 'active'
  ) THEN
    RAISE EXCEPTION 'An active parent account is required';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.children c
    WHERE c.id = target_child
      AND (
        c.created_by = auth.uid()
        OR EXISTS (
          SELECT 1 FROM public.guardian_children gc
          WHERE gc.guardian_id = auth.uid()
            AND gc.child_id = c.id
        )
        OR EXISTS (
          SELECT 1 FROM public.child_accounts ca
          WHERE ca.linked_by = auth.uid()
            AND ca.child_id = c.id
        )
      )
  ) THEN
    RAISE EXCEPTION 'You are not authorized to save progress for this child profile';
  END IF;

  IF final_attempts IS NULL OR final_attempts < 0
     OR final_correct_responses IS NULL OR final_correct_responses < 0
     OR final_hints_used IS NULL OR final_hints_used < 0
     OR final_duration_seconds IS NULL OR final_duration_seconds < 0
     OR final_status IS NULL
     OR final_status NOT IN ('completed', 'abandoned', 'interrupted') THEN
    RAISE EXCEPTION 'Invalid game session results';
  END IF;

  UPDATE public.game_sessions gs
  SET completed_at = now(),
      duration_seconds = LEAST(final_duration_seconds, 86400),
      attempts = final_attempts,
      correct_responses = LEAST(final_correct_responses, final_attempts),
      hints_used = final_hints_used,
      completion_status = final_status
  WHERE gs.id = target_session
    AND gs.child_id = target_child
    AND gs.completed_at IS NULL
    AND EXISTS (
      SELECT 1
      FROM public.game_assignments ga
      WHERE ga.id = gs.assignment_id
        AND ga.child_id = target_child
        AND ga.parent_released_at IS NOT NULL
        AND ga.status = 'active'
    );

  GET DIAGNOSTICS changed = ROW_COUNT;
  RETURN changed = 1;
END;
$$;

REVOKE ALL ON FUNCTION public.finish_child_game_session(uuid, uuid, integer, integer, integer, integer, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.finish_child_game_session(uuid, uuid, integer, integer, integer, integer, text) TO authenticated;

-- Ask PostgREST to reload the updated RPC signatures.
NOTIFY pgrst, 'reload schema';
