-- NeuroBloom: remove broad temporary development RLS policies.
-- Review first. This preserves the named role-based policies.
-- Run only after confirming the temporary policies are no longer needed.

DROP POLICY IF EXISTS "Temporary authenticated assignment insert"
ON public.game_assignments;

DROP POLICY IF EXISTS "Temporary authenticated assignment read"
ON public.game_assignments;

DROP POLICY IF EXISTS "Temporary authenticated assignment update"
ON public.game_assignments;

DROP POLICY IF EXISTS "temporary_development_access"
ON public.game_assignments;

DROP POLICY IF EXISTS "temporary_development_access"
ON public.game_catalog;

DROP POLICY IF EXISTS "temporary_development_access"
ON public.game_sessions;

DROP POLICY IF EXISTS "Temporary authenticated prescription access"
ON public.prescriptions;

DROP POLICY IF EXISTS "temporary_development_access"
ON public.prescriptions;
