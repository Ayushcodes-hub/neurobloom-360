# NeuroBloom: one parent login for both portals

This update keeps the parent's existing Supabase login. The parent can switch between the Parent Portal and Child Portal without signing out, choose a child profile in the play portal, and launch an assignment for that selected child.

## Apply the update

1. Back up the current frontend.
2. Replace the project's `src` folder with this ZIP's `src` folder.
3. Replace `game-session-functions.sql` in the project root.
4. In Supabase SQL Editor, run the complete `game-session-functions.sql` file from this ZIP.
5. Refresh the app. Sign in using the parent's normal credentials, then use **Switch to Child Portal** in the top bar.
6. Choose the child's profile and launch an activity that has been released by the parent.

## Security behavior

The session RPCs require an authenticated, active profile with role `parent`. They verify that the selected child is owned or linked by that parent through `children.created_by`, `guardian_children`, or `child_accounts.linked_by`. They also require the assignment to belong to that child, be active, be within its date window, be parent-released, and reference a published game. Finishing a session repeats the parent-child and assignment-release checks.

The old one-argument / child-account RPC signatures are not removed by this migration. The updated frontend calls the new overloads with both `target_assignment` and `target_child` (and supplies `target_child` when finishing). No RLS policies are relaxed by this update.

## Important

This update changes the game session start/finish flow and portal switching. It does not turn the current shared multiple-choice game engine into 30 individually bespoke mechanics. It also has not been tested against your live Supabase project; apply the SQL and test with an actual parent-owned child and a released assignment.
