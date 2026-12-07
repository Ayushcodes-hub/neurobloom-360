
-- ============================================================
-- NEUROBLOOM DATABASE
-- Supabase PostgreSQL + Row Level Security
-- Run once in the Supabase SQL Editor.
-- ============================================================

create extension if not exists pgcrypto;

-- 1. USER PROFILES AND ROLES
create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    full_name text not null default 'NeuroBloom User',
    role text not null default 'child'
        check (role in ('child', 'parent', 'therapist', 'admin')),
    created_at timestamptz not null default now()
);

-- 2. CHILD PROFILES
create table if not exists public.children (
    id uuid primary key default gen_random_uuid(),
    user_id uuid unique references auth.users(id) on delete set null,
    created_by uuid not null references auth.users(id),
    display_name text not null,
    age integer check (age between 1 and 25),
    notes text,
    created_at timestamptz not null default now()
);

-- 3. PARENT / GUARDIAN LINKS
create table if not exists public.guardian_children (
    id uuid primary key default gen_random_uuid(),
    guardian_id uuid not null references auth.users(id) on delete cascade,
    child_id uuid not null references public.children(id) on delete cascade,
    created_at timestamptz not null default now(),
    unique (guardian_id, child_id)
);

-- 4. THERAPIST ASSIGNMENTS
create table if not exists public.therapist_children (
    id uuid primary key default gen_random_uuid(),
    therapist_id uuid not null references auth.users(id) on delete cascade,
    child_id uuid not null references public.children(id) on delete cascade,
    assigned_by uuid references auth.users(id),
    created_at timestamptz not null default now(),
    unique (therapist_id, child_id)
);

-- 5. ACTIVITIES
create table if not exists public.activities (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    description text,
    category text not null default 'general',
    difficulty text not null default 'beginner'
        check (difficulty in ('beginner', 'intermediate', 'advanced')),
    duration_minutes integer not null default 5,
    instructions jsonb not null default '[]'::jsonb,
    is_active boolean not null default true,
    created_at timestamptz not null default now()
);

-- 6. GAME / ACTIVITY SESSIONS
create table if not exists public.game_sessions (
    id uuid primary key default gen_random_uuid(),
    child_id uuid not null references public.children(id) on delete cascade,
    activity_id uuid references public.activities(id) on delete set null,
    score integer check (score between 0 and 100),
    duration_seconds integer not null default 0,
    feedback text,
    completed_at timestamptz not null default now()
);

-- 7. EDUCATIONAL RESOURCES
create table if not exists public.resources (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    description text,
    category text not null default 'general',
    url text,
    is_published boolean not null default false,
    created_at timestamptz not null default now()
);

-- Helpful indexes
create index if not exists idx_children_created_by
    on public.children(created_by);
create index if not exists idx_guardian_children_guardian
    on public.guardian_children(guardian_id);
create index if not exists idx_therapist_children_therapist
    on public.therapist_children(therapist_id);
create index if not exists idx_game_sessions_child
    on public.game_sessions(child_id);
create index if not exists idx_game_sessions_completed
    on public.game_sessions(completed_at desc);

-- ============================================================
-- SECURITY HELPERS
-- SECURITY DEFINER prevents recursive RLS checks.
-- ============================================================

create or replace function public.my_role()
returns text
language sql
stable
security definer
set search_path = public, auth
as $$
    select role
    from public.profiles
    where id = (select auth.uid())
    limit 1;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
    select coalesce(public.my_role() = 'admin', false);
$$;

