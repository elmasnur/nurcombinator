CREATE OR REPLACE FUNCTION public.has_role(p_user uuid, p_role user_role)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ select p_user = auth.uid() and exists (select 1 from public.user_roles ur where ur.user_id = p_user and ur.role = p_role); $$;

CREATE OR REPLACE FUNCTION public.is_admin_or_mod(p_user uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ select p_user = auth.uid() and (public.has_role(p_user,'admin') or public.has_role(p_user,'moderator')); $$;

CREATE OR REPLACE FUNCTION public.is_project_member(p_project_id uuid, p_user_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT p_user_id = auth.uid() AND EXISTS (SELECT 1 FROM public.project_members WHERE project_id = p_project_id AND user_id = p_user_id); $$;

CREATE OR REPLACE FUNCTION public.is_project_owner(p_project_id uuid, p_user_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT p_user_id = auth.uid() AND EXISTS (SELECT 1 FROM public.projects WHERE id = p_project_id AND owner_id = p_user_id); $$;

CREATE OR REPLACE FUNCTION public.is_project_team(p_project_id uuid, p_user_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT p_user_id = auth.uid() AND EXISTS (SELECT 1 FROM public.project_members WHERE project_id = p_project_id AND user_id = p_user_id AND role IN ('owner','core','moderator','editor')); $$;

CREATE OR REPLACE FUNCTION public.is_verified_user(p_user uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ select p_user = auth.uid() and (
    exists (select 1 from public.profiles p where p.id = p_user and coalesce(p.trust_level,0) >= 2)
    or public.has_role(p_user,'mentor') or public.is_admin_or_mod(p_user)); $$;

-- Protect trust_level
CREATE OR REPLACE FUNCTION public.protect_profile_trust_level()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$ begin
  if new.trust_level is distinct from old.trust_level
     and auth.uid() is not null and not public.has_role(auth.uid(),'admin') then
    raise exception 'trust_level can only be changed by admins';
  end if;
  return new;
end $$;
DROP TRIGGER IF EXISTS trg_profiles_protect_trust ON public.profiles;
CREATE TRIGGER trg_profiles_protect_trust BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_trust_level();

-- Applicants may only withdraw
CREATE OR REPLACE FUNCTION public.guard_application_update()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$ declare v_project uuid; begin
  if auth.uid() is null then return new; end if;
  select project_id into v_project from public.open_calls where id = old.open_call_id;
  if public.is_project_owner(v_project, auth.uid()) or public.is_project_team(v_project, auth.uid()) or public.is_admin_or_mod(auth.uid()) then
    return new;
  end if;
  if new.applicant_id <> old.applicant_id or new.open_call_id <> old.open_call_id then
    raise exception 'not allowed';
  end if;
  if new.status is distinct from old.status and new.status <> 'withdrawn' then
    raise exception 'applicants can only withdraw';
  end if;
  return new;
end $$;
DROP TRIGGER IF EXISTS trg_applications_guard ON public.applications;
CREATE TRIGGER trg_applications_guard BEFORE UPDATE ON public.applications
  FOR EACH ROW EXECUTE FUNCTION public.guard_application_update();

-- Applications only to visible open calls
DROP POLICY IF EXISTS applications_insert_self ON public.applications;
CREATE POLICY applications_insert_self ON public.applications FOR INSERT TO authenticated
  WITH CHECK (applicant_id = (select auth.uid()) AND status = 'submitted'
    AND EXISTS (SELECT 1 FROM public.open_calls oc WHERE oc.id = open_call_id AND oc.status = 'open'));

-- Roles: admin only
DROP POLICY IF EXISTS roles_admin_write ON public.user_roles;
DROP POLICY IF EXISTS roles_admin_update ON public.user_roles;
DROP POLICY IF EXISTS roles_admin_delete ON public.user_roles;
CREATE POLICY roles_admin_write ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK (public.has_role((select auth.uid()),'admin'));
CREATE POLICY roles_admin_update ON public.user_roles FOR UPDATE TO authenticated
  USING (public.has_role((select auth.uid()),'admin')) WITH CHECK (public.has_role((select auth.uid()),'admin'));
CREATE POLICY roles_admin_delete ON public.user_roles FOR DELETE TO authenticated
  USING (public.has_role((select auth.uid()),'admin'));

-- project_needs: only for visible projects
DROP POLICY IF EXISTS project_needs_read ON public.project_needs;
CREATE POLICY project_needs_read ON public.project_needs FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.projects p WHERE p.id = project_id));