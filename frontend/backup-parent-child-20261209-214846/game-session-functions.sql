-- NeuroBloom child game sessions: secure start/finish RPCs
-- Run after the parent_release_game_assignment function exists.
-- These functions allow a linked child account to record only sessions
-- for that child's active, parent-released assignments.

CREATE OR REPLACE FUNCTION public.start_child_game_session(target_assignment uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  linked_child uuid;
  target_game uuid;
  new_session uuid;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT ca.child_id
    INTO linked_child
  FROM public.child_accounts ca
  WHERE ca.user_id = auth.uid()
  LIMIT 1;

  IF linked_child IS NULL THEN
    RAISE EXCEPTION 'No child account is linked to this login';
  END IF;

  SELECT ga.game_id
    INTO target_game
  FROM public.game_assignments ga
  JOIN public.game_catalog gc ON gc.id = ga.game_id
  WHERE ga.id = target_assignment
    AND ga.child_id = linked_child
    AND ga.status = 'active'
    AND ga.parent_released_at IS NOT NULL
    AND (ga.start_date IS NULL OR ga.start_date <= CURRENT_DATE)
    AND (ga.end_date IS NULL OR ga.end_date >= CURRENT_DATE)
    AND gc.is_published = true;

  IF target_game IS NULL THEN
    RAISE EXCEPTION 'This activity is not available or has not been released';
  END IF;

  INSERT INTO public.game_sessions
    (assignment_id, child_id, game_id, difficulty, completion_status)
  SELECT ga.id, linked_child, target_game, ga.difficulty, 'in_progress'
  FROM public.game_assignments ga
  WHERE ga.id = target_assignment
  RETURNING id INTO new_session;

  RETURN new_session;
END;
$$;

REVOKE ALL ON FUNCTION public.start_child_game_session(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.start_child_game_session(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.finish_child_game_session(
  target_session uuid,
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
  linked_child uuid;
  changed integer;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT ca.child_id
    INTO linked_child
  FROM public.child_accounts ca
  WHERE ca.user_id = auth.uid()
  LIMIT 1;

  IF linked_child IS NULL THEN
    RAISE EXCEPTION 'No child account is linked to this login';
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
    AND gs.child_id = linked_child
    AND gs.completed_at IS NULL
    AND EXISTS (
      SELECT 1
      FROM public.game_assignments ga
      WHERE ga.id = gs.assignment_id
        AND ga.child_id = linked_child
        AND ga.parent_released_at IS NOT NULL
    );

  GET DIAGNOSTICS changed = ROW_COUNT;
  RETURN changed = 1;
END;
$$;

REVOKE ALL ON FUNCTION public.finish_child_game_session(uuid, integer, integer, integer, integer, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.finish_child_game_session(uuid, integer, integer, integer, integer, text) TO authenticated;