create or replace function public.can_access_child(cid uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
    select
        public.is_admin()
        or exists (
            select 1
            from public.children c
            where c.id = cid
              and (
                  c.user_id = (select auth.uid())
                  or c.created_by = (select auth.uid())
              )
        )
        or exists (
            select 1
            from public.guardian_children gc
            where gc.child_id = cid
              and gc.guardian_id = (select auth.uid())
        )
        or exists (
            select 1
            from public.therapist_children tc
            where tc.child_id = cid
              and tc.therapist_id = (select auth.uid())
        );
$$;

-- Prevent a user from changing their own role through the API.
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
    if new.role is distinct from old.role
       and (select auth.uid()) is not null
       and not public.is_admin() then
        raise exception 'Only an administrator can change user roles';
    end if;
    return new;
end;
$$;

drop trigger if exists protect_profile_role_trigger
    on public.profiles;

create trigger protect_profile_role_trigger
before update on public.profiles
for each row execute function public.protect_profile_role();

-- Automatically create a profile for every new Supabase Auth user.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
    insert into public.profiles (id, full_name, role)
    values (
        new.id,
        coalesce(new.raw_user_meta_data ->> 'full_name', 'NeuroBloom User'),
        'child'
    )
    on conflict (id) do nothing;

    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.profiles enable row level security;
alter table public.children enable row level security;
alter table public.guardian_children enable row level security;
alter table public.therapist_children enable row level security;
alter table public.activities enable row level security;
alter table public.game_sessions enable row level security;
alter table public.resources enable row level security;

-- PROFILES
drop policy if exists profiles_read_self_or_admin on public.profiles;
create policy profiles_read_self_or_admin
on public.profiles for select to authenticated
using (id = (select auth.uid()) or public.is_admin());

drop policy if exists profiles_update_self_or_admin on public.profiles;
create policy profiles_update_self_or_admin
on public.profiles for update to authenticated
using (id = (select auth.uid()) or public.is_admin())
with check (id = (select auth.uid()) or public.is_admin());

drop policy if exists profiles_admin_read on public.profiles;
create policy profiles_admin_read
on public.profiles for select to authenticated
using (public.is_admin());

-- CHILDREN
drop policy if exists children_read_accessible on public.children;
create policy children_read_accessible
on public.children for select to authenticated
using (public.can_access_child(id));

drop policy if exists children_parent_create on public.children;
create policy children_parent_create
on public.children for insert to authenticated
with check (
    created_by = (select auth.uid())
    and public.my_role() in ('parent', 'admin')
);

drop policy if exists children_update_accessible on public.children;
create policy children_update_accessible
on public.children for update to authenticated
using (
    public.is_admin()
    or created_by = (select auth.uid())
)
with check (
    public.is_admin()
    or created_by = (select auth.uid())
);

drop policy if exists children_admin_delete on public.children;
create policy children_admin_delete
on public.children for delete to authenticated
using (public.is_admin());

-- GUARDIAN LINKS
drop policy if exists guardian_links_read on public.guardian_children;
create policy guardian_links_read
on public.guardian_children for select to authenticated
using (
    guardian_id = (select auth.uid())
    or public.is_admin()
    or public.can_access_child(child_id)
);

drop policy if exists guardian_links_parent_create on public.guardian_children;
create policy guardian_links_parent_create
on public.guardian_children for insert to authenticated
with check (
    guardian_id = (select auth.uid())
    and public.my_role() in ('parent', 'admin')
    and exists (
        select 1 from public.children c
        where c.id = child_id
          and c.created_by = (select auth.uid())
    )
);

drop policy if exists guardian_links_admin_delete on public.guardian_children;
create policy guardian_links_admin_delete
on public.guardian_children for delete to authenticated
using (public.is_admin());

-- THERAPIST ASSIGNMENTS: only admins create or remove assignments.
drop policy if exists therapist_links_read on public.therapist_children;
create policy therapist_links_read
on public.therapist_children for select to authenticated
using (
    therapist_id = (select auth.uid())
    or public.is_admin()
    or public.can_access_child(child_id)
);

drop policy if exists therapist_links_admin_insert on public.therapist_children;
create policy therapist_links_admin_insert
on public.therapist_children for insert to authenticated
with check (public.is_admin());

drop policy if exists therapist_links_admin_delete on public.therapist_children;
create policy therapist_links_admin_delete
on public.therapist_children for delete to authenticated
using (public.is_admin());

-- ACTIVITIES: authenticated users can read active activities.
drop policy if exists activities_read_active on public.activities;
create policy activities_read_active
on public.activities for select to authenticated
using (is_active or public.is_admin());

drop policy if exists activities_admin_manage on public.activities;
create policy activities_admin_manage
on public.activities for all to authenticated
using (public.is_admin())
with check (public.is_admin());

-- GAME SESSIONS
drop policy if exists sessions_read_accessible on public.game_sessions;
create policy sessions_read_accessible
on public.game_sessions for select to authenticated
using (public.can_access_child(child_id));

drop policy if exists sessions_insert_accessible on public.game_sessions;
create policy sessions_insert_accessible
on public.game_sessions for insert to authenticated
with check (
    public.can_access_child(child_id)
    and public.my_role() in ('child', 'parent', 'admin')
);

drop policy if exists sessions_admin_manage on public.game_sessions;
create policy sessions_admin_manage
on public.game_sessions for all to authenticated
using (public.is_admin())
with check (public.is_admin());

-- RESOURCES
drop policy if exists resources_read_published on public.resources;
create policy resources_read_published
on public.resources for select to authenticated
using (is_published or public.is_admin());

drop policy if exists resources_admin_manage on public.resources;
create policy resources_admin_manage
on public.resources for all to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Seed starter activities.
insert into public.activities
    (title, description, category, difficulty, duration_minutes, instructions)
values
(
    'Memory Garden',
    'Practice remembering visual patterns and sequences.',
    'memory',
    'beginner',
    5,
    '["Observe the pattern", "Remember the sequence", "Recreate the sequence"]'::jsonb
),
(
    'Focus Explorer',
    'Practice attention by identifying matching objects.',
    'attention',
    'beginner',
    5,
    '["Look at the objects", "Find the matching pair", "Complete the round"]'::jsonb
),
(
    'Emotion Match',
    'Explore emotional vocabulary and expression.',
    'emotional-learning',
    'beginner',
    5,
    '["Look at the situation", "Choose the matching emotion", "Reflect on your choice"]'::jsonb
)
on conflict do nothing;

-- Allow authenticated clients to call helper functions.
grant execute on function public.my_role() to authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.can_access_child(uuid) to authenticated;

-- ============================================================
-- END OF NEUROBLOOM SCHEMA
-- ============================================================
