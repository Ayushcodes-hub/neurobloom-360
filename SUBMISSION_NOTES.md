# NeuroBloom - Submission Notes

## Project
NeuroBloom: Role-based child development, family coordination and clinical workspace.

## Repository
https://github.com/Ayushcodes-hub/neurobloom-360

## Development branch
feature/ayush-doctor-admin

## Main technologies
- React
- Vite
- JavaScript
- Supabase Authentication
- Supabase PostgreSQL
- PostgreSQL Row Level Security
- Lucide React
- Recharts

## Implemented platform areas
- Role-aware administrator, doctor, parent and child workspaces.
- Supabase authentication and profile-based access.
- Doctor credential verification workflow.
- Administrator patient registration and guardian linking.
- Doctor assignment and assigned-patient access.
- Parent complaint submission.
- Doctor complaint inbox and atomic complaint claiming.
- Parent visibility of assigned doctor.
- Private parent-doctor conversation interface.
- Clinical assessment documentation.
- Care plans and prescription drafts.
- Doctor-assigned cognitive activities.
- Appointment and referral workflows.
- Activity and progress-related portal modules.
- Administrative audit and platform management interfaces.

## Verified during development
- Production frontend build completed successfully.
- Parent registration and child linking were tested.
- Parent complaint submission was tested.
- Verified doctor successfully claimed the demonstration complaint.
- Supabase showed the complaint assigned to the verified doctor.
- The assigned patient appeared in the doctor's patient workspace.
- Parent portal displayed the assigned doctor and private conversation entry.
- Latest doctor messaging frontend changes were committed and pushed.

## Important final demonstration checks
- Send a parent message and verify it appears in the doctor's conversation.
- Reply as the doctor and verify the parent receives it.
- Verify parent-controlled activity release and child activity visibility.
- Verify access restrictions using separate account roles.

## Known submission limitations
- A successful frontend build does not prove every database workflow works end-to-end.
- Parent-doctor message delivery still requires an actual send-and-receive test.
- The repository branch does not currently contain a Supabase migrations directory. Include the authoritative database schema and RLS SQL export separately if required by the submission rules.
- Do not describe the platform as a certified medical device or diagnostic system.
- Do not use real children's personal or clinical information in the demonstration.

## Responsible use
NeuroBloom supports family coordination, clinical documentation and cognitive engagement. It does not replace professional diagnosis, treatment or qualified clinical judgment.
