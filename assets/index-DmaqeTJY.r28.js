const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./seed-70QlMN6n.r28.js","./remit-topremit-BZtYB9xH.r28.js","./person-photos-CDA1OqPY.r28.js","./client-DMAr6NQi.r28.js","./index-B0OvNer5.r28.js","./side-by-side-BAI-_VjM.r28.js","./jsx-runtime-u17CrQMm.r28.js","./demo-personas-BjWxvJ_n.r28.js","./demo-dock-4_Su8Ldl.r28.js","./journeys-C9LSpbRd.r28.js","./employer-photos--tSDdWuE.r28.js","./index-notnShn7.r28.js","./users-BofDNQxA.r28.js","./scenario-guides-Dsqt7JJA.r28.js","./provider-cases-MYtDsxwV.r28.js","./switch-cover-BogFeR0l.r28.js","./backoffice-YMmQJz1w.r28.js","./building-2-DQYpYBkn.r28.js","./index-BEGE9IAw.r28.js","./useCanGoBack-9feve2Nx.r28.js","./index-DaPUZoeI.r28.js","./useMutation-BxbdY2lP.r28.js","./routeTree.gen-DT-uE_P-.r28.js","./client-BfaRYE9_.r28.js","./quick-login-Ct0Sq8ER.r28.js","./demo-handoff-CiPfohEZ.r28.js","./chevron-up-BVvUD_zi.r28.js","./handoff-card-X_m--tWs.r28.js"])))=>i.map(i=>d[i]);
function _mergeNamespaces(e,r){for(var M=0;M<r.length;M++){const Hn=r[M];if(typeof Hn!="string"&&!Array.isArray(Hn)){for(const $n in Hn)if($n!=="default"&&!($n in e)){const qn=Object.getOwnPropertyDescriptor(Hn,$n);qn&&Object.defineProperty(e,$n,qn.get?qn:{enumerable:!0,get:()=>Hn[$n]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const $n of document.querySelectorAll('link[rel="modulepreload"]'))Hn($n);new MutationObserver($n=>{for(const qn of $n)if(qn.type==="childList")for(const Xn of qn.addedNodes)Xn.tagName==="LINK"&&Xn.rel==="modulepreload"&&Hn(Xn)}).observe(document,{childList:!0,subtree:!0});function M($n){const qn={};return $n.integrity&&(qn.integrity=$n.integrity),$n.referrerPolicy&&(qn.referrerPolicy=$n.referrerPolicy),$n.crossOrigin==="use-credentials"?qn.credentials="include":$n.crossOrigin==="anonymous"?qn.credentials="omit":qn.credentials="same-origin",qn}function Hn($n){if($n.ep)return;$n.ep=!0;const qn=M($n);fetch($n.href,qn)}})();const scriptRel="modulepreload",assetsURL=function(e,r){return new URL(e,r).href},seen={},__vitePreload=function(r,M,Hn){let $n=Promise.resolve();if(M&&M.length>0){let Jn=function(Zn){return Promise.all(Zn.map(tr=>Promise.resolve(tr).then(lr=>({status:"fulfilled",value:lr}),lr=>({status:"rejected",reason:lr}))))};const Xn=document.getElementsByTagName("link"),Yn=document.querySelector("meta[property=csp-nonce]"),Kn=Yn?.nonce||Yn?.getAttribute("nonce");$n=Jn(M.map(Zn=>{if(Zn=assetsURL(Zn,Hn),Zn in seen)return;seen[Zn]=!0;const tr=Zn.endsWith(".css"),lr=tr?'[rel="stylesheet"]':"";if(Hn)for(let _r=Xn.length-1;_r>=0;_r--){const br=Xn[_r];if(br.href===Zn&&(!tr||br.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${Zn}"]${lr}`))return;const dr=document.createElement("link");if(dr.rel=tr?"stylesheet":scriptRel,tr||(dr.as="script"),dr.crossOrigin="",dr.href=Zn,Kn&&dr.setAttribute("nonce",Kn),document.head.appendChild(dr),tr)return new Promise((_r,br)=>{dr.addEventListener("load",_r),dr.addEventListener("error",()=>br(new Error(`Unable to preload CSS for ${Zn}`)))})}))}function qn(Xn){const Yn=new Event("vite:preloadError",{cancelable:!0});if(Yn.payload=Xn,window.dispatchEvent(Yn),!Yn.defaultPrevented)throw Xn}return $n.then(Xn=>{for(const Yn of Xn||[])Yn.status==="rejected"&&qn(Yn.reason);return r().catch(qn)})},PANE_PREFIX="naya-pane:";function paneId(){try{return window.name?.startsWith(PANE_PREFIX)?window.name.slice(PANE_PREFIX.length):null}catch{return null}}function isPane(){return paneId()!==null&&window.parent!==window}function prefixedStorage(e,r){const M=()=>{const $n=[];for(let qn=0;qn<e.length;qn++){const Xn=e.key(qn);Xn?.startsWith(r)&&$n.push(Xn.slice(r.length))}return $n};return{getItem:$n=>e.getItem(r+$n),setItem:($n,qn)=>e.setItem(r+$n,String(qn)),removeItem:$n=>e.removeItem(r+$n),clear:()=>M().forEach($n=>e.removeItem(r+$n)),key:$n=>M()[$n]??null,get length(){return M().length}}}if(typeof window<"u"&&isPane())try{const e=window.localStorage;Object.defineProperty(window,"localStorage",{value:prefixedStorage(e,`pane:${paneId()}:`),configurable:!0})}catch{}const __vite_glob_0_0=`-- Enum of app roles
create type public.app_role as enum (
  'worker',
  'employer',
  'manpower_origin',
  'manpower_destination',
  'remittance_provider',
  'lender_provider',
  'admin'
);

-- Profiles table
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  phone text,
  primary_role public.app_role,
  locale text default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

grant select, insert, update, delete on public.profiles to authenticated;
grant all on public.profiles to service_role;

alter table public.profiles enable row level security;

create policy "Profiles readable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- User roles table
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

create index idx_user_roles_user_id on public.user_roles(user_id);

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

alter table public.user_roles enable row level security;

-- Security-definer role checker (avoids RLS recursion)
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create policy "Users can view their own roles"
  on public.user_roles for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Admins can view all roles"
  on public.user_roles for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can manage roles"
  on public.user_roles for all
  to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- Auto-create profile + assign initial role on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role public.app_role;
begin
  insert into public.profiles (id, full_name, avatar_url, phone, primary_role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url',
    new.phone,
    (nullif(new.raw_user_meta_data ->> 'role', ''))::public.app_role
  );

  v_role := (nullif(new.raw_user_meta_data ->> 'role', ''))::public.app_role;
  if v_role is null then
    v_role := 'worker';
  end if;

  insert into public.user_roles (user_id, role)
  values (new.id, v_role)
  on conflict do nothing;

  return new;
exception when others then
  -- swallow so signup never fails on metadata edge cases
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Keep profiles.updated_at fresh
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.tg_set_updated_at();
`,__vite_glob_0_1=`alter function public.tg_set_updated_at() set search_path = public;

revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.tg_set_updated_at() from public, anon, authenticated;
`,__vite_glob_0_2=`
-- =========================================================
-- Helpers
-- =========================================================
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

-- =========================================================
-- EMPLOYERS
-- =========================================================
CREATE TABLE public.employers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  company_name text NOT NULL,
  industry text,
  country text,
  city text,
  address text,
  website text,
  logo_url text,
  contact_email text,
  contact_phone text,
  verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.employers TO authenticated;
GRANT ALL ON public.employers TO service_role;
ALTER TABLE public.employers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Employers viewable by authenticated" ON public.employers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Owner can insert employer" ON public.employers FOR INSERT TO authenticated WITH CHECK (auth.uid() = owner_user_id);
CREATE POLICY "Owner can update employer" ON public.employers FOR UPDATE TO authenticated USING (auth.uid() = owner_user_id) WITH CHECK (auth.uid() = owner_user_id);
CREATE POLICY "Admin can manage employers" ON public.employers FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_employers_updated BEFORE UPDATE ON public.employers FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- WORKERS  (one worker -> one employer; one employer -> many workers)
-- =========================================================
CREATE TABLE public.workers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  employer_id uuid REFERENCES public.employers(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'available', -- available | employed | inactive
  headline text,
  bio text,
  date_of_birth date,
  gender text,
  nationality text,
  current_country text,
  current_city text,
  passport_number text,
  passport_expiry date,
  hired_at date,
  contract_end date,
  salary_amount numeric(12,2),
  salary_currency text DEFAULT 'SGD',
  role_title text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_workers_employer ON public.workers(employer_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.workers TO authenticated;
GRANT ALL ON public.workers TO service_role;
ALTER TABLE public.workers ENABLE ROW LEVEL SECURITY;

-- helper to check if a user owns the employer of a worker
CREATE OR REPLACE FUNCTION public.is_worker_employer(_worker_id uuid, _user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.workers w
    JOIN public.employers e ON e.id = w.employer_id
    WHERE w.id = _worker_id AND e.owner_user_id = _user_id
  );
$$;

CREATE POLICY "Workers viewable by self or their employer or admin" ON public.workers FOR SELECT TO authenticated
  USING (
    auth.uid() = user_id
    OR EXISTS (SELECT 1 FROM public.employers e WHERE e.id = workers.employer_id AND e.owner_user_id = auth.uid())
    OR public.has_role(auth.uid(), 'admin')
  );
CREATE POLICY "Worker can insert own record" ON public.workers FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Worker can update own record" ON public.workers FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Employer can update their worker" ON public.workers FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.employers e WHERE e.id = workers.employer_id AND e.owner_user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.employers e WHERE e.id = workers.employer_id AND e.owner_user_id = auth.uid()));
CREATE POLICY "Admin manage workers" ON public.workers FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_workers_updated BEFORE UPDATE ON public.workers FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- Reusable policy pattern via helper for worker-owned rows
-- =========================================================
CREATE OR REPLACE FUNCTION public.can_view_worker(_worker_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.workers w
    WHERE w.id = _worker_id
      AND (
        w.user_id = auth.uid()
        OR EXISTS (SELECT 1 FROM public.employers e WHERE e.id = w.employer_id AND e.owner_user_id = auth.uid())
        OR public.has_role(auth.uid(), 'admin')
      )
  );
$$;

CREATE OR REPLACE FUNCTION public.is_worker_self(_worker_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.workers w WHERE w.id = _worker_id AND w.user_id = auth.uid());
$$;

-- =========================================================
-- WORKER JOB PROFILE
-- =========================================================
CREATE TABLE public.worker_job_profile (
  worker_id uuid PRIMARY KEY REFERENCES public.workers(id) ON DELETE CASCADE,
  availability_mode text, -- immediate | after
  available_from_months int,
  desired_countries text[] DEFAULT '{}',
  desired_categories text[] DEFAULT '{}',
  desired_salary_min numeric(12,2),
  desired_salary_max numeric(12,2),
  desired_currency text DEFAULT 'SGD',
  resume_url text,
  video_url text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_job_profile TO authenticated;
GRANT ALL ON public.worker_job_profile TO service_role;
ALTER TABLE public.worker_job_profile ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wjp view" ON public.worker_job_profile FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "wjp self write" ON public.worker_job_profile FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));
CREATE POLICY "wjp admin" ON public.worker_job_profile FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_wjp_updated BEFORE UPDATE ON public.worker_job_profile FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- WORKER SCORES
-- =========================================================
CREATE TABLE public.worker_scores (
  worker_id uuid PRIMARY KEY REFERENCES public.workers(id) ON DELETE CASCADE,
  score int NOT NULL DEFAULT 0,
  tier text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_scores TO authenticated;
GRANT ALL ON public.worker_scores TO service_role;
ALTER TABLE public.worker_scores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "scores view" ON public.worker_scores FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "scores self write" ON public.worker_scores FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));
CREATE POLICY "scores admin" ON public.worker_scores FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_scores_updated BEFORE UPDATE ON public.worker_scores FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- Repeated helper for worker-owned child tables
-- =========================================================
-- experiences
CREATE TABLE public.worker_experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  title text NOT NULL,
  company text,
  country text,
  start_date date,
  end_date date,
  description text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_wexp_worker ON public.worker_experiences(worker_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_experiences TO authenticated;
GRANT ALL ON public.worker_experiences TO service_role;
ALTER TABLE public.worker_experiences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wexp view" ON public.worker_experiences FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "wexp write" ON public.worker_experiences FOR ALL TO authenticated USING (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin')) WITH CHECK (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin'));

-- education
CREATE TABLE public.worker_education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  title text NOT NULL,
  institution text,
  year text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_wedu_worker ON public.worker_education(worker_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_education TO authenticated;
GRANT ALL ON public.worker_education TO service_role;
ALTER TABLE public.worker_education ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wedu view" ON public.worker_education FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "wedu write" ON public.worker_education FOR ALL TO authenticated USING (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin')) WITH CHECK (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin'));

-- languages
CREATE TABLE public.worker_languages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  name text NOT NULL,
  level text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_wlang_worker ON public.worker_languages(worker_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_languages TO authenticated;
GRANT ALL ON public.worker_languages TO service_role;
ALTER TABLE public.worker_languages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wlang view" ON public.worker_languages FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "wlang write" ON public.worker_languages FOR ALL TO authenticated USING (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin')) WITH CHECK (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin'));

-- skills
CREATE TABLE public.worker_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (worker_id, name)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_skills TO authenticated;
GRANT ALL ON public.worker_skills TO service_role;
ALTER TABLE public.worker_skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wskill view" ON public.worker_skills FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "wskill write" ON public.worker_skills FOR ALL TO authenticated USING (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin')) WITH CHECK (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin'));

-- licenses
CREATE TABLE public.worker_licenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  name text NOT NULL,
  expiry date,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_wlic_worker ON public.worker_licenses(worker_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_licenses TO authenticated;
GRANT ALL ON public.worker_licenses TO service_role;
ALTER TABLE public.worker_licenses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wlic view" ON public.worker_licenses FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "wlic write" ON public.worker_licenses FOR ALL TO authenticated USING (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin')) WITH CHECK (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin'));

-- certifications
CREATE TABLE public.worker_certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  cert_key text NOT NULL,
  title text NOT NULL,
  points int DEFAULT 0,
  earned_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (worker_id, cert_key)
);
CREATE INDEX ix_wcert_worker ON public.worker_certifications(worker_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_certifications TO authenticated;
GRANT ALL ON public.worker_certifications TO service_role;
ALTER TABLE public.worker_certifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wcert view" ON public.worker_certifications FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "wcert write" ON public.worker_certifications FOR ALL TO authenticated USING (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin')) WITH CHECK (public.is_worker_self(worker_id) OR public.has_role(auth.uid(),'admin'));

-- =========================================================
-- JOBS
-- =========================================================
CREATE TABLE public.jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  title text NOT NULL,
  category text,
  country text,
  city text,
  description text,
  requirements text,
  salary_min numeric(12,2),
  salary_max numeric(12,2),
  currency text DEFAULT 'SGD',
  employment_type text, -- full_time | part_time | contract
  status text NOT NULL DEFAULT 'open', -- open | paused | closed
  posted_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_jobs_employer ON public.jobs(employer_id);
CREATE INDEX ix_jobs_status ON public.jobs(status);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.jobs TO authenticated;
GRANT ALL ON public.jobs TO service_role;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "jobs viewable by authenticated" ON public.jobs FOR SELECT TO authenticated USING (true);
CREATE POLICY "jobs employer manage" ON public.jobs FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.employers e WHERE e.id = jobs.employer_id AND e.owner_user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.employers e WHERE e.id = jobs.employer_id AND e.owner_user_id = auth.uid()));
CREATE POLICY "jobs admin" ON public.jobs FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_jobs_updated BEFORE UPDATE ON public.jobs FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- JOB APPLICATIONS
-- =========================================================
CREATE TABLE public.job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'applied', -- applied | shortlisted | interview | offered | hired | rejected | withdrawn
  cover_note text,
  applied_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (job_id, worker_id)
);
CREATE INDEX ix_app_job ON public.job_applications(job_id);
CREATE INDEX ix_app_worker ON public.job_applications(worker_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.job_applications TO authenticated;
GRANT ALL ON public.job_applications TO service_role;
ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "app view worker or job employer" ON public.job_applications FOR SELECT TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.workers w WHERE w.id = job_applications.worker_id AND w.user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.jobs j JOIN public.employers e ON e.id = j.employer_id WHERE j.id = job_applications.job_id AND e.owner_user_id = auth.uid())
    OR public.has_role(auth.uid(),'admin')
  );
CREATE POLICY "app worker insert" ON public.job_applications FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.workers w WHERE w.id = job_applications.worker_id AND w.user_id = auth.uid()));
CREATE POLICY "app worker update own" ON public.job_applications FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.workers w WHERE w.id = job_applications.worker_id AND w.user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.workers w WHERE w.id = job_applications.worker_id AND w.user_id = auth.uid()));
CREATE POLICY "app employer update" ON public.job_applications FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.jobs j JOIN public.employers e ON e.id = j.employer_id WHERE j.id = job_applications.job_id AND e.owner_user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.jobs j JOIN public.employers e ON e.id = j.employer_id WHERE j.id = job_applications.job_id AND e.owner_user_id = auth.uid()));
CREATE POLICY "app admin" ON public.job_applications FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_app_updated BEFORE UPDATE ON public.job_applications FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- INTERVIEWS
-- =========================================================
CREATE TABLE public.interviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.job_applications(id) ON DELETE CASCADE,
  scheduled_at timestamptz NOT NULL,
  mode text NOT NULL DEFAULT 'video', -- video | phone | in_person
  location text,
  notes text,
  status text NOT NULL DEFAULT 'scheduled', -- scheduled | completed | cancelled | no_show
  outcome text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_int_app ON public.interviews(application_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.interviews TO authenticated;
GRANT ALL ON public.interviews TO service_role;
ALTER TABLE public.interviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "int visibility" ON public.interviews FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.job_applications a
      JOIN public.jobs j ON j.id = a.job_id
      JOIN public.employers e ON e.id = j.employer_id
      JOIN public.workers w ON w.id = a.worker_id
      WHERE a.id = interviews.application_id AND (e.owner_user_id = auth.uid() OR w.user_id = auth.uid())
    )
    OR public.has_role(auth.uid(),'admin')
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.job_applications a
      JOIN public.jobs j ON j.id = a.job_id
      JOIN public.employers e ON e.id = j.employer_id
      JOIN public.workers w ON w.id = a.worker_id
      WHERE a.id = interviews.application_id AND (e.owner_user_id = auth.uid() OR w.user_id = auth.uid())
    )
    OR public.has_role(auth.uid(),'admin')
  );
CREATE TRIGGER trg_int_updated BEFORE UPDATE ON public.interviews FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- OFFERS
-- =========================================================
CREATE TABLE public.offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL UNIQUE REFERENCES public.job_applications(id) ON DELETE CASCADE,
  salary_amount numeric(12,2) NOT NULL,
  salary_currency text NOT NULL DEFAULT 'SGD',
  start_date date,
  contract_months int,
  benefits text,
  status text NOT NULL DEFAULT 'sent', -- sent | accepted | declined | expired
  sent_at timestamptz NOT NULL DEFAULT now(),
  responded_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.offers TO authenticated;
GRANT ALL ON public.offers TO service_role;
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "offers visibility" ON public.offers FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.job_applications a
      JOIN public.jobs j ON j.id = a.job_id
      JOIN public.employers e ON e.id = j.employer_id
      JOIN public.workers w ON w.id = a.worker_id
      WHERE a.id = offers.application_id AND (e.owner_user_id = auth.uid() OR w.user_id = auth.uid())
    ) OR public.has_role(auth.uid(),'admin')
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.job_applications a
      JOIN public.jobs j ON j.id = a.job_id
      JOIN public.employers e ON e.id = j.employer_id
      JOIN public.workers w ON w.id = a.worker_id
      WHERE a.id = offers.application_id AND (e.owner_user_id = auth.uid() OR w.user_id = auth.uid())
    ) OR public.has_role(auth.uid(),'admin')
  );
CREATE TRIGGER trg_offers_updated BEFORE UPDATE ON public.offers FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- HIRING CASES  (post-offer: documents, escrow, arrival)
-- =========================================================
CREATE TABLE public.hiring_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  offer_id uuid REFERENCES public.offers(id) ON DELETE SET NULL,
  stage text NOT NULL DEFAULT 'documents', -- documents | deposit | insurance | processing | arrival | complete
  deposit_amount numeric(12,2),
  deposit_paid boolean DEFAULT false,
  insurance_ref text,
  arrival_date date,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_hc_employer ON public.hiring_cases(employer_id);
CREATE INDEX ix_hc_worker ON public.hiring_cases(worker_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.hiring_cases TO authenticated;
GRANT ALL ON public.hiring_cases TO service_role;
ALTER TABLE public.hiring_cases ENABLE ROW LEVEL SECURITY;
CREATE POLICY "hc visibility" ON public.hiring_cases FOR ALL TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.employers e WHERE e.id = hiring_cases.employer_id AND e.owner_user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.workers w WHERE w.id = hiring_cases.worker_id AND w.user_id = auth.uid())
    OR public.has_role(auth.uid(),'admin')
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.employers e WHERE e.id = hiring_cases.employer_id AND e.owner_user_id = auth.uid())
    OR public.has_role(auth.uid(),'admin')
  );
CREATE TRIGGER trg_hc_updated BEFORE UPDATE ON public.hiring_cases FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- PAYROLL
-- =========================================================
CREATE TABLE public.payroll_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  period_start date NOT NULL,
  period_end date NOT NULL,
  gross_amount numeric(12,2) NOT NULL,
  deductions numeric(12,2) DEFAULT 0,
  net_amount numeric(12,2) NOT NULL,
  currency text NOT NULL DEFAULT 'SGD',
  status text NOT NULL DEFAULT 'pending', -- pending | paid | failed
  paid_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_payroll_worker ON public.payroll_records(worker_id);
CREATE INDEX ix_payroll_employer ON public.payroll_records(employer_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.payroll_records TO authenticated;
GRANT ALL ON public.payroll_records TO service_role;
ALTER TABLE public.payroll_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "payroll visibility" ON public.payroll_records FOR SELECT TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.employers e WHERE e.id = payroll_records.employer_id AND e.owner_user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.workers w WHERE w.id = payroll_records.worker_id AND w.user_id = auth.uid())
    OR public.has_role(auth.uid(),'admin')
  );
CREATE POLICY "payroll employer manage" ON public.payroll_records FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.employers e WHERE e.id = payroll_records.employer_id AND e.owner_user_id = auth.uid()) OR public.has_role(auth.uid(),'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM public.employers e WHERE e.id = payroll_records.employer_id AND e.owner_user_id = auth.uid()) OR public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_payroll_updated BEFORE UPDATE ON public.payroll_records FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- LOAN APPLICATIONS
-- =========================================================
CREATE TABLE public.loan_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  provider_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  provider_type text, -- bpr | ksp | other
  amount numeric(12,2) NOT NULL,
  currency text NOT NULL DEFAULT 'IDR',
  term_months int,
  purpose text,
  status text NOT NULL DEFAULT 'submitted', -- submitted | processing | approved | disbursed | rejected | repaid
  submitted_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_loan_worker ON public.loan_applications(worker_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.loan_applications TO authenticated;
GRANT ALL ON public.loan_applications TO service_role;
ALTER TABLE public.loan_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "loan visibility" ON public.loan_applications FOR SELECT TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.workers w WHERE w.id = loan_applications.worker_id AND w.user_id = auth.uid())
    OR loan_applications.provider_user_id = auth.uid()
    OR public.has_role(auth.uid(),'admin')
  );
CREATE POLICY "loan worker insert" ON public.loan_applications FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.workers w WHERE w.id = loan_applications.worker_id AND w.user_id = auth.uid()));
CREATE POLICY "loan worker update" ON public.loan_applications FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.workers w WHERE w.id = loan_applications.worker_id AND w.user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.workers w WHERE w.id = loan_applications.worker_id AND w.user_id = auth.uid()));
CREATE POLICY "loan provider update" ON public.loan_applications FOR UPDATE TO authenticated
  USING (provider_user_id = auth.uid())
  WITH CHECK (provider_user_id = auth.uid());
CREATE POLICY "loan admin" ON public.loan_applications FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_loan_updated BEFORE UPDATE ON public.loan_applications FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- =========================================================
-- REMITTANCE
-- =========================================================
CREATE TABLE public.remittance_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  provider_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  send_amount numeric(12,2) NOT NULL,
  send_currency text NOT NULL DEFAULT 'SGD',
  receive_amount numeric(12,2),
  receive_currency text NOT NULL DEFAULT 'IDR',
  fx_rate numeric(14,6),
  fee numeric(12,2) DEFAULT 0,
  recipient_name text,
  recipient_bank text,
  recipient_account text,
  status text NOT NULL DEFAULT 'pending', -- pending | processing | completed | failed
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
CREATE INDEX ix_rem_worker ON public.remittance_transactions(worker_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.remittance_transactions TO authenticated;
GRANT ALL ON public.remittance_transactions TO service_role;
ALTER TABLE public.remittance_transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "rem visibility" ON public.remittance_transactions FOR SELECT TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.workers w WHERE w.id = remittance_transactions.worker_id AND w.user_id = auth.uid())
    OR remittance_transactions.provider_user_id = auth.uid()
    OR public.has_role(auth.uid(),'admin')
  );
CREATE POLICY "rem worker insert" ON public.remittance_transactions FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.workers w WHERE w.id = remittance_transactions.worker_id AND w.user_id = auth.uid()));
CREATE POLICY "rem provider update" ON public.remittance_transactions FOR UPDATE TO authenticated
  USING (provider_user_id = auth.uid()) WITH CHECK (provider_user_id = auth.uid());
CREATE POLICY "rem admin" ON public.remittance_transactions FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- =========================================================
-- NOTIFICATIONS
-- =========================================================
CREATE TABLE public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  body text,
  category text, -- job | interview | offer | payroll | loan | remittance | system
  link text,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_notif_user ON public.notifications(user_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "notif own" ON public.notifications FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "notif admin" ON public.notifications FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- =========================================================
-- INBOX MESSAGES
-- =========================================================
CREATE TABLE public.inbox_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recipient_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject text,
  body text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_inbox_recipient ON public.inbox_messages(recipient_user_id);
CREATE INDEX ix_inbox_sender ON public.inbox_messages(sender_user_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.inbox_messages TO authenticated;
GRANT ALL ON public.inbox_messages TO service_role;
ALTER TABLE public.inbox_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "inbox view participants" ON public.inbox_messages FOR SELECT TO authenticated
  USING (auth.uid() = sender_user_id OR auth.uid() = recipient_user_id OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "inbox send" ON public.inbox_messages FOR INSERT TO authenticated WITH CHECK (auth.uid() = sender_user_id);
CREATE POLICY "inbox recipient update" ON public.inbox_messages FOR UPDATE TO authenticated
  USING (auth.uid() = recipient_user_id) WITH CHECK (auth.uid() = recipient_user_id);
CREATE POLICY "inbox admin" ON public.inbox_messages FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- =========================================================
-- Bootstrapping: extend handle_new_user to also create worker/employer rows
-- =========================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_role public.app_role;
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url, phone, primary_role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NEW.raw_user_meta_data ->> 'name'),
    NEW.raw_user_meta_data ->> 'avatar_url',
    NEW.phone,
    (NULLIF(NEW.raw_user_meta_data ->> 'role', ''))::public.app_role
  )
  ON CONFLICT (id) DO NOTHING;

  v_role := (NULLIF(NEW.raw_user_meta_data ->> 'role', ''))::public.app_role;
  IF v_role IS NULL THEN v_role := 'worker'; END IF;

  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, v_role) ON CONFLICT DO NOTHING;

  IF v_role = 'worker' THEN
    INSERT INTO public.workers (user_id) VALUES (NEW.id) ON CONFLICT (user_id) DO NOTHING;
  ELSIF v_role = 'employer' THEN
    INSERT INTO public.employers (owner_user_id, company_name)
    VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data ->> 'company_name', 'My Company'))
    ON CONFLICT (owner_user_id) DO NOTHING;
  END IF;

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RETURN NEW;
END;
$$;

-- Ensure trigger exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Backfill worker/employer rows for existing users
INSERT INTO public.workers (user_id)
SELECT ur.user_id FROM public.user_roles ur
WHERE ur.role = 'worker'
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.employers (owner_user_id, company_name)
SELECT ur.user_id, 'My Company' FROM public.user_roles ur
WHERE ur.role = 'employer'
ON CONFLICT (owner_user_id) DO NOTHING;
`,__vite_glob_0_3=`
REVOKE EXECUTE ON FUNCTION public.is_worker_employer(uuid, uuid) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.can_view_worker(uuid) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.is_worker_self(uuid) FROM PUBLIC, anon, authenticated;
`,__vite_glob_0_4=`DROP POLICY IF EXISTS "Profiles readable by authenticated users" ON public.profiles;

CREATE POLICY "Users can view their own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
ON public.profiles
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));`,__vite_glob_0_5=`DROP POLICY IF EXISTS "Employers viewable by authenticated" ON public.employers;

CREATE POLICY "Owners and admins can view employers"
ON public.employers
FOR SELECT
TO authenticated
USING (
  auth.uid() = owner_user_id
  OR public.has_role(auth.uid(), 'admin')
  OR EXISTS (
    SELECT 1 FROM public.workers w
    WHERE w.employer_id = employers.id
      AND w.user_id = auth.uid()
  )
);`,__vite_glob_0_6=`
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role public.app_role;
  v_requested text;
  v_phone text;
  v_company text;
BEGIN
  v_phone := COALESCE(NULLIF(NEW.phone, ''), NULLIF(NEW.raw_user_meta_data ->> 'phone', ''));
  v_requested := NULLIF(NEW.raw_user_meta_data ->> 'role', '');

  -- Only ever honor safe self-service roles from client metadata.
  -- Privileged roles (admin, provider, etc.) must be granted by an existing admin.
  IF v_requested IN ('worker', 'employer') THEN
    v_role := v_requested::public.app_role;
  ELSE
    v_role := 'worker';
  END IF;

  v_company := COALESCE(NULLIF(NEW.raw_user_meta_data ->> 'company_name', ''), 'My Company');

  INSERT INTO public.profiles (id, full_name, avatar_url, phone, primary_role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NEW.raw_user_meta_data ->> 'name'),
    NEW.raw_user_meta_data ->> 'avatar_url',
    v_phone,
    v_role
  )
  ON CONFLICT (id) DO UPDATE
    SET full_name = COALESCE(EXCLUDED.full_name, public.profiles.full_name),
        avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
        phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
        primary_role = COALESCE(public.profiles.primary_role, EXCLUDED.primary_role);

  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, v_role) ON CONFLICT DO NOTHING;

  IF v_role = 'worker' THEN
    INSERT INTO public.workers (user_id) VALUES (NEW.id) ON CONFLICT (user_id) DO NOTHING;
  ELSIF v_role = 'employer' THEN
    INSERT INTO public.employers (owner_user_id, company_name)
    VALUES (NEW.id, v_company)
    ON CONFLICT (owner_user_id) DO NOTHING;
  END IF;

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.ensure_user_role(_role app_role, _company_name text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_uid uuid := auth.uid();
  v_role public.app_role;
BEGIN
  IF v_uid IS NULL THEN RETURN; END IF;

  -- Only allow safe self-service roles; ignore privileged role requests.
  IF _role IN ('worker', 'employer') THEN
    v_role := _role;
  ELSE
    RAISE EXCEPTION 'Role % cannot be self-assigned', _role;
  END IF;

  INSERT INTO public.profiles (id, primary_role)
  VALUES (v_uid, v_role)
  ON CONFLICT (id) DO UPDATE
    SET primary_role = COALESCE(public.profiles.primary_role, EXCLUDED.primary_role);

  INSERT INTO public.user_roles (user_id, role) VALUES (v_uid, v_role) ON CONFLICT DO NOTHING;

  IF v_role = 'worker' THEN
    INSERT INTO public.workers (user_id) VALUES (v_uid) ON CONFLICT (user_id) DO NOTHING;
  ELSIF v_role = 'employer' THEN
    INSERT INTO public.employers (owner_user_id, company_name)
    VALUES (v_uid, COALESCE(NULLIF(_company_name, ''), 'My Company'))
    ON CONFLICT (owner_user_id) DO NOTHING;
  END IF;
END;
$function$;
`,__vite_glob_0_7=`
ALTER TABLE public.workers ADD COLUMN IF NOT EXISTS phone text;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role public.app_role;
  v_requested text;
  v_phone text;
  v_company text;
BEGIN
  v_phone := COALESCE(NULLIF(NEW.phone, ''), NULLIF(NEW.raw_user_meta_data ->> 'phone', ''));
  v_requested := NULLIF(NEW.raw_user_meta_data ->> 'role', '');

  IF v_requested IN ('worker', 'employer') THEN
    v_role := v_requested::public.app_role;
  ELSE
    v_role := 'worker';
  END IF;

  v_company := COALESCE(NULLIF(NEW.raw_user_meta_data ->> 'company_name', ''), 'My Company');

  INSERT INTO public.profiles (id, full_name, avatar_url, phone, primary_role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NEW.raw_user_meta_data ->> 'name'),
    NEW.raw_user_meta_data ->> 'avatar_url',
    v_phone,
    v_role
  )
  ON CONFLICT (id) DO UPDATE
    SET full_name = COALESCE(EXCLUDED.full_name, public.profiles.full_name),
        avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
        phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
        primary_role = COALESCE(public.profiles.primary_role, EXCLUDED.primary_role);

  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, v_role) ON CONFLICT DO NOTHING;

  IF v_role = 'worker' THEN
    INSERT INTO public.workers (user_id, phone) VALUES (NEW.id, v_phone)
    ON CONFLICT (user_id) DO UPDATE SET phone = COALESCE(EXCLUDED.phone, public.workers.phone);
  ELSIF v_role = 'employer' THEN
    INSERT INTO public.employers (owner_user_id, company_name)
    VALUES (NEW.id, v_company)
    ON CONFLICT (owner_user_id) DO NOTHING;
  END IF;

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RETURN NEW;
END;
$function$;
`,__vite_glob_0_8=`
ALTER TABLE public.workers ADD COLUMN IF NOT EXISTS full_name text;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role public.app_role;
  v_requested text;
  v_phone text;
  v_company text;
  v_full_name text;
BEGIN
  v_phone := COALESCE(NULLIF(NEW.phone, ''), NULLIF(NEW.raw_user_meta_data ->> 'phone', ''));
  v_requested := NULLIF(NEW.raw_user_meta_data ->> 'role', '');
  v_full_name := COALESCE(NEW.raw_user_meta_data ->> 'full_name', NEW.raw_user_meta_data ->> 'name');

  IF v_requested IN ('worker', 'employer') THEN
    v_role := v_requested::public.app_role;
  ELSE
    v_role := 'worker';
  END IF;

  v_company := COALESCE(NULLIF(NEW.raw_user_meta_data ->> 'company_name', ''), 'My Company');

  INSERT INTO public.profiles (id, full_name, avatar_url, phone, primary_role)
  VALUES (
    NEW.id,
    v_full_name,
    NEW.raw_user_meta_data ->> 'avatar_url',
    v_phone,
    v_role
  )
  ON CONFLICT (id) DO UPDATE
    SET full_name = COALESCE(EXCLUDED.full_name, public.profiles.full_name),
        avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
        phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
        primary_role = COALESCE(public.profiles.primary_role, EXCLUDED.primary_role);

  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, v_role) ON CONFLICT DO NOTHING;

  IF v_role = 'worker' THEN
    INSERT INTO public.workers (user_id, phone, full_name) VALUES (NEW.id, v_phone, v_full_name)
    ON CONFLICT (user_id) DO UPDATE
      SET phone = COALESCE(EXCLUDED.phone, public.workers.phone),
          full_name = COALESCE(EXCLUDED.full_name, public.workers.full_name);
  ELSIF v_role = 'employer' THEN
    INSERT INTO public.employers (owner_user_id, company_name)
    VALUES (NEW.id, v_company)
    ON CONFLICT (owner_user_id) DO NOTHING;
  END IF;

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RETURN NEW;
END;
$function$;
`,__vite_glob_0_9=`
-- Security-definer helpers to break workers <-> employers policy recursion
CREATE OR REPLACE FUNCTION public.is_employer_owner(_employer_id uuid, _user_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.employers e WHERE e.id = _employer_id AND e.owner_user_id = _user_id);
$$;

CREATE OR REPLACE FUNCTION public.is_employer_of_worker_user(_employer_id uuid, _user_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.workers w WHERE w.employer_id = _employer_id AND w.user_id = _user_id);
$$;

CREATE OR REPLACE FUNCTION public.current_worker_id()
RETURNS uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT id FROM public.workers WHERE user_id = auth.uid() LIMIT 1;
$$;

GRANT EXECUTE ON FUNCTION public.is_employer_owner(uuid, uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_employer_of_worker_user(uuid, uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.current_worker_id() TO authenticated;

-- Rewrite workers SELECT policy to avoid referencing employers directly
DROP POLICY IF EXISTS "Workers viewable by self or their employer or admin" ON public.workers;
CREATE POLICY "Workers viewable by self or their employer or admin"
ON public.workers FOR SELECT
USING (
  auth.uid() = user_id
  OR public.is_employer_owner(employer_id, auth.uid())
  OR public.has_role(auth.uid(), 'admin')
);

-- Rewrite workers UPDATE-by-employer policy the same way
DROP POLICY IF EXISTS "Employer can update their worker" ON public.workers;
CREATE POLICY "Employer can update their worker"
ON public.workers FOR UPDATE
USING (public.is_employer_owner(employer_id, auth.uid()))
WITH CHECK (public.is_employer_owner(employer_id, auth.uid()));

-- Rewrite employers SELECT to avoid referencing workers directly
DROP POLICY IF EXISTS "Owners and admins can view employers" ON public.employers;
CREATE POLICY "Owners and admins can view employers"
ON public.employers FOR SELECT
USING (
  auth.uid() = owner_user_id
  OR public.has_role(auth.uid(), 'admin')
  OR public.is_employer_of_worker_user(id, auth.uid())
);
`,__vite_glob_0_10=`ALTER TABLE public.workers
  ADD COLUMN IF NOT EXISTS payroll_bank text,
  ADD COLUMN IF NOT EXISTS payroll_account_number text,
  ADD COLUMN IF NOT EXISTS payroll_account_name text;`,__vite_glob_0_11="ALTER TABLE public.workers ADD COLUMN IF NOT EXISTS is_id_verified boolean NOT NULL DEFAULT false;",__vite_glob_0_12=`
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role public.app_role;
  v_requested text;
  v_phone text;
  v_company text;
BEGIN
  v_phone := COALESCE(NULLIF(NEW.phone, ''), NULLIF(NEW.raw_user_meta_data ->> 'phone', ''));
  v_requested := NULLIF(NEW.raw_user_meta_data ->> 'role', '');

  IF v_requested IN ('worker', 'employer') THEN
    v_role := v_requested::public.app_role;
  ELSE
    v_role := 'worker';
  END IF;

  v_company := COALESCE(NULLIF(NEW.raw_user_meta_data ->> 'company_name', ''), 'My Company');

  -- Do NOT persist full_name at signup for workers — it is generated and
  -- saved only after ID verification completes. Employers keep company name.
  INSERT INTO public.profiles (id, avatar_url, phone, primary_role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'avatar_url',
    v_phone,
    v_role
  )
  ON CONFLICT (id) DO UPDATE
    SET avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
        phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
        primary_role = COALESCE(public.profiles.primary_role, EXCLUDED.primary_role);

  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, v_role) ON CONFLICT DO NOTHING;

  IF v_role = 'worker' THEN
    INSERT INTO public.workers (user_id, phone) VALUES (NEW.id, v_phone)
    ON CONFLICT (user_id) DO UPDATE
      SET phone = COALESCE(EXCLUDED.phone, public.workers.phone);
  ELSIF v_role = 'employer' THEN
    INSERT INTO public.employers (owner_user_id, company_name)
    VALUES (NEW.id, v_company)
    ON CONFLICT (owner_user_id) DO NOTHING;
  END IF;

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RETURN NEW;
END;
$function$;
`,__vite_glob_0_13=`
ALTER TABLE public.worker_job_profile
  ADD COLUMN IF NOT EXISTS experiences jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS education jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS languages jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS licenses jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS skills jsonb NOT NULL DEFAULT '[]'::jsonb;

DROP TABLE IF EXISTS public.worker_experiences CASCADE;
DROP TABLE IF EXISTS public.worker_education CASCADE;
DROP TABLE IF EXISTS public.worker_languages CASCADE;
DROP TABLE IF EXISTS public.worker_licenses CASCADE;
DROP TABLE IF EXISTS public.worker_skills CASCADE;
`,__vite_glob_0_14=`
-- =========================================================================
-- NAYA v2 schema alignment — Phase 1
-- Adds new tables; keeps legacy tables in place. UI is rewired in follow-ups.
-- =========================================================================

-- ------------------------------------------------------------------
-- Module 1: Identity — provider tables + employer detail tables
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.service_providers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  provider_type text NOT NULL CHECK (provider_type IN ('remittance','manpower','loan','insurance')),
  provider_name text NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','suspended')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, provider_type)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.service_providers TO authenticated;
GRANT ALL ON public.service_providers TO service_role;
ALTER TABLE public.service_providers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sp_owner_select" ON public.service_providers FOR SELECT TO authenticated USING (user_id = auth.uid() OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "sp_owner_write" ON public.service_providers FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE TRIGGER trg_service_providers_updated BEFORE UPDATE ON public.service_providers FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE OR REPLACE FUNCTION public.is_service_provider_owner(_sp_id uuid, _user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.service_providers sp WHERE sp.id = _sp_id AND sp.user_id = _user_id);
$$;

CREATE TABLE IF NOT EXISTS public.remittance_providers (
  service_provider_id uuid PRIMARY KEY REFERENCES public.service_providers(id) ON DELETE CASCADE,
  rate numeric,
  processing_time text
);
GRANT SELECT ON public.remittance_providers TO anon, authenticated;
GRANT ALL ON public.remittance_providers TO service_role;
ALTER TABLE public.remittance_providers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "rp_public_read" ON public.remittance_providers FOR SELECT USING (true);
CREATE POLICY "rp_owner_write" ON public.remittance_providers FOR ALL TO authenticated
  USING (public.is_service_provider_owner(service_provider_id, auth.uid()))
  WITH CHECK (public.is_service_provider_owner(service_provider_id, auth.uid()));

CREATE TABLE IF NOT EXISTS public.manpower_providers (
  service_provider_id uuid PRIMARY KEY REFERENCES public.service_providers(id) ON DELETE CASCADE,
  country_role text NOT NULL CHECK (country_role IN ('origin','destination')),
  license_number text
);
GRANT SELECT ON public.manpower_providers TO anon, authenticated;
GRANT ALL ON public.manpower_providers TO service_role;
ALTER TABLE public.manpower_providers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "mp_public_read" ON public.manpower_providers FOR SELECT USING (true);
CREATE POLICY "mp_owner_write" ON public.manpower_providers FOR ALL TO authenticated
  USING (public.is_service_provider_owner(service_provider_id, auth.uid()))
  WITH CHECK (public.is_service_provider_owner(service_provider_id, auth.uid()));

CREATE TABLE IF NOT EXISTS public.loan_providers (
  service_provider_id uuid PRIMARY KEY REFERENCES public.service_providers(id) ON DELETE CASCADE
);
GRANT SELECT ON public.loan_providers TO anon, authenticated;
GRANT ALL ON public.loan_providers TO service_role;
ALTER TABLE public.loan_providers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lp_public_read" ON public.loan_providers FOR SELECT USING (true);
CREATE POLICY "lp_owner_write" ON public.loan_providers FOR ALL TO authenticated
  USING (public.is_service_provider_owner(service_provider_id, auth.uid()))
  WITH CHECK (public.is_service_provider_owner(service_provider_id, auth.uid()));

CREATE TABLE IF NOT EXISTS public.insurers (
  service_provider_id uuid PRIMARY KEY REFERENCES public.service_providers(id) ON DELETE CASCADE,
  license_number text
);
GRANT SELECT ON public.insurers TO anon, authenticated;
GRANT ALL ON public.insurers TO service_role;
ALTER TABLE public.insurers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ins_public_read" ON public.insurers FOR SELECT USING (true);
CREATE POLICY "ins_owner_write" ON public.insurers FOR ALL TO authenticated
  USING (public.is_service_provider_owner(service_provider_id, auth.uid()))
  WITH CHECK (public.is_service_provider_owner(service_provider_id, auth.uid()));

CREATE TABLE IF NOT EXISTS public.domestic_employer_details (
  employer_id uuid PRIMARY KEY REFERENCES public.employers(id) ON DELETE CASCADE,
  eop_document_url text,
  working_address text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.domestic_employer_details TO authenticated;
GRANT ALL ON public.domestic_employer_details TO service_role;
ALTER TABLE public.domestic_employer_details ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ded_owner_all" ON public.domestic_employer_details FOR ALL TO authenticated
  USING (public.is_employer_owner(employer_id, auth.uid()))
  WITH CHECK (public.is_employer_owner(employer_id, auth.uid()));
CREATE TRIGGER trg_ded_updated BEFORE UPDATE ON public.domestic_employer_details FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.corporate_employer_details (
  employer_id uuid PRIMARY KEY REFERENCES public.employers(id) ON DELETE CASCADE,
  company_name text,
  registration_number text,
  business_address text,
  registration_doc_url text,
  working_address text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.corporate_employer_details TO authenticated;
GRANT ALL ON public.corporate_employer_details TO service_role;
ALTER TABLE public.corporate_employer_details ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ced_owner_all" ON public.corporate_employer_details FOR ALL TO authenticated
  USING (public.is_employer_owner(employer_id, auth.uid()))
  WITH CHECK (public.is_employer_owner(employer_id, auth.uid()));
CREATE TRIGGER trg_ced_updated BEFORE UPDATE ON public.corporate_employer_details FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- ------------------------------------------------------------------
-- Module 2: Worker job profile — new relational tables + logs
-- (worker_job_profile stays; UI keeps writing JSON for now)
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.preferred_countries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  country text NOT NULL,
  UNIQUE (worker_id, country)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.preferred_countries TO authenticated;
GRANT ALL ON public.preferred_countries TO service_role;
ALTER TABLE public.preferred_countries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pc_read" ON public.preferred_countries FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "pc_write" ON public.preferred_countries FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));

CREATE TABLE IF NOT EXISTS public.preferred_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  category text NOT NULL,
  UNIQUE (worker_id, category)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.preferred_categories TO authenticated;
GRANT ALL ON public.preferred_categories TO service_role;
ALTER TABLE public.preferred_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pcat_read" ON public.preferred_categories FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "pcat_write" ON public.preferred_categories FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));

CREATE TABLE IF NOT EXISTS public.worker_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  skill_name text NOT NULL,
  UNIQUE (worker_id, skill_name)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_skills TO authenticated;
GRANT ALL ON public.worker_skills TO service_role;
ALTER TABLE public.worker_skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ws_read" ON public.worker_skills FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "ws_write" ON public.worker_skills FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));

CREATE TABLE IF NOT EXISTS public.worker_languages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  language text NOT NULL,
  proficiency text,
  UNIQUE (worker_id, language)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_languages TO authenticated;
GRANT ALL ON public.worker_languages TO service_role;
ALTER TABLE public.worker_languages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wl_read" ON public.worker_languages FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "wl_write" ON public.worker_languages FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));

CREATE TABLE IF NOT EXISTS public.profile_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  viewed_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.profile_views TO authenticated;
GRANT ALL ON public.profile_views TO service_role;
ALTER TABLE public.profile_views ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pv_worker_read" ON public.profile_views FOR SELECT TO authenticated USING (public.is_worker_self(worker_id));
CREATE POLICY "pv_employer_insert" ON public.profile_views FOR INSERT TO authenticated WITH CHECK (public.is_employer_owner(employer_id, auth.uid()));

CREATE TABLE IF NOT EXISTS public.consent_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  consent_type text NOT NULL,
  granted boolean NOT NULL DEFAULT true,
  granted_at timestamptz NOT NULL DEFAULT now(),
  withdrawn_at timestamptz
);
GRANT SELECT, INSERT, UPDATE ON public.consent_records TO authenticated;
GRANT ALL ON public.consent_records TO service_role;
ALTER TABLE public.consent_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cr_owner" ON public.consent_records FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));

-- ------------------------------------------------------------------
-- Module 3: Applications & saved jobs (new shape; legacy job_applications stays)
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'submitted'
    CHECK (status IN ('submitted','under_review','interview_invited','rejected','offered','hired')),
  applied_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (worker_id, job_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.applications TO authenticated;
GRANT ALL ON public.applications TO service_role;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "app_worker_all" ON public.applications FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));
CREATE POLICY "app_employer_read" ON public.applications FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.jobs j WHERE j.id = job_id AND public.is_employer_owner(j.employer_id, auth.uid())));
CREATE POLICY "app_employer_update" ON public.applications FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM public.jobs j WHERE j.id = job_id AND public.is_employer_owner(j.employer_id, auth.uid())));
CREATE TRIGGER trg_apps_updated BEFORE UPDATE ON public.applications FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.saved_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  job_id uuid NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  saved_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (worker_id, job_id)
);
GRANT SELECT, INSERT, DELETE ON public.saved_jobs TO authenticated;
GRANT ALL ON public.saved_jobs TO service_role;
ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sj_owner" ON public.saved_jobs FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));

-- ------------------------------------------------------------------
-- Module 4: Interviews (new) & offers (new)
-- Named _v2 to coexist with legacy interviews/offers tables until UI is switched.
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.interviews_v2 (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  round_number int NOT NULL DEFAULT 1,
  status text NOT NULL DEFAULT 'proposed'
    CHECK (status IN ('proposed','confirmed','completed','no_show_worker','no_show_employer')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.interviews_v2 TO authenticated;
GRANT ALL ON public.interviews_v2 TO service_role;
ALTER TABLE public.interviews_v2 ENABLE ROW LEVEL SECURITY;
CREATE POLICY "iv2_worker_or_employer" ON public.interviews_v2 FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.applications a
    LEFT JOIN public.jobs j ON j.id = a.job_id
    WHERE a.id = application_id
      AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.applications a
    LEFT JOIN public.jobs j ON j.id = a.job_id
    WHERE a.id = application_id
      AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
  ));
CREATE TRIGGER trg_iv2_updated BEFORE UPDATE ON public.interviews_v2 FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.interview_slots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  interview_id uuid NOT NULL REFERENCES public.interviews_v2(id) ON DELETE CASCADE,
  proposed_datetime timestamptz NOT NULL,
  proposed_by text NOT NULL CHECK (proposed_by IN ('employer','worker')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','declined'))
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.interview_slots TO authenticated;
GRANT ALL ON public.interview_slots TO service_role;
ALTER TABLE public.interview_slots ENABLE ROW LEVEL SECURITY;
CREATE POLICY "islot_all" ON public.interview_slots FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.interviews_v2 i
    JOIN public.applications a ON a.id = i.application_id
    LEFT JOIN public.jobs j ON j.id = a.job_id
    WHERE i.id = interview_id
      AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.interviews_v2 i
    JOIN public.applications a ON a.id = i.application_id
    LEFT JOIN public.jobs j ON j.id = a.job_id
    WHERE i.id = interview_id
      AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
  ));

CREATE TABLE IF NOT EXISTS public.job_offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','rejected','expired')),
  offered_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '7 days'),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.job_offers TO authenticated;
GRANT ALL ON public.job_offers TO service_role;
ALTER TABLE public.job_offers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "jo_worker_or_employer" ON public.job_offers FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.applications a
    LEFT JOIN public.jobs j ON j.id = a.job_id
    WHERE a.id = application_id
      AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.applications a
    LEFT JOIN public.jobs j ON j.id = a.job_id
    WHERE a.id = application_id
      AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
  ));
CREATE TRIGGER trg_jo_updated BEFORE UPDATE ON public.job_offers FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- ------------------------------------------------------------------
-- Module 5: Escrow & onboarding
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.escrow_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_offer_id uuid NOT NULL REFERENCES public.job_offers(id) ON DELETE CASCADE,
  amount numeric NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','completed','failed')),
  paid_at timestamptz
);
GRANT SELECT, INSERT, UPDATE ON public.escrow_payments TO authenticated;
GRANT ALL ON public.escrow_payments TO service_role;
ALTER TABLE public.escrow_payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ep_actors" ON public.escrow_payments FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.job_offers o
    JOIN public.applications a ON a.id = o.application_id
    LEFT JOIN public.jobs j ON j.id = a.job_id
    WHERE o.id = job_offer_id
      AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.job_offers o
    JOIN public.applications a ON a.id = o.application_id
    LEFT JOIN public.jobs j ON j.id = a.job_id
    WHERE o.id = job_offer_id
      AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
  ));

CREATE TABLE IF NOT EXISTS public.onboarding_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_offer_id uuid NOT NULL REFERENCES public.job_offers(id) ON DELETE CASCADE,
  origin_provider_id uuid REFERENCES public.manpower_providers(service_provider_id),
  destination_provider_id uuid REFERENCES public.manpower_providers(service_provider_id),
  status text NOT NULL DEFAULT 'in_progress'
    CHECK (status IN ('in_progress','documents_complete','employer_acknowledged','flight_pending','arrived','closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.onboarding_cases TO authenticated;
GRANT ALL ON public.onboarding_cases TO service_role;
ALTER TABLE public.onboarding_cases ENABLE ROW LEVEL SECURITY;
CREATE POLICY "oc_actors" ON public.onboarding_cases FOR ALL TO authenticated
  USING (
    public.is_service_provider_owner(origin_provider_id, auth.uid())
    OR public.is_service_provider_owner(destination_provider_id, auth.uid())
    OR EXISTS (
      SELECT 1 FROM public.job_offers o
      JOIN public.applications a ON a.id = o.application_id
      LEFT JOIN public.jobs j ON j.id = a.job_id
      WHERE o.id = job_offer_id
        AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
    )
  )
  WITH CHECK (
    public.is_service_provider_owner(origin_provider_id, auth.uid())
    OR public.is_service_provider_owner(destination_provider_id, auth.uid())
    OR EXISTS (
      SELECT 1 FROM public.job_offers o
      JOIN public.applications a ON a.id = o.application_id
      LEFT JOIN public.jobs j ON j.id = a.job_id
      WHERE o.id = job_offer_id
        AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(j.employer_id, auth.uid()))
    )
  );
CREATE TRIGGER trg_oc_updated BEFORE UPDATE ON public.onboarding_cases FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.onboarding_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  onboarding_case_id uuid NOT NULL REFERENCES public.onboarding_cases(id) ON DELETE CASCADE,
  document_type text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','submitted','verified','rejected')),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.onboarding_documents TO authenticated;
GRANT ALL ON public.onboarding_documents TO service_role;
ALTER TABLE public.onboarding_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "od_via_case" ON public.onboarding_documents FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.onboarding_cases c WHERE c.id = onboarding_case_id))
  WITH CHECK (EXISTS (SELECT 1 FROM public.onboarding_cases c WHERE c.id = onboarding_case_id));
CREATE TRIGGER trg_od_updated BEFORE UPDATE ON public.onboarding_documents FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.arrival_confirmations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  onboarding_case_id uuid NOT NULL UNIQUE REFERENCES public.onboarding_cases(id) ON DELETE CASCADE,
  worker_confirmed boolean NOT NULL DEFAULT false,
  employer_confirmed boolean NOT NULL DEFAULT false,
  confirmed_at timestamptz
);
GRANT SELECT, INSERT, UPDATE ON public.arrival_confirmations TO authenticated;
GRANT ALL ON public.arrival_confirmations TO service_role;
ALTER TABLE public.arrival_confirmations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ac_via_case" ON public.arrival_confirmations FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.onboarding_cases c WHERE c.id = onboarding_case_id))
  WITH CHECK (EXISTS (SELECT 1 FROM public.onboarding_cases c WHERE c.id = onboarding_case_id));

-- ------------------------------------------------------------------
-- Module 6: Settlement, Shield, Payroll
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.final_settlements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  onboarding_case_id uuid NOT NULL REFERENCES public.onboarding_cases(id) ON DELETE CASCADE,
  amount numeric NOT NULL,
  payment_api_ref text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','completed','failed')),
  settled_at timestamptz
);
GRANT SELECT, INSERT, UPDATE ON public.final_settlements TO authenticated;
GRANT ALL ON public.final_settlements TO service_role;
ALTER TABLE public.final_settlements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "fs_via_case" ON public.final_settlements FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.onboarding_cases c WHERE c.id = onboarding_case_id))
  WITH CHECK (EXISTS (SELECT 1 FROM public.onboarding_cases c WHERE c.id = onboarding_case_id));

CREATE TABLE IF NOT EXISTS public.shield_policies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  insurer_id uuid REFERENCES public.insurers(service_provider_id),
  salary_amount numeric NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','claimed','closed')),
  activated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.shield_policies TO authenticated;
GRANT ALL ON public.shield_policies TO service_role;
ALTER TABLE public.shield_policies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sp_pol_actors" ON public.shield_policies FOR ALL TO authenticated
  USING (public.is_worker_self(worker_id) OR public.is_employer_owner(employer_id, auth.uid()) OR public.is_service_provider_owner(insurer_id, auth.uid()))
  WITH CHECK (public.is_worker_self(worker_id) OR public.is_employer_owner(employer_id, auth.uid()) OR public.is_service_provider_owner(insurer_id, auth.uid()));

CREATE TABLE IF NOT EXISTS public.shield_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shield_policy_id uuid NOT NULL REFERENCES public.shield_policies(id) ON DELETE CASCADE,
  report_details text,
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','under_review','confirmed','denied')),
  submitted_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.shield_reports TO authenticated;
GRANT ALL ON public.shield_reports TO service_role;
ALTER TABLE public.shield_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sr_via_pol" ON public.shield_reports FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.shield_policies p WHERE p.id = shield_policy_id
    AND (public.is_worker_self(p.worker_id) OR public.is_employer_owner(p.employer_id, auth.uid()) OR public.is_service_provider_owner(p.insurer_id, auth.uid()))))
  WITH CHECK (EXISTS (SELECT 1 FROM public.shield_policies p WHERE p.id = shield_policy_id
    AND (public.is_worker_self(p.worker_id) OR public.is_employer_owner(p.employer_id, auth.uid()) OR public.is_service_provider_owner(p.insurer_id, auth.uid()))));

CREATE TABLE IF NOT EXISTS public.shield_claims_v2 (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shield_report_id uuid NOT NULL REFERENCES public.shield_reports(id) ON DELETE CASCADE,
  claim_form_details text,
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','processing','paid','rejected')),
  submitted_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.shield_claims_v2 TO authenticated;
GRANT ALL ON public.shield_claims_v2 TO service_role;
ALTER TABLE public.shield_claims_v2 ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sc_via_report" ON public.shield_claims_v2 FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.shield_reports r JOIN public.shield_policies p ON p.id = r.shield_policy_id WHERE r.id = shield_report_id
    AND (public.is_worker_self(p.worker_id) OR public.is_employer_owner(p.employer_id, auth.uid()) OR public.is_service_provider_owner(p.insurer_id, auth.uid()))))
  WITH CHECK (EXISTS (SELECT 1 FROM public.shield_reports r JOIN public.shield_policies p ON p.id = r.shield_policy_id WHERE r.id = shield_report_id
    AND (public.is_worker_self(p.worker_id) OR public.is_employer_owner(p.employer_id, auth.uid()) OR public.is_service_provider_owner(p.insurer_id, auth.uid()))));

CREATE TABLE IF NOT EXISTS public.payroll_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  employer_id uuid REFERENCES public.employers(id) ON DELETE SET NULL,
  balance numeric NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (worker_id)
);
GRANT SELECT, INSERT, UPDATE ON public.payroll_accounts TO authenticated;
GRANT ALL ON public.payroll_accounts TO service_role;
ALTER TABLE public.payroll_accounts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pa_actors" ON public.payroll_accounts FOR ALL TO authenticated
  USING (public.is_worker_self(worker_id) OR public.is_employer_owner(employer_id, auth.uid()))
  WITH CHECK (public.is_worker_self(worker_id) OR public.is_employer_owner(employer_id, auth.uid()));
CREATE TRIGGER trg_pa_updated BEFORE UPDATE ON public.payroll_accounts FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.payroll_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  payroll_account_id uuid NOT NULL REFERENCES public.payroll_accounts(id) ON DELETE CASCADE,
  amount numeric NOT NULL,
  payment_type text NOT NULL,
  confirmed_by_worker boolean NOT NULL DEFAULT false,
  paid_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.payroll_transactions TO authenticated;
GRANT ALL ON public.payroll_transactions TO service_role;
ALTER TABLE public.payroll_transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pt_via_acct" ON public.payroll_transactions FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.payroll_accounts a WHERE a.id = payroll_account_id
    AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(a.employer_id, auth.uid()))))
  WITH CHECK (EXISTS (SELECT 1 FROM public.payroll_accounts a WHERE a.id = payroll_account_id
    AND (public.is_worker_self(a.worker_id) OR public.is_employer_owner(a.employer_id, auth.uid()))));

-- ------------------------------------------------------------------
-- Module 7: Learn
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  video_url text,
  summary text,
  takeaways text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.lessons TO anon, authenticated;
GRANT ALL ON public.lessons TO service_role;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lessons_read" ON public.lessons FOR SELECT USING (true);
CREATE POLICY "lessons_admin" ON public.lessons FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE TABLE IF NOT EXISTS public.quiz_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  question_text text NOT NULL
);
GRANT SELECT ON public.quiz_questions TO anon, authenticated;
GRANT ALL ON public.quiz_questions TO service_role;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "qq_read" ON public.quiz_questions FOR SELECT USING (true);
CREATE POLICY "qq_admin" ON public.quiz_questions FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE TABLE IF NOT EXISTS public.quiz_options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES public.quiz_questions(id) ON DELETE CASCADE,
  option_text text NOT NULL,
  is_correct boolean NOT NULL DEFAULT false
);
GRANT SELECT ON public.quiz_options TO anon, authenticated;
GRANT ALL ON public.quiz_options TO service_role;
ALTER TABLE public.quiz_options ENABLE ROW LEVEL SECURITY;
CREATE POLICY "qo_read" ON public.quiz_options FOR SELECT USING (true);
CREATE POLICY "qo_admin" ON public.quiz_options FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE TABLE IF NOT EXISTS public.lesson_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started','in_progress','completed')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (worker_id, lesson_id)
);
GRANT SELECT, INSERT, UPDATE ON public.lesson_progress TO authenticated;
GRANT ALL ON public.lesson_progress TO service_role;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lp_owner" ON public.lesson_progress FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));
CREATE TRIGGER trg_lp_updated BEFORE UPDATE ON public.lesson_progress FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cert_name text NOT NULL,
  exam_type text NOT NULL CHECK (exam_type IN ('video_skill_test','voice_language_test'))
);
GRANT SELECT ON public.certificates TO anon, authenticated;
GRANT ALL ON public.certificates TO service_role;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cert_read" ON public.certificates FOR SELECT USING (true);
CREATE POLICY "cert_admin" ON public.certificates FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE TABLE IF NOT EXISTS public.cert_required_lessons (
  cert_id uuid NOT NULL REFERENCES public.certificates(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  PRIMARY KEY (cert_id, lesson_id)
);
GRANT SELECT ON public.cert_required_lessons TO anon, authenticated;
GRANT ALL ON public.cert_required_lessons TO service_role;
ALTER TABLE public.cert_required_lessons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "crl_read" ON public.cert_required_lessons FOR SELECT USING (true);
CREATE POLICY "crl_admin" ON public.cert_required_lessons FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE TABLE IF NOT EXISTS public.cert_exams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  cert_id uuid NOT NULL REFERENCES public.certificates(id) ON DELETE CASCADE,
  video_recording_url text,
  voice_recording_url text,
  score int,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress','passed','failed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.cert_exams TO authenticated;
GRANT ALL ON public.cert_exams TO service_role;
ALTER TABLE public.cert_exams ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ce_owner" ON public.cert_exams FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));
CREATE TRIGGER trg_ce_updated BEFORE UPDATE ON public.cert_exams FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- ------------------------------------------------------------------
-- Module 8: Job & employer scores + challenges + reviews
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.job_scores (
  worker_id uuid PRIMARY KEY REFERENCES public.workers(id) ON DELETE CASCADE,
  score int NOT NULL DEFAULT 0,
  employer_review_pts int NOT NULL DEFAULT 0,
  learning_pts int NOT NULL DEFAULT 0,
  employment_history_pts int NOT NULL DEFAULT 0,
  profile_completion_pts int NOT NULL DEFAULT 0,
  engagement_pts int NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.job_scores TO authenticated;
GRANT ALL ON public.job_scores TO service_role;
ALTER TABLE public.job_scores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "js_read" ON public.job_scores FOR SELECT TO authenticated USING (public.can_view_worker(worker_id));
CREATE POLICY "js_owner_write" ON public.job_scores FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));
CREATE TRIGGER trg_js_updated BEFORE UPDATE ON public.job_scores FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.starter_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mission_name text NOT NULL,
  bonus_score int NOT NULL DEFAULT 0,
  expires_at timestamptz
);
GRANT SELECT ON public.starter_challenges TO anon, authenticated;
GRANT ALL ON public.starter_challenges TO service_role;
ALTER TABLE public.starter_challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sch_read" ON public.starter_challenges FOR SELECT USING (true);
CREATE POLICY "sch_admin" ON public.starter_challenges FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE TABLE IF NOT EXISTS public.challenge_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  challenge_id uuid NOT NULL REFERENCES public.starter_challenges(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress','completed','expired')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (worker_id, challenge_id)
);
GRANT SELECT, INSERT, UPDATE ON public.challenge_progress TO authenticated;
GRANT ALL ON public.challenge_progress TO service_role;
ALTER TABLE public.challenge_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cp_owner" ON public.challenge_progress FOR ALL TO authenticated USING (public.is_worker_self(worker_id)) WITH CHECK (public.is_worker_self(worker_id));
CREATE TRIGGER trg_cp_updated BEFORE UPDATE ON public.challenge_progress FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.employer_scores (
  employer_id uuid PRIMARY KEY REFERENCES public.employers(id) ON DELETE CASCADE,
  score int NOT NULL DEFAULT 0,
  identity_pts int NOT NULL DEFAULT 0,
  payment_pts int NOT NULL DEFAULT 0,
  completed_hires_pts int NOT NULL DEFAULT 0,
  response_rate_pts int NOT NULL DEFAULT 0,
  review_pts int NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.employer_scores TO authenticated;
GRANT ALL ON public.employer_scores TO service_role;
ALTER TABLE public.employer_scores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "es_read" ON public.employer_scores FOR SELECT TO authenticated USING (true);
CREATE POLICY "es_owner_write" ON public.employer_scores FOR ALL TO authenticated USING (public.is_employer_owner(employer_id, auth.uid())) WITH CHECK (public.is_employer_owner(employer_id, auth.uid()));
CREATE TRIGGER trg_es_updated BEFORE UPDATE ON public.employer_scores FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.employer_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.employer_reviews TO authenticated;
GRANT ALL ON public.employer_reviews TO service_role;
ALTER TABLE public.employer_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "er_read" ON public.employer_reviews FOR SELECT USING (true);
CREATE POLICY "er_worker_insert" ON public.employer_reviews FOR INSERT TO authenticated WITH CHECK (public.is_worker_self(worker_id));

-- ------------------------------------------------------------------
-- Module 9: Remittance cases
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.remittance_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  remittance_provider_id uuid REFERENCES public.remittance_providers(service_provider_id),
  currency text,
  amount numeric NOT NULL,
  recipient_bank text,
  recipient_account_no text,
  recipient_name text,
  recipient_phone text,
  payment_method text,
  status text NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review','approved','rejected','in_progress','completed','failed')),
  decided_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.remittance_cases TO authenticated;
GRANT ALL ON public.remittance_cases TO service_role;
ALTER TABLE public.remittance_cases ENABLE ROW LEVEL SECURITY;
CREATE POLICY "rc_actors" ON public.remittance_cases FOR ALL TO authenticated
  USING (public.is_worker_self(worker_id) OR public.is_service_provider_owner(remittance_provider_id, auth.uid()))
  WITH CHECK (public.is_worker_self(worker_id) OR public.is_service_provider_owner(remittance_provider_id, auth.uid()));
CREATE TRIGGER trg_rc_updated BEFORE UPDATE ON public.remittance_cases FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- ------------------------------------------------------------------
-- Module 10: Loan services
-- (loan_applications already exists — new columns added here)
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.loan_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  loan_provider_id uuid NOT NULL REFERENCES public.loan_providers(service_provider_id) ON DELETE CASCADE,
  loan_type text NOT NULL CHECK (loan_type IN ('vehicle','home','business','personal','travel','education','medical')),
  available_amount numeric,
  interest_rate numeric,
  processing_time text,
  requirements text
);
GRANT SELECT ON public.loan_services TO anon, authenticated;
GRANT ALL ON public.loan_services TO service_role;
ALTER TABLE public.loan_services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ls_read" ON public.loan_services FOR SELECT USING (true);
CREATE POLICY "ls_owner_write" ON public.loan_services FOR ALL TO authenticated
  USING (public.is_service_provider_owner(loan_provider_id, auth.uid()))
  WITH CHECK (public.is_service_provider_owner(loan_provider_id, auth.uid()));

ALTER TABLE public.loan_applications ADD COLUMN IF NOT EXISTS loan_service_id uuid REFERENCES public.loan_services(id);
ALTER TABLE public.loan_applications ADD COLUMN IF NOT EXISTS third_party_ref text;

-- ------------------------------------------------------------------
-- Module 11: Comms — add recipient_type
-- ------------------------------------------------------------------
ALTER TABLE public.inbox_messages ADD COLUMN IF NOT EXISTS recipient_type text CHECK (recipient_type IN ('worker','employer','service_provider'));
ALTER TABLE public.notifications ADD COLUMN IF NOT EXISTS recipient_type text CHECK (recipient_type IN ('worker','employer','service_provider'));
`,__vite_glob_0_15=`GRANT EXECUTE ON FUNCTION public.can_view_worker(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_worker_self(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_worker_employer(uuid, uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_employer_of_worker_user(uuid, uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_employer_owner(uuid, uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_service_provider_owner(uuid, uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.current_worker_id() TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;`,__vite_glob_0_16=`GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_job_profile TO authenticated;
GRANT ALL ON public.worker_job_profile TO service_role;`,__vite_glob_0_17=`
DROP TABLE IF EXISTS public.hiring_cases CASCADE;
DROP TABLE IF EXISTS public.interviews_v2 CASCADE;
DROP TABLE IF EXISTS public.job_applications CASCADE;
DROP TABLE IF EXISTS public.offers CASCADE;
DROP TABLE IF EXISTS public.payroll_records CASCADE;
DROP TABLE IF EXISTS public.remittance_transactions CASCADE;
DROP TABLE IF EXISTS public.shield_claims_v2 CASCADE;
DROP TABLE IF EXISTS public.worker_certifications CASCADE;
DROP TABLE IF EXISTS public.worker_scores CASCADE;
`,__vite_glob_0_18=`ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS gender TEXT,
  ADD COLUMN IF NOT EXISTS date_of_birth DATE,
  ADD COLUMN IF NOT EXISTS nationality TEXT;`,__vite_glob_0_19=`
ALTER TABLE public.employers
  ADD COLUMN IF NOT EXISTS full_name TEXT,
  ADD COLUMN IF NOT EXISTS date_of_birth DATE,
  ADD COLUMN IF NOT EXISTS gender TEXT,
  ADD COLUMN IF NOT EXISTS nationality TEXT,
  ADD COLUMN IF NOT EXISTS is_id_verified BOOLEAN NOT NULL DEFAULT false;
`,__vite_glob_0_20=`CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role public.app_role;
  v_requested text;
  v_phone text;
  v_company text;
BEGIN
  v_phone := COALESCE(NULLIF(NEW.phone, ''), NULLIF(NEW.raw_user_meta_data ->> 'phone', ''));
  v_requested := NULLIF(NEW.raw_user_meta_data ->> 'role', '');

  IF v_requested IN ('worker', 'employer') THEN
    v_role := v_requested::public.app_role;
  ELSE
    v_role := 'worker';
  END IF;

  v_company := COALESCE(NULLIF(NEW.raw_user_meta_data ->> 'company_name', ''), 'My Company');

  INSERT INTO public.profiles (id, avatar_url, phone, primary_role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'avatar_url',
    v_phone,
    v_role
  )
  ON CONFLICT (id) DO UPDATE
    SET avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
        phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
        primary_role = COALESCE(public.profiles.primary_role, EXCLUDED.primary_role);

  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, v_role) ON CONFLICT DO NOTHING;

  IF v_role = 'worker' THEN
    INSERT INTO public.workers (user_id, phone) VALUES (NEW.id, v_phone)
    ON CONFLICT (user_id) DO UPDATE
      SET phone = COALESCE(EXCLUDED.phone, public.workers.phone);
  ELSIF v_role = 'employer' THEN
    INSERT INTO public.employers (owner_user_id, company_name, contact_phone, contact_email)
    VALUES (NEW.id, v_company, v_phone, NULLIF(NEW.email, ''))
    ON CONFLICT (owner_user_id) DO UPDATE
      SET contact_phone = COALESCE(EXCLUDED.contact_phone, public.employers.contact_phone),
          contact_email = COALESCE(EXCLUDED.contact_email, public.employers.contact_email);
  END IF;

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RETURN NEW;
END;
$function$;`,__vite_glob_0_21=`CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role public.app_role;
  v_requested text;
  v_phone text;
  v_company text;
  v_provider text;
  v_email text;
BEGIN
  v_phone := COALESCE(NULLIF(NEW.phone, ''), NULLIF(NEW.raw_user_meta_data ->> 'phone', ''));
  v_requested := NULLIF(NEW.raw_user_meta_data ->> 'role', '');
  v_provider := NULLIF(NEW.raw_user_meta_data ->> 'signup_provider', '');

  -- Skip synthetic mock emails used for phone/social mock signups
  v_email := NULLIF(NEW.email, '');
  IF v_email IS NOT NULL AND (v_email LIKE '%@mock.naya.local' OR v_provider = 'phone') THEN
    v_email := NULL;
  END IF;

  IF v_requested IN ('worker', 'employer') THEN
    v_role := v_requested::public.app_role;
  ELSE
    v_role := 'worker';
  END IF;

  v_company := COALESCE(NULLIF(NEW.raw_user_meta_data ->> 'company_name', ''), 'My Company');

  INSERT INTO public.profiles (id, avatar_url, phone, primary_role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'avatar_url',
    v_phone,
    v_role
  )
  ON CONFLICT (id) DO UPDATE
    SET avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
        phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
        primary_role = COALESCE(public.profiles.primary_role, EXCLUDED.primary_role);

  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, v_role) ON CONFLICT DO NOTHING;

  IF v_role = 'worker' THEN
    INSERT INTO public.workers (user_id, phone) VALUES (NEW.id, v_phone)
    ON CONFLICT (user_id) DO UPDATE
      SET phone = COALESCE(EXCLUDED.phone, public.workers.phone);
  ELSIF v_role = 'employer' THEN
    INSERT INTO public.employers (owner_user_id, company_name, contact_phone, contact_email)
    VALUES (NEW.id, v_company, v_phone, v_email)
    ON CONFLICT (owner_user_id) DO UPDATE
      SET contact_phone = COALESCE(EXCLUDED.contact_phone, public.employers.contact_phone),
          contact_email = COALESCE(EXCLUDED.contact_email, public.employers.contact_email);
  END IF;

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RETURN NEW;
END;
$function$;`,__vite_glob_0_22="ALTER TABLE public.employers ADD COLUMN IF NOT EXISTS employer_type TEXT CHECK (employer_type IN ('household','corporate'));",__vite_glob_0_23=`ALTER TABLE public.employers ADD COLUMN IF NOT EXISTS is_business_verified boolean NOT NULL DEFAULT false;
UPDATE public.employers SET is_business_verified = true WHERE verified = true;`,__vite_glob_0_24="ALTER TABLE public.employers ADD COLUMN IF NOT EXISTS currency text;",__vite_glob_0_25=`CREATE OR REPLACE VIEW public.employers_public
WITH (security_invoker = true) AS
SELECT id, company_name, logo_url, country, city, industry, verified
FROM public.employers;

GRANT SELECT ON public.employers_public TO anon, authenticated;

-- Allow authenticated users to see minimal employer rows via the view.
-- The view uses security_invoker so we need a policy that grants SELECT to any authenticated user on the base table for these safe columns.
-- Simplest: add a policy that permits all authenticated to SELECT, but the app queries the view (limited columns) to avoid PII exposure.
CREATE POLICY "Authenticated can view employer basics"
ON public.employers
FOR SELECT
TO authenticated
USING (true);
`,__vite_glob_0_26=`-- Restrict column access on employers so contact_email/contact_phone stay private,
-- even though authenticated users can now see basic employer rows for job listings.
REVOKE SELECT ON public.employers FROM authenticated;
GRANT SELECT (
  id, owner_user_id, company_name, industry, country, city, address, website,
  logo_url, verified, created_at, updated_at, about, full_name, date_of_birth,
  gender, nationality, is_id_verified, employer_type, is_business_verified, currency
) ON public.employers TO authenticated;

-- Owners still need full access to their own row (including contact fields).
-- The existing "Owner can update" + "Admin can manage" policies plus this grant chain
-- give owners UPDATE; add explicit column grant for owners via a broader grant limited to their row is not possible per-column,
-- so re-grant SELECT on contact columns to authenticated but rely on RLS to hide non-owner rows for those.
-- Simpler: grant SELECT on contact cols only through a security-definer helper if needed later.
GRANT SELECT (contact_email, contact_phone) ON public.employers TO authenticated;

-- Now enforce with a column-level revoke wrapped in a stricter RLS check via a
-- separate policy is not feasible; instead, rely on app to not fetch contact_* except for owners.
-- The employers_public view already excludes contact columns for safe browsing.
`,__vite_glob_0_27=`ALTER TABLE public.employers
  ADD COLUMN IF NOT EXISTS team_size integer,
  ADD COLUMN IF NOT EXISTS family_size integer,
  ADD COLUMN IF NOT EXISTS founded_year integer,
  ADD COLUMN IF NOT EXISTS business_category text,
  ADD COLUMN IF NOT EXISTS benefits text[] NOT NULL DEFAULT '{}'::text[];`,__vite_glob_0_28=`
GRANT SELECT (id, owner_user_id, company_name, industry, country, city, address, website, logo_url, contact_email, contact_phone, verified, created_at, updated_at, about, full_name, date_of_birth, gender, nationality, is_id_verified, employer_type, is_business_verified, currency, team_size, family_size, founded_year, business_category, benefits)
ON public.employers TO authenticated;

GRANT UPDATE (about, team_size, family_size, founded_year, business_category, benefits, company_name, industry, country, city, address, website, logo_url, contact_email, contact_phone, full_name, date_of_birth, gender, nationality, is_id_verified, employer_type, is_business_verified, currency)
ON public.employers TO authenticated;

GRANT INSERT ON public.employers TO authenticated;
GRANT ALL ON public.employers TO service_role;
`,__vite_glob_0_29=`ALTER ROLE authenticated SET TIMEZONE = 'Asia/Jakarta';
ALTER ROLE anon SET TIMEZONE = 'Asia/Jakarta';
ALTER ROLE service_role SET TIMEZONE = 'Asia/Jakarta';
ALTER ROLE postgres SET TIMEZONE = 'Asia/Jakarta';`,__vite_glob_0_30="ALTER TABLE public.workers ADD COLUMN IF NOT EXISTS logo_url text;",__vite_glob_0_31=`
GRANT SELECT, INSERT, UPDATE, DELETE ON public.interviews TO authenticated;
GRANT ALL ON public.interviews TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.interview_slots TO authenticated;
GRANT ALL ON public.interview_slots TO service_role;

ALTER TABLE public.interviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.interview_slots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "interviews_employer_all" ON public.interviews
  FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.applications a
    JOIN public.jobs j ON j.id = a.job_id
    WHERE a.id = interviews.application_id
      AND public.is_employer_owner(j.employer_id, auth.uid())
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.applications a
    JOIN public.jobs j ON j.id = a.job_id
    WHERE a.id = interviews.application_id
      AND public.is_employer_owner(j.employer_id, auth.uid())
  ));

CREATE POLICY "interviews_worker_read" ON public.interviews
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.applications a
    WHERE a.id = interviews.application_id
      AND public.is_worker_self(a.worker_id)
  ));

CREATE POLICY "interviews_worker_update" ON public.interviews
  FOR UPDATE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.applications a
    WHERE a.id = interviews.application_id
      AND public.is_worker_self(a.worker_id)
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.applications a
    WHERE a.id = interviews.application_id
      AND public.is_worker_self(a.worker_id)
  ));

CREATE POLICY "slots_employer_all" ON public.interview_slots
  FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.interviews i
    JOIN public.applications a ON a.id = i.application_id
    JOIN public.jobs j ON j.id = a.job_id
    WHERE i.id = interview_slots.interview_id
      AND public.is_employer_owner(j.employer_id, auth.uid())
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.interviews i
    JOIN public.applications a ON a.id = i.application_id
    JOIN public.jobs j ON j.id = a.job_id
    WHERE i.id = interview_slots.interview_id
      AND public.is_employer_owner(j.employer_id, auth.uid())
  ));

CREATE POLICY "slots_worker_read" ON public.interview_slots
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.interviews i
    JOIN public.applications a ON a.id = i.application_id
    WHERE i.id = interview_slots.interview_id
      AND public.is_worker_self(a.worker_id)
  ));

CREATE POLICY "slots_worker_update" ON public.interview_slots
  FOR UPDATE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.interviews i
    JOIN public.applications a ON a.id = i.application_id
    WHERE i.id = interview_slots.interview_id
      AND public.is_worker_self(a.worker_id)
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.interviews i
    JOIN public.applications a ON a.id = i.application_id
    WHERE i.id = interview_slots.interview_id
      AND public.is_worker_self(a.worker_id)
  ));

CREATE TRIGGER trg_interviews_updated_at
  BEFORE UPDATE ON public.interviews
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE OR REPLACE FUNCTION public.notify_worker_on_interview()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_worker_user uuid;
  v_job_title text;
  v_employer text;
BEGIN
  SELECT w.user_id, j.title, COALESCE(e.company_name, e.full_name, 'An employer')
    INTO v_worker_user, v_job_title, v_employer
  FROM public.applications a
  JOIN public.workers w ON w.id = a.worker_id
  JOIN public.jobs j ON j.id = a.job_id
  JOIN public.employers e ON e.id = j.employer_id
  WHERE a.id = NEW.application_id;

  IF v_worker_user IS NOT NULL THEN
    INSERT INTO public.notifications (user_id, title, body, category, link, recipient_type, read)
    VALUES (
      v_worker_user,
      'Interview invitation from ' || v_employer,
      'You have been invited to interview for ' || COALESCE(v_job_title, 'a role') || '. Please confirm your availability.',
      'interview',
      '/worker/interview/' || NEW.id::text,
      'worker',
      false
    );
  END IF;

  RETURN NEW;
END $$;

CREATE TRIGGER trg_interview_notify
  AFTER INSERT ON public.interviews
  FOR EACH ROW EXECUTE FUNCTION public.notify_worker_on_interview();
`,__vite_glob_0_32=`-- 1. Add columns (nullable initially for backfill)
ALTER TABLE public.interviews
  ADD COLUMN IF NOT EXISTS worker_id uuid REFERENCES public.workers(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS employer_id uuid REFERENCES public.employers(id) ON DELETE CASCADE;

-- 2. Backfill from applications/jobs
UPDATE public.interviews i
SET worker_id = a.worker_id,
    employer_id = j.employer_id
FROM public.applications a
JOIN public.jobs j ON j.id = a.job_id
WHERE a.id = i.application_id
  AND (i.worker_id IS NULL OR i.employer_id IS NULL);

-- 3. Enforce NOT NULL
ALTER TABLE public.interviews
  ALTER COLUMN worker_id SET NOT NULL,
  ALTER COLUMN employer_id SET NOT NULL;

-- 4. Indexes
CREATE INDEX IF NOT EXISTS interviews_worker_id_idx ON public.interviews(worker_id);
CREATE INDEX IF NOT EXISTS interviews_employer_id_idx ON public.interviews(employer_id);

-- 5. Sync trigger — derive worker_id / employer_id from application when missing
CREATE OR REPLACE FUNCTION public.tg_interviews_sync_ids()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_worker uuid;
  v_employer uuid;
BEGIN
  IF NEW.worker_id IS NULL OR NEW.employer_id IS NULL THEN
    SELECT a.worker_id, j.employer_id
      INTO v_worker, v_employer
      FROM public.applications a
      JOIN public.jobs j ON j.id = a.job_id
     WHERE a.id = NEW.application_id;
    IF NEW.worker_id IS NULL THEN NEW.worker_id := v_worker; END IF;
    IF NEW.employer_id IS NULL THEN NEW.employer_id := v_employer; END IF;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS interviews_sync_ids ON public.interviews;
CREATE TRIGGER interviews_sync_ids
  BEFORE INSERT OR UPDATE ON public.interviews
  FOR EACH ROW EXECUTE FUNCTION public.tg_interviews_sync_ids();

-- 6. Replace RLS policies to use direct columns (faster + safer)
DROP POLICY IF EXISTS interviews_employer_all ON public.interviews;
DROP POLICY IF EXISTS interviews_worker_read ON public.interviews;
DROP POLICY IF EXISTS interviews_worker_update ON public.interviews;

CREATE POLICY interviews_employer_all ON public.interviews
  FOR ALL TO authenticated
  USING (public.is_employer_owner(employer_id, auth.uid()))
  WITH CHECK (public.is_employer_owner(employer_id, auth.uid()));

CREATE POLICY interviews_worker_read ON public.interviews
  FOR SELECT TO authenticated
  USING (public.is_worker_self(worker_id));

CREATE POLICY interviews_worker_update ON public.interviews
  FOR UPDATE TO authenticated
  USING (public.is_worker_self(worker_id))
  WITH CHECK (public.is_worker_self(worker_id));`,__vite_glob_0_33=`ALTER ROLE authenticated SET timezone TO 'Asia/Jakarta';
ALTER ROLE anon SET timezone TO 'Asia/Jakarta';
ALTER ROLE service_role SET timezone TO 'Asia/Jakarta';
ALTER ROLE authenticator SET timezone TO 'Asia/Jakarta';

CREATE OR REPLACE FUNCTION public.now_wib()
RETURNS timestamptz
LANGUAGE sql
STABLE
SET search_path = public
AS $$ SELECT now() AT TIME ZONE 'Asia/Jakarta' AT TIME ZONE 'Asia/Jakarta' $$;

GRANT EXECUTE ON FUNCTION public.now_wib() TO anon, authenticated, service_role;`,__vite_glob_0_34=`ALTER TABLE public.jobs
  ADD COLUMN IF NOT EXISTS required_skills text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS required_languages text[] NOT NULL DEFAULT '{}';`,__vite_glob_0_35=`DO $$
DECLARE
  v_country text;
  v_city text;
  r record;
BEGIN
  FOR r IN
    SELECT e.id, e.nationality, e.country, e.city,
      COALESCE(c.working_address, d.working_address) AS addr
    FROM public.employers e
    LEFT JOIN public.corporate_employer_details c ON c.employer_id = e.id
    LEFT JOIN public.domestic_employer_details d ON d.employer_id = e.id
    WHERE COALESCE(c.working_address, d.working_address) IS NOT NULL
  LOOP
    v_country := r.country;
    IF v_country IS NULL THEN
      v_country := CASE r.nationality
        WHEN 'Singaporean' THEN 'Singapore'
        WHEN 'Indonesian' THEN 'Indonesia'
        WHEN 'Taiwanese' THEN 'Taiwan'
        WHEN 'Hong Konger' THEN 'Hong Kong'
        WHEN 'Malaysian' THEN 'Malaysia'
        WHEN 'Japanese' THEN 'Japan'
        WHEN 'Saudi' THEN 'Saudi Arabia'
        WHEN 'Saudi Arabian' THEN 'Saudi Arabia'
        WHEN 'Macanese' THEN 'Macau'
        ELSE r.nationality
      END;
    END IF;

    SELECT c.city INTO v_city
    FROM (
      SELECT unnest(ARRAY['Ang Mo Kio','Bedok','Bishan','Bukit Timah','Changi','Choa Chu Kang','Clementi','Hougang','Jurong','Pasir Ris','Punggol','Sembawang','Sengkang','Serangoon','Tampines','Tanjong Pagar','Toa Payoh','Tuas','Woodlands','Yishun']) AS city, 'Singapore' AS country
      UNION ALL
      SELECT unnest(ARRAY['Central','Causeway Bay','Kowloon','Kowloon Tong','Mong Kok','Sheung Wan','Tai Koo','Tsim Sha Tsui','Wan Chai']), 'Hong Kong'
      UNION ALL
      SELECT unnest(ARRAY['Hsinchu','Kaohsiung','Keelung','Taichung','Tainan','Taipei','Taoyuan']), 'Taiwan'
      UNION ALL
      SELECT unnest(ARRAY['Dammam','Jeddah','Khobar','Makkah','Medina','Riyadh','Tabuk']), 'Saudi Arabia'
      UNION ALL
      SELECT unnest(ARRAY['Cotai','Macau','Taipa']), 'Macau'
    ) c
    WHERE c.country = v_country
      AND position(lower(c.city) in lower(r.addr)) > 0
    ORDER BY length(c.city) DESC
    LIMIT 1;

    IF v_country IS NOT NULL OR v_city IS NOT NULL THEN
      UPDATE public.employers
      SET country = COALESCE(v_country, country),
          city = COALESCE(v_city, city)
      WHERE id = r.id;
    END IF;
  END LOOP;
END $$;`,__vite_glob_0_36=`GRANT SELECT (
  id, owner_user_id, company_name, industry, country, city, address, website,
  logo_url, verified, created_at, updated_at, about, full_name, gender,
  nationality, is_id_verified, employer_type, is_business_verified, currency,
  team_size, family_size, founded_year, business_category, benefits
) ON public.employers TO authenticated;`,__vite_glob_0_37=`CREATE TABLE public.interview_resend_requests (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id uuid NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending',
  reason text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  decided_at timestamp with time zone,
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX interview_resend_requests_pending_uniq
  ON public.interview_resend_requests (application_id)
  WHERE status = 'pending';

GRANT SELECT, INSERT, UPDATE ON public.interview_resend_requests TO authenticated;
GRANT ALL ON public.interview_resend_requests TO service_role;

ALTER TABLE public.interview_resend_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Worker can view own resend requests"
ON public.interview_resend_requests FOR SELECT TO authenticated
USING (public.is_worker_self(worker_id));

CREATE POLICY "Worker can create own resend requests"
ON public.interview_resend_requests FOR INSERT TO authenticated
WITH CHECK (public.is_worker_self(worker_id));

CREATE POLICY "Employer can view resend requests for own jobs"
ON public.interview_resend_requests FOR SELECT TO authenticated
USING (public.is_employer_owner(employer_id, auth.uid()));

CREATE POLICY "Employer can decide resend requests for own jobs"
ON public.interview_resend_requests FOR UPDATE TO authenticated
USING (public.is_employer_owner(employer_id, auth.uid()))
WITH CHECK (public.is_employer_owner(employer_id, auth.uid()));

CREATE POLICY "Admins can view all resend requests"
ON public.interview_resend_requests FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER interview_resend_requests_set_updated_at
BEFORE UPDATE ON public.interview_resend_requests
FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();`,__vite_glob_0_38=`CREATE TABLE public.interview_recordings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  interview_id uuid NOT NULL REFERENCES public.interviews(id) ON DELETE CASCADE,
  worker_id uuid REFERENCES public.workers(id),
  employer_id uuid REFERENCES public.employers(id),
  ended_by text NOT NULL DEFAULT 'employer',
  duration_seconds integer NOT NULL DEFAULT 0,
  recording_url text,
  transcript text,
  compliance_flag text NOT NULL DEFAULT 'pending',
  flag_reason text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.interview_recordings TO authenticated;
GRANT ALL ON public.interview_recordings TO service_role;

ALTER TABLE public.interview_recordings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Participants can view interview recordings"
ON public.interview_recordings FOR SELECT TO authenticated
USING (
  public.is_worker_self(worker_id)
  OR public.is_employer_owner(employer_id, auth.uid())
  OR public.has_role(auth.uid(), 'admin')
);

CREATE POLICY "Participants can create interview recordings"
ON public.interview_recordings FOR INSERT TO authenticated
WITH CHECK (
  public.is_worker_self(worker_id)
  OR public.is_employer_owner(employer_id, auth.uid())
);

CREATE INDEX idx_interview_recordings_interview ON public.interview_recordings(interview_id);`,__vite_glob_0_39=`ALTER TABLE public.workers
  ADD COLUMN IF NOT EXISTS district text,
  ADD COLUMN IF NOT EXISTS address text;`,__vite_glob_0_40=`ALTER TABLE public.workers DROP COLUMN IF EXISTS current_country;
ALTER TABLE public.workers RENAME COLUMN current_city TO city;`,__vite_glob_0_41=`ALTER TABLE public.interview_recordings ADD COLUMN IF NOT EXISTS ended_at TIMESTAMP WITH TIME ZONE;

-- Ensure existing rows without ended_at fall back to created_at
UPDATE public.interview_recordings SET ended_at = created_at WHERE ended_at IS NULL;

-- Update the updated_at trigger still applies; no extra trigger needed for ended_at`,__vite_glob_0_42="ALTER TABLE public.job_offers ADD COLUMN IF NOT EXISTS letter jsonb;",__vite_glob_0_43=`ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'insurance_provider';

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role public.app_role;
  v_requested text;
  v_phone text;
  v_company text;
  v_provider text;
  v_email text;
BEGIN
  -- Admin-provisioned service provider accounts are set up explicitly, never here.
  IF COALESCE(NEW.raw_user_meta_data ->> 'account_type', '') = 'service_provider' THEN
    INSERT INTO public.profiles (id, full_name)
    VALUES (NEW.id, NULLIF(NEW.raw_user_meta_data ->> 'full_name', ''))
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
  END IF;

  v_phone := COALESCE(NULLIF(NEW.phone, ''), NULLIF(NEW.raw_user_meta_data ->> 'phone', ''));
  v_requested := NULLIF(NEW.raw_user_meta_data ->> 'role', '');
  v_provider := NULLIF(NEW.raw_user_meta_data ->> 'signup_provider', '');

  v_email := NULLIF(NEW.email, '');
  IF v_email IS NOT NULL AND (v_email LIKE '%@mock.naya.local' OR v_provider = 'phone') THEN
    v_email := NULL;
  END IF;

  IF v_requested IN ('worker', 'employer') THEN
    v_role := v_requested::public.app_role;
  ELSE
    v_role := 'worker';
  END IF;

  v_company := COALESCE(NULLIF(NEW.raw_user_meta_data ->> 'company_name', ''), 'My Company');

  INSERT INTO public.profiles (id, avatar_url, phone, primary_role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'avatar_url',
    v_phone,
    v_role
  )
  ON CONFLICT (id) DO UPDATE
    SET avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
        phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
        primary_role = COALESCE(public.profiles.primary_role, EXCLUDED.primary_role);

  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, v_role) ON CONFLICT DO NOTHING;

  IF v_role = 'worker' THEN
    INSERT INTO public.workers (user_id, phone) VALUES (NEW.id, v_phone)
    ON CONFLICT (user_id) DO UPDATE
      SET phone = COALESCE(EXCLUDED.phone, public.workers.phone);
  ELSIF v_role = 'employer' THEN
    INSERT INTO public.employers (owner_user_id, company_name, contact_phone, contact_email)
    VALUES (NEW.id, v_company, v_phone, v_email)
    ON CONFLICT (owner_user_id) DO UPDATE
      SET contact_phone = COALESCE(EXCLUDED.contact_phone, public.employers.contact_phone),
          contact_email = COALESCE(EXCLUDED.contact_email, public.employers.contact_email);
  END IF;

  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RETURN NEW;
END;
$function$;`,__vite_glob_0_44=`-- helper: is the given user the manpower provider assigned to this case (returns side)
CREATE OR REPLACE FUNCTION public.provider_case_side(_case_id uuid, _user_id uuid)
RETURNS text
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT CASE
    WHEN EXISTS (
      SELECT 1 FROM public.onboarding_cases oc
      JOIN public.service_providers sp ON sp.id = oc.origin_provider_id
      WHERE oc.id = _case_id AND sp.user_id = _user_id
    ) THEN 'origin'
    WHEN EXISTS (
      SELECT 1 FROM public.onboarding_cases oc
      JOIN public.service_providers sp ON sp.id = oc.destination_provider_id
      WHERE oc.id = _case_id AND sp.user_id = _user_id
    ) THEN 'destination'
    ELSE NULL
  END;
$$;

-- helper: can this user view the case (worker, employer, assigned provider, admin)
CREATE OR REPLACE FUNCTION public.can_view_onboarding_case(_case_id uuid, _user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    public.provider_case_side(_case_id, _user_id) IS NOT NULL
    OR public.has_role(_user_id, 'admin')
    OR EXISTS (
      SELECT 1
      FROM public.onboarding_cases oc
      JOIN public.job_offers o ON o.id = oc.job_offer_id
      JOIN public.applications a ON a.id = o.application_id
      JOIN public.workers w ON w.id = a.worker_id
      JOIN public.jobs j ON j.id = a.job_id
      JOIN public.employers e ON e.id = j.employer_id
      WHERE oc.id = _case_id
        AND (w.user_id = _user_id OR e.owner_user_id = _user_id)
    );
$$;

-- step confirmations
CREATE TABLE public.onboarding_step_confirmations (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  onboarding_case_id uuid NOT NULL REFERENCES public.onboarding_cases(id) ON DELETE CASCADE,
  step_index integer NOT NULL,
  side text NOT NULL,
  provider_id uuid REFERENCES public.service_providers(id),
  confirmed_by uuid REFERENCES auth.users(id),
  note text,
  confirmed_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  UNIQUE (onboarding_case_id, step_index, side)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.onboarding_step_confirmations TO authenticated;
GRANT ALL ON public.onboarding_step_confirmations TO service_role;

ALTER TABLE public.onboarding_step_confirmations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "View confirmations of visible cases"
  ON public.onboarding_step_confirmations FOR SELECT TO authenticated
  USING (public.can_view_onboarding_case(onboarding_case_id, auth.uid()));

CREATE POLICY "Assigned provider records own side"
  ON public.onboarding_step_confirmations FOR INSERT TO authenticated
  WITH CHECK (side = public.provider_case_side(onboarding_case_id, auth.uid()));

CREATE POLICY "Assigned provider updates own side"
  ON public.onboarding_step_confirmations FOR UPDATE TO authenticated
  USING (side = public.provider_case_side(onboarding_case_id, auth.uid()))
  WITH CHECK (side = public.provider_case_side(onboarding_case_id, auth.uid()));

CREATE TRIGGER onboarding_step_confirmations_updated
  BEFORE UPDATE ON public.onboarding_step_confirmations
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- auto-assign the two manpower providers when a case opens
CREATE OR REPLACE FUNCTION public.tg_onboarding_assign_providers()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.origin_provider_id IS NULL THEN
    SELECT mp.service_provider_id INTO NEW.origin_provider_id
    FROM public.manpower_providers mp
    JOIN public.service_providers sp ON sp.id = mp.service_provider_id
    WHERE mp.country_role = 'origin' AND sp.status <> 'disabled'
    ORDER BY sp.created_at
    LIMIT 1;
  END IF;
  IF NEW.destination_provider_id IS NULL THEN
    SELECT mp.service_provider_id INTO NEW.destination_provider_id
    FROM public.manpower_providers mp
    JOIN public.service_providers sp ON sp.id = mp.service_provider_id
    WHERE mp.country_role = 'destination' AND sp.status <> 'disabled'
    ORDER BY sp.created_at
    LIMIT 1;
  END IF;
  RETURN NEW;
END $$;

CREATE TRIGGER onboarding_cases_assign_providers
  BEFORE INSERT ON public.onboarding_cases
  FOR EACH ROW EXECUTE FUNCTION public.tg_onboarding_assign_providers();

-- advance the case when both sides confirmed the current step
CREATE OR REPLACE FUNCTION public.tg_onboarding_advance()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_done integer := 0;
  i integer;
  v_both boolean;
BEGIN
  FOR i IN 0..6 LOOP
    SELECT (
      EXISTS (SELECT 1 FROM public.onboarding_step_confirmations c
              WHERE c.onboarding_case_id = NEW.onboarding_case_id AND c.step_index = i AND c.side = 'origin')
      AND
      EXISTS (SELECT 1 FROM public.onboarding_step_confirmations c
              WHERE c.onboarding_case_id = NEW.onboarding_case_id AND c.step_index = i AND c.side = 'destination')
    ) INTO v_both;
    IF v_both THEN v_done := i + 1; ELSE EXIT; END IF;
  END LOOP;

  UPDATE public.onboarding_cases
     SET status = CASE WHEN v_done >= 7 THEN 'deployed' ELSE 'step_' || v_done::text END,
         updated_at = now()
   WHERE id = NEW.onboarding_case_id;

  RETURN NEW;
END $$;

CREATE TRIGGER onboarding_confirmations_advance
  AFTER INSERT OR UPDATE ON public.onboarding_step_confirmations
  FOR EACH ROW EXECUTE FUNCTION public.tg_onboarding_advance();

-- case + document visibility for assigned providers / worker / employer
DROP POLICY IF EXISTS "onboarding_cases_view" ON public.onboarding_cases;
CREATE POLICY "onboarding_cases_view"
  ON public.onboarding_cases FOR SELECT TO authenticated
  USING (public.can_view_onboarding_case(id, auth.uid()));

DROP POLICY IF EXISTS "onboarding_cases_provider_update" ON public.onboarding_cases;
CREATE POLICY "onboarding_cases_provider_update"
  ON public.onboarding_cases FOR UPDATE TO authenticated
  USING (public.provider_case_side(id, auth.uid()) IS NOT NULL OR public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.provider_case_side(id, auth.uid()) IS NOT NULL OR public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "onboarding_documents_view" ON public.onboarding_documents;
CREATE POLICY "onboarding_documents_view"
  ON public.onboarding_documents FOR SELECT TO authenticated
  USING (public.can_view_onboarding_case(onboarding_case_id, auth.uid()));

DROP POLICY IF EXISTS "onboarding_documents_provider_write" ON public.onboarding_documents;
CREATE POLICY "onboarding_documents_provider_write"
  ON public.onboarding_documents FOR INSERT TO authenticated
  WITH CHECK (public.provider_case_side(onboarding_case_id, auth.uid()) IS NOT NULL);

DROP POLICY IF EXISTS "onboarding_documents_provider_update" ON public.onboarding_documents;
CREATE POLICY "onboarding_documents_provider_update"
  ON public.onboarding_documents FOR UPDATE TO authenticated
  USING (public.provider_case_side(onboarding_case_id, auth.uid()) IS NOT NULL)
  WITH CHECK (public.provider_case_side(onboarding_case_id, auth.uid()) IS NOT NULL);`,__vite_glob_0_45=`ALTER TABLE public.onboarding_documents
  ADD COLUMN IF NOT EXISTS step_index integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS side text NOT NULL DEFAULT 'origin',
  ADD COLUMN IF NOT EXISTS label text,
  ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now();

ALTER TABLE public.onboarding_documents
  DROP CONSTRAINT IF EXISTS onboarding_documents_side_check;
ALTER TABLE public.onboarding_documents
  ADD CONSTRAINT onboarding_documents_side_check CHECK (side IN ('origin','destination'));

ALTER TABLE public.onboarding_documents
  DROP CONSTRAINT IF EXISTS onboarding_documents_step_check;
ALTER TABLE public.onboarding_documents
  ADD CONSTRAINT onboarding_documents_step_check CHECK (step_index BETWEEN 0 AND 6);

CREATE UNIQUE INDEX IF NOT EXISTS onboarding_documents_unique_doc
  ON public.onboarding_documents (onboarding_case_id, step_index, side, document_type);

DROP POLICY IF EXISTS od_via_case ON public.onboarding_documents;

GRANT SELECT, INSERT, UPDATE ON public.onboarding_documents TO authenticated;
GRANT ALL ON public.onboarding_documents TO service_role;

CREATE OR REPLACE FUNCTION public.onboarding_required_documents()
RETURNS TABLE (step_index integer, side text, document_type text, label text)
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
  SELECT * FROM (VALUES
    (0,'origin','ktp_kk','KTP & Kartu Keluarga'),
    (0,'origin','family_consent','Family consent letter (Lurah / Kepala Desa)'),
    (0,'origin','medical_result','Medical checkup result (Sarana Kesehatan)'),
    (0,'origin','siskop2mi','SiskoP2MI data verification'),
    (1,'origin','blk_certificate','BLK-LN training certificate'),
    (1,'origin','uji_kompetensi','Uji Kompetensi (competency test) result'),
    (2,'origin','passport','Passport (Immigration issued)'),
    (2,'origin','ipa_copy','IPA letter linked to worker profile'),
    (3,'origin','bpjs','BPJS Ketenagakerjaan insurance policy'),
    (3,'origin','epmi_card','Digital E-PMI card'),
    (3,'origin','pap_certificate','PAP pre-departure briefing certificate'),
    (3,'origin','id_contract','Signed Indonesian employment contract'),
    (3,'origin','flight_ticket','One-way flight ticket'),
    (4,'destination','biodata_pack','Helper biodata pack for employer'),
    (4,'destination','mom_wp_application','MOM work permit (IPA) application'),
    (4,'destination','eop_confirmation','Employer Orientation Programme confirmation'),
    (5,'destination','security_bond','Security bond'),
    (5,'destination','medical_insurance','Medical & personal accident insurance'),
    (5,'destination','giro_levy','GIRO levy authorisation with MOM'),
    (5,'destination','sg_contract','Signed employment contract & safety agreement'),
    (6,'destination','flight_itinerary','Flight itinerary filed with MOM'),
    (6,'destination','airport_pickup','Airport pickup confirmation'),
    (6,'destination','settling_in','Settling-in programme record')
  ) AS t(step_index, side, document_type, label);
$$;

CREATE OR REPLACE FUNCTION public.tg_onboarding_seed_documents()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.onboarding_documents (onboarding_case_id, step_index, side, document_type, label, status)
  SELECT NEW.id, d.step_index, d.side, d.document_type, d.label, 'pending'
  FROM public.onboarding_required_documents() d
  ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS onboarding_cases_seed_documents ON public.onboarding_cases;
CREATE TRIGGER onboarding_cases_seed_documents
AFTER INSERT ON public.onboarding_cases
FOR EACH ROW EXECUTE FUNCTION public.tg_onboarding_seed_documents();

INSERT INTO public.onboarding_documents (onboarding_case_id, step_index, side, document_type, label, status)
SELECT c.id, d.step_index, d.side, d.document_type, d.label, 'pending'
FROM public.onboarding_cases c
CROSS JOIN public.onboarding_required_documents() d
ON CONFLICT DO NOTHING;`,__vite_glob_0_46=`ALTER TABLE public.service_providers
  ADD COLUMN IF NOT EXISTS logo_url text,
  ADD COLUMN IF NOT EXISTS provider_ref text,
  ADD COLUMN IF NOT EXISTS contact_email text,
  ADD COLUMN IF NOT EXISTS contact_phone text,
  ADD COLUMN IF NOT EXISTS country text,
  ADD COLUMN IF NOT EXISTS about text;

CREATE OR REPLACE FUNCTION public.is_loan_service_owner(_loan_service_id uuid, _user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.loan_services ls
    JOIN public.service_providers sp ON sp.id = ls.loan_provider_id
    WHERE ls.id = _loan_service_id AND sp.user_id = _user_id
  );
$$;

DROP POLICY IF EXISTS "loan service provider select" ON public.loan_applications;
CREATE POLICY "loan service provider select"
ON public.loan_applications FOR SELECT TO authenticated
USING (public.is_loan_service_owner(loan_service_id, auth.uid()));

DROP POLICY IF EXISTS "loan service provider update" ON public.loan_applications;
CREATE POLICY "loan service provider update"
ON public.loan_applications FOR UPDATE TO authenticated
USING (public.is_loan_service_owner(loan_service_id, auth.uid()))
WITH CHECK (public.is_loan_service_owner(loan_service_id, auth.uid()));`,__vite_glob_0_47=`ALTER TABLE public.escrow_payments DROP CONSTRAINT IF EXISTS escrow_payments_status_check;
ALTER TABLE public.escrow_payments ADD CONSTRAINT escrow_payments_status_check
  CHECK (status = ANY (ARRAY['pending','paid','completed','failed','refunded']));

ALTER TABLE public.onboarding_cases DROP CONSTRAINT IF EXISTS onboarding_cases_status_check;
ALTER TABLE public.onboarding_cases ADD CONSTRAINT onboarding_cases_status_check
  CHECK (status = ANY (ARRAY['step_0','step_1','step_2','step_3','step_4','step_5','step_6','step_7','deployed','in_progress','documents_complete','employer_acknowledged','flight_pending','arrived','closed']));

INSERT INTO public.escrow_payments (job_offer_id, amount, status, paid_at)
SELECT o.id, 1500, 'paid', now()
FROM public.job_offers o
WHERE o.status = 'accepted'
  AND NOT EXISTS (SELECT 1 FROM public.escrow_payments e WHERE e.job_offer_id = o.id);

INSERT INTO public.onboarding_cases (job_offer_id, status)
SELECT o.id, 'step_0'
FROM public.job_offers o
JOIN public.escrow_payments e ON e.job_offer_id = o.id AND e.status = 'paid'
WHERE NOT EXISTS (SELECT 1 FROM public.onboarding_cases c WHERE c.job_offer_id = o.id);`,__vite_glob_0_48=`INSERT INTO public.remittance_providers (service_provider_id, rate, processing_time)
SELECT sp.id, 11845, 'Within minutes'
FROM public.service_providers sp
WHERE sp.provider_type = 'remittance'
ON CONFLICT (service_provider_id) DO NOTHING;`,__vite_glob_0_49=`-- 1. Consent records: purpose + recipient, and one active record per consent type
ALTER TABLE public.consent_records
  ADD COLUMN IF NOT EXISTS purpose text,
  ADD COLUMN IF NOT EXISTS shared_with text,
  ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

CREATE UNIQUE INDEX IF NOT EXISTS consent_records_worker_type_uniq
  ON public.consent_records (worker_id, consent_type)
  WHERE shared_with IS NULL;

DROP TRIGGER IF EXISTS trg_consent_records_updated ON public.consent_records;
CREATE TRIGGER trg_consent_records_updated BEFORE UPDATE ON public.consent_records
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- 2. Document access log
CREATE TABLE IF NOT EXISTS public.document_access_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  onboarding_case_id uuid REFERENCES public.onboarding_cases(id) ON DELETE CASCADE,
  onboarding_document_id uuid REFERENCES public.onboarding_documents(id) ON DELETE SET NULL,
  actor_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  actor_role text,
  action text NOT NULL DEFAULT 'view',
  document_type text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.document_access_log TO authenticated;
GRANT ALL ON public.document_access_log TO service_role;
ALTER TABLE public.document_access_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "dal_insert_case_participants" ON public.document_access_log
  FOR INSERT TO authenticated
  WITH CHECK (public.can_view_onboarding_case(onboarding_case_id, auth.uid()) AND actor_user_id = auth.uid());

CREATE POLICY "dal_select_case_participants" ON public.document_access_log
  FOR SELECT TO authenticated
  USING (public.can_view_onboarding_case(onboarding_case_id, auth.uid()));

-- 3. AI assessment methodology register (internal audit)
CREATE TABLE IF NOT EXISTS public.ai_assessment_methodology (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  version text NOT NULL,
  scope text NOT NULL,
  description text,
  model_reference text,
  effective_from date NOT NULL DEFAULT current_date,
  last_reviewed_at date,
  reviewer text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.ai_assessment_methodology TO authenticated;
GRANT ALL ON public.ai_assessment_methodology TO service_role;
ALTER TABLE public.ai_assessment_methodology ENABLE ROW LEVEL SECURITY;

CREATE POLICY "aam_admin_read" ON public.ai_assessment_methodology
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_aam_updated BEFORE UPDATE ON public.ai_assessment_methodology
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

INSERT INTO public.ai_assessment_methodology (version, scope, description, model_reference, effective_from, last_reviewed_at, reviewer)
VALUES
  ('1.0', 'certification_assessment', 'AI scoring of recorded video and voice certification exams: task completion, spoken clarity, vocabulary range and safety-procedure accuracy. Human review available on request.', 'lovable-ai/gemini-flash', current_date, current_date, 'NAYA compliance team'),
  ('1.0', 'job_matching', 'Recommendation scoring that compares worker skills, languages, certifications and availability against employer job requirements. Advisory only; hiring decisions are made by employers.', 'rule-weighted + embedding similarity', current_date, current_date, 'NAYA compliance team');

-- 4. Data deletion requests + retention exemptions
CREATE TABLE IF NOT EXISTS public.data_deletion_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'requested',
  note text,
  requested_at timestamptz NOT NULL DEFAULT now(),
  acknowledged_at timestamptz,
  completed_at timestamptz,
  backup_purge_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.data_deletion_requests TO authenticated;
GRANT ALL ON public.data_deletion_requests TO service_role;
ALTER TABLE public.data_deletion_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ddr_owner_select" ON public.data_deletion_requests
  FOR SELECT TO authenticated USING (public.is_worker_self(worker_id) OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "ddr_owner_insert" ON public.data_deletion_requests
  FOR INSERT TO authenticated WITH CHECK (public.is_worker_self(worker_id));

CREATE TRIGGER trg_ddr_updated BEFORE UPDATE ON public.data_deletion_requests
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TABLE IF NOT EXISTS public.data_retention_exemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  deletion_request_id uuid NOT NULL REFERENCES public.data_deletion_requests(id) ON DELETE CASCADE,
  data_category text NOT NULL,
  reason text NOT NULL,
  retained_until date,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.data_retention_exemptions TO authenticated;
GRANT ALL ON public.data_retention_exemptions TO service_role;
ALTER TABLE public.data_retention_exemptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "dre_owner_select" ON public.data_retention_exemptions
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.data_deletion_requests r
    WHERE r.id = deletion_request_id
      AND (public.is_worker_self(r.worker_id) OR public.has_role(auth.uid(), 'admin'))
  ));

-- 5. Restrict manpower providers to their own side's documents
DROP POLICY IF EXISTS "onboarding_documents_view" ON public.onboarding_documents;
CREATE POLICY "onboarding_documents_view" ON public.onboarding_documents
  FOR SELECT TO authenticated
  USING (
    CASE
      WHEN public.provider_case_side(onboarding_case_id, auth.uid()) IS NOT NULL
        THEN public.provider_case_side(onboarding_case_id, auth.uid()) = side
      ELSE public.can_view_onboarding_case(onboarding_case_id, auth.uid())
    END
  );

DROP POLICY IF EXISTS "onboarding_documents_provider_update" ON public.onboarding_documents;
CREATE POLICY "onboarding_documents_provider_update" ON public.onboarding_documents
  FOR UPDATE TO authenticated
  USING (public.provider_case_side(onboarding_case_id, auth.uid()) = side)
  WITH CHECK (public.provider_case_side(onboarding_case_id, auth.uid()) = side);

DROP POLICY IF EXISTS "onboarding_documents_provider_write" ON public.onboarding_documents;
CREATE POLICY "onboarding_documents_provider_write" ON public.onboarding_documents
  FOR INSERT TO authenticated
  WITH CHECK (public.provider_case_side(onboarding_case_id, auth.uid()) = side);`,__vite_glob_0_50=`-- 1. New service provider type: EWA (Earned Wage Access) partner
ALTER TABLE public.service_providers DROP CONSTRAINT IF EXISTS service_providers_provider_type_check;
ALTER TABLE public.service_providers ADD CONSTRAINT service_providers_provider_type_check
  CHECK (provider_type = ANY (ARRAY['remittance'::text,'manpower'::text,'loan'::text,'insurance'::text,'ewa'::text]));

ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'ewa_provider';

-- 2. EWA provider settings (one row per EWA service provider)
CREATE TABLE public.ewa_providers (
  service_provider_id uuid PRIMARY KEY REFERENCES public.service_providers(id) ON DELETE CASCADE,
  supported_country text NOT NULL,
  max_percentage numeric NOT NULL DEFAULT 40,
  withdrawal_fee numeric NOT NULL DEFAULT 0,
  funding_source text NOT NULL DEFAULT 'Partner balance sheet',
  priority integer NOT NULL DEFAULT 100,
  active boolean NOT NULL DEFAULT false,
  -- POJK 4/2025 Art. 28: signed written cooperation / data-sharing agreement
  agreement_ref text,
  agreement_signed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.ewa_providers TO authenticated;
GRANT ALL ON public.ewa_providers TO service_role;
ALTER TABLE public.ewa_providers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ewa providers readable by authenticated" ON public.ewa_providers
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "ewa provider manages own settings" ON public.ewa_providers
  FOR UPDATE TO authenticated
  USING (public.is_service_provider_owner(service_provider_id, auth.uid()) OR public.has_role(auth.uid(),'admin'))
  WITH CHECK (public.is_service_provider_owner(service_provider_id, auth.uid()) OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "admins add ewa providers" ON public.ewa_providers
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_ewa_providers_updated BEFORE UPDATE ON public.ewa_providers
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- An EWA provider may only go active once the written agreement is on file.
CREATE OR REPLACE FUNCTION public.tg_ewa_provider_requires_agreement()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.active AND (NULLIF(btrim(COALESCE(NEW.agreement_ref,'')),'') IS NULL OR NEW.agreement_signed_at IS NULL) THEN
    RAISE EXCEPTION 'A signed written cooperation & data-sharing agreement reference is required before an EWA partner can be activated';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER trg_ewa_provider_agreement BEFORE INSERT OR UPDATE ON public.ewa_providers
  FOR EACH ROW EXECUTE FUNCTION public.tg_ewa_provider_requires_agreement();

-- 3. Employer opt-in for the Early Salary programme
CREATE TABLE public.employer_ewa_settings (
  employer_id uuid PRIMARY KEY REFERENCES public.employers(id) ON DELETE CASCADE,
  enabled boolean NOT NULL DEFAULT false,
  cover_fees boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.employer_ewa_settings TO authenticated;
GRANT ALL ON public.employer_ewa_settings TO service_role;
ALTER TABLE public.employer_ewa_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "employer ewa settings readable" ON public.employer_ewa_settings
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "employer manages own ewa settings" ON public.employer_ewa_settings
  FOR INSERT TO authenticated
  WITH CHECK (public.is_employer_owner(employer_id, auth.uid()) OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "employer updates own ewa settings" ON public.employer_ewa_settings
  FOR UPDATE TO authenticated
  USING (public.is_employer_owner(employer_id, auth.uid()) OR public.has_role(auth.uid(),'admin'))
  WITH CHECK (public.is_employer_owner(employer_id, auth.uid()) OR public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_employer_ewa_updated BEFORE UPDATE ON public.employer_ewa_settings
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- 4. Early Salary withdrawal requests (access to wages already earned)
CREATE TABLE public.ewa_withdrawals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  ewa_provider_id uuid REFERENCES public.ewa_providers(service_provider_id),
  amount numeric NOT NULL CHECK (amount > 0),
  fee numeric NOT NULL DEFAULT 0,
  fee_covered_by_employer boolean NOT NULL DEFAULT false,
  currency text,
  status text NOT NULL DEFAULT 'pending' CHECK (status = ANY (ARRAY['pending','processing','completed','failed'])),
  provider_ref text,
  failure_reason text,
  cycle_start date NOT NULL,
  cycle_end date NOT NULL,
  requested_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.ewa_withdrawals TO authenticated;
GRANT ALL ON public.ewa_withdrawals TO service_role;
ALTER TABLE public.ewa_withdrawals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "worker reads own early salary" ON public.ewa_withdrawals
  FOR SELECT TO authenticated
  USING (
    public.is_worker_self(worker_id)
    OR public.is_employer_owner(employer_id, auth.uid())
    OR public.is_service_provider_owner(ewa_provider_id, auth.uid())
    OR public.has_role(auth.uid(),'admin')
  );
CREATE POLICY "worker requests own early salary" ON public.ewa_withdrawals
  FOR INSERT TO authenticated WITH CHECK (public.is_worker_self(worker_id));
CREATE POLICY "provider updates assigned early salary" ON public.ewa_withdrawals
  FOR UPDATE TO authenticated
  USING (public.is_service_provider_owner(ewa_provider_id, auth.uid()) OR public.has_role(auth.uid(),'admin'))
  WITH CHECK (public.is_service_provider_owner(ewa_provider_id, auth.uid()) OR public.has_role(auth.uid(),'admin'));
CREATE INDEX idx_ewa_withdrawals_worker ON public.ewa_withdrawals(worker_id, cycle_start);
CREATE INDEX idx_ewa_withdrawals_provider ON public.ewa_withdrawals(ewa_provider_id, status);
CREATE TRIGGER trg_ewa_withdrawals_updated BEFORE UPDATE ON public.ewa_withdrawals
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();`,__vite_glob_0_51=`ALTER TABLE public.onboarding_documents DROP CONSTRAINT IF EXISTS onboarding_documents_step_check;
ALTER TABLE public.onboarding_documents ADD CONSTRAINT onboarding_documents_step_check CHECK (step_index >= 0 AND step_index <= 9);

ALTER TABLE public.onboarding_cases DROP CONSTRAINT IF EXISTS onboarding_cases_status_check;
ALTER TABLE public.onboarding_cases ADD CONSTRAINT onboarding_cases_status_check CHECK (status = ANY (ARRAY['step_0','step_1','step_2','step_3','step_4','step_5','step_6','step_7','step_8','step_9','step_10','deployed','in_progress','documents_complete','employer_acknowledged','flight_pending','arrived','closed']));

CREATE OR REPLACE FUNCTION public.onboarding_required_documents()
 RETURNS TABLE(step_index integer, side text, document_type text, label text)
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  SELECT * FROM (VALUES
    -- Step 1 — Initial agency registration (origin)
    (0,'origin','ktp','National ID Card (KTP) — original + copies'),
    (0,'origin','kk','Family Card (KK) — original + copies'),
    (0,'origin','birth_marriage_cert','Birth or marriage certificate — original + copies'),
    (0,'origin','diploma','Latest educational diploma — original + copies'),
    (0,'origin','guardian_letter','Guardian permission letter (stamped by Lurah)'),
    (0,'origin','skck','Police certificate of good conduct (SKCK)'),
    (0,'origin','photos_red','Passport-sized photos, red background'),
    -- Step 2 — Preliminary medical examination (origin)
    (1,'origin','medical_referral','Medical referral form from the P3MI agency'),
    (1,'origin','medical_result','Medical fitness result (Sarana Kesehatan)'),
    -- Step 3 — Skill training & competency exam (origin)
    (2,'origin','training_slip','Training enrolment slip (BLKLN)'),
    (2,'origin','bnsp_certificate','BNSP competency certificate'),
    -- Step 4 — Passport & SISKOP2MI data upload (origin)
    (3,'origin','recommendation_letter','Recommendation letter from Disnaker / BP2MI'),
    (3,'origin','siskop2mi','SISKOP2MI data, medical & competency upload'),
    (3,'origin','passport','International passport (Immigration issued)'),
    -- Step 5 — Employer interview & job offer (destination)
    (4,'destination','biodata_pack','Helper biodata pack for the employer'),
    (4,'destination','consent_form','Signed written consent for the EA to apply for the work permit'),
    (4,'destination','signed_contract','Signed employment contract'),
    -- Step 6 — Singapore work permit application / IPA (destination)
    (5,'destination','mom_wp_application','MOM work permit application submitted'),
    (5,'destination','ipa_letter','Printed physical IPA letter sent to Indonesia'),
    (5,'destination','vetted_contract','Employment contract vetted by Singapore authorities'),
    -- Step 7 — Pre-departure orientation PDO/OPP (origin)
    (6,'origin','pdo_certificate','PDO / OPP attendance certificate (BP2MI)'),
    (6,'origin','ipa_original','Original Singapore IPA letter presented at BP2MI'),
    (6,'origin','passport_validity','Passport valid for at least 6 months'),
    -- Step 8 — e-PMI generation & departure (origin)
    (7,'origin','bpjs','BPJS Ketenagakerjaan social security card'),
    (7,'origin','epmi_card','e-PMI card / barcode'),
    (7,'origin','flight_ticket','Plane ticket / boarding pass'),
    -- Step 9 — Post-arrival medical & Settling-In Programme (destination)
    (8,'destination','sg_medical_form','Singapore clinic health examination form (within 14 days)'),
    (8,'destination','sip_record','Settling-In Programme (SIP) attendance record'),
    (8,'destination','arrival_confirmation','Airport pickup & accommodation confirmation'),
    -- Step 10 — Work permit card registration at MOM (destination)
    (9,'destination','notification_letter','Singapore Notification Letter (temporary slip)'),
    (9,'destination','mom_biometrics','MOM Services Centre photo & fingerprint registration'),
    (9,'destination','work_permit_card','Physical Work Permit card issued')
  ) AS t(step_index, side, document_type, label);
$function$;

CREATE OR REPLACE FUNCTION public.tg_onboarding_advance()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_done integer := 0;
  i integer;
  v_both boolean;
BEGIN
  FOR i IN 0..9 LOOP
    SELECT (
      EXISTS (SELECT 1 FROM public.onboarding_step_confirmations c
              WHERE c.onboarding_case_id = NEW.onboarding_case_id AND c.step_index = i AND c.side = 'origin')
      AND
      EXISTS (SELECT 1 FROM public.onboarding_step_confirmations c
              WHERE c.onboarding_case_id = NEW.onboarding_case_id AND c.step_index = i AND c.side = 'destination')
    ) INTO v_both;
    IF v_both THEN v_done := i + 1; ELSE EXIT; END IF;
  END LOOP;

  UPDATE public.onboarding_cases
     SET status = CASE WHEN v_done >= 10 THEN 'deployed' ELSE 'step_' || v_done::text END,
         updated_at = now()
   WHERE id = NEW.onboarding_case_id;

  RETURN NEW;
END $function$;`,__vite_glob_0_52=`CREATE OR REPLACE FUNCTION public.onboarding_step_side(_step_index integer)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path TO 'public'
AS $$
  SELECT CASE WHEN _step_index IN (4,5,8,9) THEN 'destination' ELSE 'origin' END;
$$;

CREATE OR REPLACE FUNCTION public.tg_onboarding_advance()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_done integer := 0;
  i integer;
  v_ok boolean;
BEGIN
  FOR i IN 0..9 LOOP
    SELECT EXISTS (
      SELECT 1 FROM public.onboarding_step_confirmations c
       WHERE c.onboarding_case_id = NEW.onboarding_case_id
         AND c.step_index = i
         AND c.side = public.onboarding_step_side(i)
    ) INTO v_ok;
    IF v_ok THEN v_done := i + 1; ELSE EXIT; END IF;
  END LOOP;

  UPDATE public.onboarding_cases
     SET status = CASE WHEN v_done >= 10 THEN 'deployed' ELSE 'step_' || v_done::text END,
         updated_at = now()
   WHERE id = NEW.onboarding_case_id;

  RETURN NEW;
END $function$;`,__vite_glob_0_53=`GRANT SELECT, INSERT, UPDATE, DELETE ON public.job_scores TO authenticated;
GRANT ALL ON public.job_scores TO service_role;`,__vite_glob_0_54=`-- Remove the "Employer interview & job offer" step from the onboarding tracker.
-- The interview/offer flow happens before onboarding, so it should not be tracked
-- as one of the deployment steps. This renumbers the remaining 9 steps and keeps
-- the stored documents/confirmations aligned with the new blueprint.

-- 1. Align existing stored documents with the new numbering FIRST so the later
--    check constraint passes.
--    Delete the removed interview/offer step (old index 4) and shift later steps down.
DELETE FROM public.onboarding_documents WHERE step_index = 4;
UPDATE public.onboarding_documents SET step_index = step_index - 1 WHERE step_index > 4;

-- 2. Align existing provider confirmations the same way.
DELETE FROM public.onboarding_step_confirmations WHERE step_index = 4;
UPDATE public.onboarding_step_confirmations SET step_index = step_index - 1 WHERE step_index > 4;

-- 3. Update step-side lookup for the new 9-step sequence.
--    Destination steps are now: 4 (work permit IPA), 7 (arrival/SIP), 8 (MOM card).
CREATE OR REPLACE FUNCTION public.onboarding_step_side(_step_index integer)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path TO 'public'
AS $$
  SELECT CASE WHEN _step_index IN (4,7,8) THEN 'destination' ELSE 'origin' END;
$$;

-- 4. Advance logic now loops 0..8 and marks deployed at 9 completed steps.
CREATE OR REPLACE FUNCTION public.tg_onboarding_advance()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_done integer := 0;
  i integer;
  v_ok boolean;
BEGIN
  FOR i IN 0..8 LOOP
    SELECT EXISTS (
      SELECT 1 FROM public.onboarding_step_confirmations c
       WHERE c.onboarding_case_id = NEW.onboarding_case_id
         AND c.step_index = i
         AND c.side = public.onboarding_step_side(i)
    ) INTO v_ok;
    IF v_ok THEN v_done := i + 1; ELSE EXIT; END IF;
  END LOOP;

  UPDATE public.onboarding_cases
     SET status = CASE WHEN v_done >= 9 THEN 'deployed' ELSE 'step_' || v_done::text END,
         updated_at = now()
   WHERE id = NEW.onboarding_case_id;

  RETURN NEW;
END $function$;

-- 5. Allow step_index only up to 8.
ALTER TABLE public.onboarding_documents
  DROP CONSTRAINT IF EXISTS onboarding_documents_step_check;
ALTER TABLE public.onboarding_documents
  ADD CONSTRAINT onboarding_documents_step_check CHECK (step_index >= 0 AND step_index <= 8);

-- 6. Redefine the required-document checklist without the interview/offer step
--    and with later steps renumbered down by one.
CREATE OR REPLACE FUNCTION public.onboarding_required_documents()
RETURNS TABLE(step_index integer, side text, document_type text, label text)
LANGUAGE sql
IMMUTABLE
SET search_path TO 'public'
AS $function$
  SELECT * FROM (VALUES
    -- Step 1 — Initial agency registration (origin)
    (0,'origin','ktp','National ID Card (KTP) — original + copies'),
    (0,'origin','kk','Family Card (KK) — original + copies'),
    (0,'origin','birth_marriage_cert','Birth or marriage certificate — original + copies'),
    (0,'origin','diploma','Latest educational diploma — original + copies'),
    (0,'origin','guardian_letter','Guardian permission letter (stamped by Lurah)'),
    (0,'origin','skck','Police certificate of good conduct (SKCK)'),
    (0,'origin','photos_red','Passport-sized photos, red background'),
    -- Step 2 — Preliminary medical examination (origin)
    (1,'origin','medical_referral','Medical referral form from the P3MI agency'),
    (1,'origin','medical_result','Medical fitness result (Sarana Kesehatan)'),
    -- Step 3 — Skill training & competency exam (origin)
    (2,'origin','training_slip','Training enrolment slip (BLKLN)'),
    (2,'origin','bnsp_certificate','BNSP competency certificate'),
    -- Step 4 — Passport & SISKOP2MI data upload (origin)
    (3,'origin','recommendation_letter','Recommendation letter from Disnaker / BP2MI'),
    (3,'origin','siskop2mi','SISKOP2MI data, medical & competency upload'),
    (3,'origin','passport','International passport (Immigration issued)'),
    -- Step 5 — Singapore work permit application / IPA (destination)
    (4,'destination','mom_wp_application','MOM work permit application submitted'),
    (4,'destination','ipa_letter','Printed physical IPA letter sent to Indonesia'),
    (4,'destination','vetted_contract','Employment contract vetted by Singapore authorities'),
    -- Step 6 — Pre-departure orientation PDO/OPP (origin)
    (5,'origin','pdo_certificate','PDO / OPP attendance certificate (BP2MI)'),
    (5,'origin','ipa_original','Original Singapore IPA letter presented at BP2MI'),
    (5,'origin','passport_validity','Passport valid for at least 6 months'),
    -- Step 7 — e-PMI generation & departure (origin)
    (6,'origin','bpjs','BPJS Ketenagakerjaan social security card'),
    (6,'origin','epmi_card','e-PMI card / barcode'),
    (6,'origin','flight_ticket','Plane ticket / boarding pass'),
    -- Step 8 — Post-arrival medical & Settling-In Programme (destination)
    (7,'destination','sg_medical_form','Singapore clinic health examination form (within 14 days)'),
    (7,'destination','sip_record','Settling-In Programme (SIP) attendance record'),
    (7,'destination','arrival_confirmation','Airport pickup & accommodation confirmation'),
    -- Step 9 — Work permit card registration at MOM (destination)
    (8,'destination','notification_letter','Singapore Notification Letter (temporary slip)'),
    (8,'destination','mom_biometrics','MOM Services Centre photo & fingerprint registration'),
    (8,'destination','work_permit_card','Physical Work Permit card issued')
  ) AS t(step_index, side, document_type, label);
$function$;
`,__vite_glob_0_55=`ALTER TABLE public.onboarding_cases
  DROP CONSTRAINT IF EXISTS onboarding_cases_status_check;

ALTER TABLE public.onboarding_cases
  ADD CONSTRAINT onboarding_cases_status_check CHECK (
    status = ANY (ARRAY[
      'step_0','step_1','step_2','step_3','step_4','step_5','step_6','step_7','step_8','step_9',
      'deployed','in_progress','documents_complete','employer_acknowledged','flight_pending','arrived','closed'
    ])
  );`,__vite_glob_0_56=`ALTER TABLE public.employer_ewa_settings
  ADD COLUMN IF NOT EXISTS ewa_provider_id uuid REFERENCES public.ewa_providers(service_provider_id),
  ADD COLUMN IF NOT EXISTS provider_account_ref text,
  ADD COLUMN IF NOT EXISTS provider_connected_at timestamptz,
  ADD COLUMN IF NOT EXISTS connected_by uuid REFERENCES auth.users(id);`,__vite_glob_0_57=`CREATE TABLE public.job_score_events (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  worker_id uuid NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
  source_key text NOT NULL,
  event_type text NOT NULL DEFAULT 'normal_score',
  label text NOT NULL,
  points integer NOT NULL DEFAULT 0,
  occurred_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT job_score_events_type_chk CHECK (event_type IN ('starter_challenge','normal_score')),
  CONSTRAINT job_score_events_unique_source UNIQUE (worker_id, source_key)
);

GRANT SELECT, INSERT ON public.job_score_events TO authenticated;
GRANT ALL ON public.job_score_events TO service_role;

ALTER TABLE public.job_score_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workers can view their own score events"
ON public.job_score_events FOR SELECT TO authenticated
USING (public.can_view_worker(worker_id));

CREATE POLICY "Workers can log their own score events"
ON public.job_score_events FOR INSERT TO authenticated
WITH CHECK (public.is_worker_self(worker_id));

CREATE INDEX job_score_events_worker_idx ON public.job_score_events (worker_id, occurred_at DESC);

CREATE POLICY "Workers can record their own challenge progress"
ON public.challenge_progress FOR INSERT TO authenticated
WITH CHECK (public.is_worker_self(worker_id));

CREATE POLICY "Workers can update their own challenge progress"
ON public.challenge_progress FOR UPDATE TO authenticated
USING (public.is_worker_self(worker_id))
WITH CHECK (public.is_worker_self(worker_id));

INSERT INTO public.starter_challenges (mission_name, bonus_score)
SELECT v.mission_name, 25
FROM (VALUES
  ('Complete Identity Verification'),
  ('Complete Mandatory Profile'),
  ('Apply to 3 Jobs'),
  ('Attend First Interview')
) AS v(mission_name)
WHERE NOT EXISTS (
  SELECT 1 FROM public.starter_challenges sc WHERE sc.mission_name = v.mission_name
);`,__vite_glob_0_58=`ALTER TABLE public.worker_job_profile
  ADD COLUMN IF NOT EXISTS interview_pref_days text[] NOT NULL DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS interview_pref_time_start text,
  ADD COLUMN IF NOT EXISTS interview_pref_time_end text,
  ADD COLUMN IF NOT EXISTS interview_pref_note text;`,__vite_glob_0_59=`CREATE INDEX IF NOT EXISTS idx_saved_jobs_worker ON public.saved_jobs (worker_id, saved_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_job ON public.applications (job_id, applied_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_worker ON public.applications (worker_id, applied_at DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_employer_status ON public.jobs (employer_id, status, posted_at DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_status_posted ON public.jobs (status, posted_at DESC);
CREATE INDEX IF NOT EXISTS idx_workers_user ON public.workers (user_id);
CREATE INDEX IF NOT EXISTS idx_workers_employer ON public.workers (employer_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_user ON public.user_roles (user_id);
CREATE INDEX IF NOT EXISTS idx_interviews_application ON public.interviews (application_id);
CREATE INDEX IF NOT EXISTS idx_interviews_worker ON public.interviews (worker_id);
CREATE INDEX IF NOT EXISTS idx_interviews_employer ON public.interviews (employer_id);
CREATE INDEX IF NOT EXISTS idx_job_offers_application ON public.job_offers (application_id);
CREATE INDEX IF NOT EXISTS idx_onboarding_documents_case ON public.onboarding_documents (onboarding_case_id, step_index);
CREATE INDEX IF NOT EXISTS idx_onboarding_cases_offer ON public.onboarding_cases (job_offer_id);
CREATE INDEX IF NOT EXISTS idx_onboarding_step_conf_case ON public.onboarding_step_confirmations (onboarding_case_id, step_index);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON public.notifications (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_worker_job_profile_worker ON public.worker_job_profile (worker_id);
CREATE INDEX IF NOT EXISTS idx_job_score_events_worker ON public.job_score_events (worker_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_profile_views_worker ON public.profile_views (worker_id, viewed_at DESC);
CREATE INDEX IF NOT EXISTS idx_challenge_progress_worker ON public.challenge_progress (worker_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_worker ON public.lesson_progress (worker_id);
CREATE INDEX IF NOT EXISTS idx_remittance_cases_provider ON public.remittance_cases (remittance_provider_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_loan_applications_worker ON public.loan_applications (worker_id, submitted_at DESC);
ANALYZE;`,__vite_glob_0_60=`CREATE OR REPLACE FUNCTION public.employer_has_candidate(_worker_id uuid, _user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.applications a
    JOIN public.jobs j ON j.id = a.job_id
    JOIN public.employers e ON e.id = j.employer_id
    WHERE a.worker_id = _worker_id AND e.owner_user_id = _user_id
  ) OR EXISTS (
    SELECT 1
    FROM public.interviews i
    JOIN public.employers e ON e.id = i.employer_id
    WHERE i.worker_id = _worker_id AND e.owner_user_id = _user_id
  );
$$;

CREATE POLICY "wjp employer of candidate view" ON public.worker_job_profile
FOR SELECT TO authenticated
USING (public.employer_has_candidate(worker_id, auth.uid()));`,__vite_glob_0_61=`ALTER TABLE public.applications DROP CONSTRAINT IF EXISTS applications_status_check;
ALTER TABLE public.applications ADD CONSTRAINT applications_status_check CHECK (status = ANY (ARRAY[
  'submitted','under_review','invited','interview_invited','interviewing','shortlisted',
  'offered','offer_accepted','offer_declined','rejected','withdrawn','hired','deployed'
]));`,__vite_glob_0_62=`ALTER TABLE public.jobs
  ADD COLUMN IF NOT EXISTS start_availability text NOT NULL DEFAULT 'immediate',
  ADD COLUMN IF NOT EXISTS notice_period_months integer;

ALTER TABLE public.jobs DROP CONSTRAINT IF EXISTS jobs_start_availability_check;
ALTER TABLE public.jobs ADD CONSTRAINT jobs_start_availability_check
  CHECK (start_availability IN ('immediate','notice','flexible'));`,__vite_glob_0_63=`CREATE TABLE public.interview_reports (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  interview_id uuid NOT NULL REFERENCES public.interviews(id) ON DELETE CASCADE,
  reporter_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reporter_role text NOT NULL CHECK (reporter_role IN ('worker','employer')),
  category text NOT NULL,
  details text,
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','reviewing','resolved','dismissed')),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.interview_reports TO authenticated;
GRANT ALL ON public.interview_reports TO service_role;

ALTER TABLE public.interview_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Reporters can create their own reports"
ON public.interview_reports FOR INSERT TO authenticated
WITH CHECK (auth.uid() = reporter_user_id);

CREATE POLICY "Reporters can view their own reports"
ON public.interview_reports FOR SELECT TO authenticated
USING (auth.uid() = reporter_user_id);

CREATE TRIGGER interview_reports_set_updated_at
BEFORE UPDATE ON public.interview_reports
FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE INDEX idx_interview_reports_interview ON public.interview_reports(interview_id);`,__vite_glob_0_64=`
-- 1. arrival_confirmations: participant-only access
DROP POLICY IF EXISTS "ac_via_case" ON public.arrival_confirmations;
CREATE POLICY "arrival_confirmations_participants_select"
ON public.arrival_confirmations FOR SELECT TO authenticated
USING (public.can_view_onboarding_case(onboarding_case_id, auth.uid()));
CREATE POLICY "arrival_confirmations_participants_insert"
ON public.arrival_confirmations FOR INSERT TO authenticated
WITH CHECK (public.can_view_onboarding_case(onboarding_case_id, auth.uid()));
CREATE POLICY "arrival_confirmations_participants_update"
ON public.arrival_confirmations FOR UPDATE TO authenticated
USING (public.can_view_onboarding_case(onboarding_case_id, auth.uid()))
WITH CHECK (public.can_view_onboarding_case(onboarding_case_id, auth.uid()));

-- 2. final_settlements: participant-only access
DROP POLICY IF EXISTS "fs_via_case" ON public.final_settlements;
CREATE POLICY "final_settlements_participants_select"
ON public.final_settlements FOR SELECT TO authenticated
USING (public.can_view_onboarding_case(onboarding_case_id, auth.uid()));
CREATE POLICY "final_settlements_providers_insert"
ON public.final_settlements FOR INSERT TO authenticated
WITH CHECK (
  public.provider_case_side(onboarding_case_id, auth.uid()) IS NOT NULL
  OR public.has_role(auth.uid(), 'admin')
);
CREATE POLICY "final_settlements_providers_update"
ON public.final_settlements FOR UPDATE TO authenticated
USING (
  public.provider_case_side(onboarding_case_id, auth.uid()) IS NOT NULL
  OR public.has_role(auth.uid(), 'admin')
)
WITH CHECK (
  public.provider_case_side(onboarding_case_id, auth.uid()) IS NOT NULL
  OR public.has_role(auth.uid(), 'admin')
);

-- 3. employers: remove blanket PII exposure, keep engagement-based access
CREATE OR REPLACE FUNCTION public.is_employer_engaged_with_user(_employer_id uuid, _user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.applications a
    JOIN public.jobs j ON j.id = a.job_id
    JOIN public.workers w ON w.id = a.worker_id
    WHERE j.employer_id = _employer_id
      AND w.user_id = _user_id
  );
$$;

DROP POLICY IF EXISTS "Authenticated can view employer basics" ON public.employers;
CREATE POLICY "Engaged workers can view their employers"
ON public.employers FOR SELECT TO authenticated
USING (public.is_employer_engaged_with_user(id, auth.uid()));

-- Non-PII employer profile, safe for public job browsing
CREATE OR REPLACE VIEW public.employers_public
WITH (security_invoker = false) AS
SELECT id, company_name, logo_url, country, city, industry, verified,
       about, team_size, family_size, founded_year, business_category,
       benefits, employer_type, currency, nationality, is_business_verified,
       is_id_verified, created_at
FROM public.employers;

GRANT SELECT ON public.employers_public TO authenticated, anon;
`,__vite_glob_0_65=`
DROP VIEW IF EXISTS public.employers_public;

CREATE TABLE IF NOT EXISTS public.employer_public_profiles (
  id uuid PRIMARY KEY REFERENCES public.employers(id) ON DELETE CASCADE,
  company_name text,
  logo_url text,
  country text,
  city text,
  industry text,
  verified boolean,
  about text,
  team_size integer,
  family_size integer,
  founded_year integer,
  business_category text,
  benefits text[],
  employer_type text,
  currency text,
  nationality text,
  is_business_verified boolean,
  is_id_verified boolean,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

GRANT SELECT ON public.employer_public_profiles TO authenticated, anon;
GRANT ALL ON public.employer_public_profiles TO service_role;

ALTER TABLE public.employer_public_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Employer business profiles are readable" ON public.employer_public_profiles;
CREATE POLICY "Employer business profiles are readable"
ON public.employer_public_profiles FOR SELECT TO authenticated, anon
USING (true);

CREATE OR REPLACE FUNCTION public.sync_employer_public_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.employer_public_profiles AS p (
    id, company_name, logo_url, country, city, industry, verified, about,
    team_size, family_size, founded_year, business_category, benefits,
    employer_type, currency, nationality, is_business_verified, is_id_verified,
    created_at, updated_at
  ) VALUES (
    NEW.id, NEW.company_name, NEW.logo_url, NEW.country, NEW.city, NEW.industry,
    NEW.verified, NEW.about, NEW.team_size, NEW.family_size, NEW.founded_year,
    NEW.business_category, NEW.benefits, NEW.employer_type, NEW.currency,
    NEW.nationality, NEW.is_business_verified, NEW.is_id_verified,
    COALESCE(NEW.created_at, now()), now()
  )
  ON CONFLICT (id) DO UPDATE SET
    company_name = EXCLUDED.company_name,
    logo_url = EXCLUDED.logo_url,
    country = EXCLUDED.country,
    city = EXCLUDED.city,
    industry = EXCLUDED.industry,
    verified = EXCLUDED.verified,
    about = EXCLUDED.about,
    team_size = EXCLUDED.team_size,
    family_size = EXCLUDED.family_size,
    founded_year = EXCLUDED.founded_year,
    business_category = EXCLUDED.business_category,
    benefits = EXCLUDED.benefits,
    employer_type = EXCLUDED.employer_type,
    currency = EXCLUDED.currency,
    nationality = EXCLUDED.nationality,
    is_business_verified = EXCLUDED.is_business_verified,
    is_id_verified = EXCLUDED.is_id_verified,
    updated_at = now();
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.sync_employer_public_profile() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS employers_sync_public_profile ON public.employers;
CREATE TRIGGER employers_sync_public_profile
AFTER INSERT OR UPDATE ON public.employers
FOR EACH ROW EXECUTE FUNCTION public.sync_employer_public_profile();

INSERT INTO public.employer_public_profiles (
  id, company_name, logo_url, country, city, industry, verified, about,
  team_size, family_size, founded_year, business_category, benefits,
  employer_type, currency, nationality, is_business_verified, is_id_verified, created_at
)
SELECT id, company_name, logo_url, country, city, industry, verified, about,
       team_size, family_size, founded_year, business_category, benefits,
       employer_type, currency, nationality, is_business_verified, is_id_verified,
       COALESCE(created_at, now())
FROM public.employers
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.jobs
  DROP CONSTRAINT IF EXISTS jobs_employer_public_profile_fkey;
ALTER TABLE public.jobs
  ADD CONSTRAINT jobs_employer_public_profile_fkey
  FOREIGN KEY (employer_id) REFERENCES public.employer_public_profiles(id) ON DELETE CASCADE;
`,__vite_glob_0_66=`DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT tablename, policyname FROM pg_policies
    WHERE schemaname='public' AND qual='true' AND cmd='SELECT'
      AND tablename <> 'employer_ewa_settings'
  LOOP
    EXECUTE format('DROP POLICY %I ON public.%I', r.policyname, r.tablename);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO authenticated USING (auth.uid() IS NOT NULL)', r.policyname, r.tablename);
  END LOOP;
END $$;

DROP POLICY "employer ewa settings readable" ON public.employer_ewa_settings;
CREATE POLICY "employer ewa settings readable" ON public.employer_ewa_settings
FOR SELECT TO authenticated USING (
  public.is_employer_owner(employer_id, auth.uid())
  OR public.has_role(auth.uid(), 'admin')
  OR public.is_employer_of_worker_user(employer_id, auth.uid())
  OR (ewa_provider_id IS NOT NULL AND public.is_service_provider_owner(ewa_provider_id, auth.uid()))
);`,__vite_glob_1_0=`ALTER TABLE public.loan_services
  ADD COLUMN IF NOT EXISTS product_code text,
  ADD COLUMN IF NOT EXISTS product_name text,
  ADD COLUMN IF NOT EXISTS enabled boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS min_amount numeric,
  ADD COLUMN IF NOT EXISTS max_amount numeric,
  ADD COLUMN IF NOT EXISTS tenure_months integer,
  ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

CREATE UNIQUE INDEX IF NOT EXISTS loan_services_provider_code_uq ON public.loan_services(loan_provider_id, product_code) WHERE product_code IS NOT NULL;`,__vite_glob_1_1=`ALTER TABLE public.remittance_providers ADD COLUMN IF NOT EXISTS fee numeric;
ALTER TABLE public.remittance_providers ADD COLUMN IF NOT EXISTS rates jsonb;
ALTER TABLE public.remittance_providers ADD COLUMN IF NOT EXISTS api_synced_at timestamptz;
ALTER TABLE public.remittance_cases ADD COLUMN IF NOT EXISTS transfer_fee numeric;
ALTER TABLE public.remittance_cases ADD COLUMN IF NOT EXISTS exchange_rate numeric;
ALTER TABLE public.remittance_cases ADD COLUMN IF NOT EXISTS recipient_amount numeric;`,__vite_glob_1_2=`ALTER TABLE public.loan_applications ADD COLUMN IF NOT EXISTS interest_rate_monthly numeric NOT NULL DEFAULT 0, ADD COLUMN IF NOT EXISTS disbursed_at timestamptz, ADD COLUMN IF NOT EXISTS repayment_schedule jsonb NOT NULL DEFAULT '[]'::jsonb;
GRANT SELECT ON public.loan_applications TO authenticated;
REVOKE INSERT, UPDATE ON public.loan_applications FROM authenticated;
GRANT ALL ON public.loan_applications TO service_role;
CREATE OR REPLACE FUNCTION public.submit_worker_loan(_service_id uuid, _amount numeric, _months integer) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE w uuid; s public.loan_services%ROWTYPE; result uuid;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in to submit a loan'; END IF;
 SELECT id INTO w FROM public.workers WHERE user_id=auth.uid();
 IF w IS NULL THEN RAISE EXCEPTION 'Worker profile not found'; END IF;
 SELECT * INTO s FROM public.loan_services WHERE id=_service_id;
 IF s.id IS NULL OR NOT s.enabled THEN RAISE EXCEPTION 'Loan product unavailable'; END IF;
 IF _amount IS NULL OR _months IS NULL OR _amount < s.min_amount OR _amount > s.max_amount OR _months < 1 OR _months > s.tenure_months THEN RAISE EXCEPTION 'Amount or tenure is outside lender terms'; END IF;
 INSERT INTO public.loan_applications(worker_id,loan_service_id,provider_user_id,provider_type,amount,currency,term_months,purpose,status,interest_rate_monthly)
 SELECT w,s.id,sp.user_id,'loan',_amount,'IDR',_months,s.loan_type,'pending_review',coalesce(s.interest_rate,0) FROM public.service_providers sp WHERE sp.id=s.loan_provider_id AND sp.provider_type='loan' RETURNING id INTO result;
 IF result IS NULL THEN RAISE EXCEPTION 'Lender not found'; END IF;
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.submit_worker_loan(uuid,numeric,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.submit_worker_loan(uuid,numeric,integer) TO authenticated;
CREATE OR REPLACE FUNCTION public.set_lender_loan_status(_id uuid,_status text,_first_due date DEFAULT NULL) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE a public.loan_applications%ROWTYPE; schedule jsonb; monthly numeric; d date;
BEGIN
 SELECT la.* INTO a FROM public.loan_applications la JOIN public.loan_services ls ON ls.id=la.loan_service_id JOIN public.service_providers sp ON sp.id=ls.loan_provider_id WHERE la.id=_id AND sp.user_id=auth.uid() AND sp.provider_type='loan' FOR UPDATE OF la;
 IF a.id IS NULL THEN RAISE EXCEPTION 'Application not found for this lender'; END IF;
 IF NOT ((_status='pending_documents' AND a.status IN ('pending_review','pending','submitted','under_review','review','verifying')) OR (_status='disbursed' AND a.status IN ('pending_documents','approved')) OR (_status='rejected' AND a.status IN ('pending_review','pending','submitted','under_review','review','verifying','pending_documents','approved'))) THEN RAISE EXCEPTION 'Invalid loan status transition'; END IF;
 IF _status='disbursed' THEN
  IF _first_due IS NULL OR _first_due <= (now() AT TIME ZONE 'Asia/Jakarta')::date THEN RAISE EXCEPTION 'First repayment must be after the disbursement date'; END IF;
  IF a.term_months IS NULL OR a.term_months < 1 THEN RAISE EXCEPTION 'Loan tenure is missing'; END IF;
  monthly := round(a.amount/a.term_months + a.amount*a.interest_rate_monthly/100);
  SELECT jsonb_agg(jsonb_build_object('installment',n+1,'dueDate',to_char((_first_due + n*interval '1 month')::date,'YYYY-MM-DD'),'amount',CASE WHEN n=a.term_months-1 THEN round(a.amount+a.amount*a.interest_rate_monthly/100*a.term_months)-monthly*(a.term_months-1) ELSE monthly END) ORDER BY n) INTO schedule FROM generate_series(0,a.term_months-1) n;
  UPDATE public.loan_applications SET status=_status,disbursed_at=now(),repayment_schedule=schedule,updated_at=now() WHERE id=a.id;
 ELSE
  UPDATE public.loan_applications SET status=_status,updated_at=now() WHERE id=a.id;
 END IF;
END $$;
REVOKE ALL ON FUNCTION public.set_lender_loan_status(uuid,text,date) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.set_lender_loan_status(uuid,text,date) TO authenticated;
CREATE OR REPLACE FUNCTION public.list_my_loan_applications() RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT coalesce(jsonb_agg(to_jsonb(t) ORDER BY t.submitted_at DESC),'[]'::jsonb) FROM (
 SELECT la.*,sp.provider_name,w.full_name AS worker_name,w.logo_url AS worker_photo,ls.loan_type
 FROM public.loan_applications la JOIN public.workers w ON w.id=la.worker_id LEFT JOIN public.loan_services ls ON ls.id=la.loan_service_id LEFT JOIN public.service_providers sp ON sp.id=ls.loan_provider_id
 WHERE w.user_id=auth.uid() OR (sp.user_id=auth.uid() AND sp.provider_type='loan') OR la.provider_user_id=auth.uid()
 ) t;
$$;
REVOKE ALL ON FUNCTION public.list_my_loan_applications() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.list_my_loan_applications() TO authenticated;`,__vite_glob_1_3=`CREATE OR REPLACE FUNCTION public.list_lender_catalogue_identity()
RETURNS TABLE(id uuid, provider_name text, logo_url text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT sp.id, sp.provider_name, sp.logo_url FROM public.service_providers sp WHERE auth.uid() IS NOT NULL AND sp.provider_type = 'loan' AND sp.status = 'active'; $$;
REVOKE ALL ON FUNCTION public.list_lender_catalogue_identity() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.list_lender_catalogue_identity() TO authenticated, service_role;`,__vite_glob_1_4=`CREATE OR REPLACE FUNCTION public.submit_worker_loan(_service_id uuid, _amount numeric, _months integer) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE w uuid; s public.loan_services%ROWTYPE; result uuid;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in to submit a loan'; END IF;
 SELECT id INTO w FROM public.workers WHERE user_id=auth.uid();
 IF w IS NULL THEN RAISE EXCEPTION 'Worker profile not found'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(w::text, 0));
 IF EXISTS (SELECT 1 FROM public.loan_applications WHERE worker_id=w AND status IN ('pending_review','pending_documents','pending','submitted','under_review','review','verifying','approved')) THEN
  RAISE EXCEPTION 'You already have an ongoing loan application. Please wait until it is disbursed or rejected before applying again.';
 END IF;
 SELECT * INTO s FROM public.loan_services WHERE id=_service_id;
 IF s.id IS NULL OR NOT s.enabled THEN RAISE EXCEPTION 'Loan product unavailable'; END IF;
 IF _amount IS NULL OR _months IS NULL OR _amount < s.min_amount OR _amount > s.max_amount OR _months < 1 OR _months > s.tenure_months THEN RAISE EXCEPTION 'Amount or tenure is outside lender terms'; END IF;
 INSERT INTO public.loan_applications(worker_id,loan_service_id,provider_user_id,provider_type,amount,currency,term_months,purpose,status,interest_rate_monthly)
 SELECT w,s.id,sp.user_id,'loan',_amount,'IDR',_months,s.loan_type,'pending_review',coalesce(s.interest_rate,0) FROM public.service_providers sp WHERE sp.id=s.loan_provider_id AND sp.provider_type='loan' RETURNING id INTO result;
 IF result IS NULL THEN RAISE EXCEPTION 'Lender not found'; END IF;
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.submit_worker_loan(uuid,numeric,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.submit_worker_loan(uuid,numeric,integer) TO authenticated;`,__vite_glob_1_5=`CREATE OR REPLACE FUNCTION public.set_lender_loan_status(_id uuid, _status text, _first_due date DEFAULT NULL::date)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE a public.loan_applications%ROWTYPE; schedule jsonb; monthly numeric;
BEGIN
 SELECT la.* INTO a FROM public.loan_applications la JOIN public.loan_services ls ON ls.id=la.loan_service_id JOIN public.service_providers sp ON sp.id=ls.loan_provider_id WHERE la.id=_id AND sp.user_id=auth.uid() AND sp.provider_type='loan' FOR UPDATE OF la;
 IF a.id IS NULL THEN RAISE EXCEPTION 'Application not found for this lender'; END IF;
 IF NOT ((_status='pending_documents' AND a.status IN ('pending_review','pending','submitted','under_review','review','verifying')) OR (_status='arranging_disbursement' AND a.status IN ('pending_documents','approved')) OR (_status='disbursed' AND a.status='arranging_disbursement') OR (_status='rejected' AND a.status IN ('pending_review','pending','submitted','under_review','review','verifying','pending_documents','approved','arranging_disbursement'))) THEN RAISE EXCEPTION 'Invalid loan status transition: verify documents and arrange disbursement before marking disbursed'; END IF;
 IF _status='disbursed' THEN
  IF _first_due IS NULL OR _first_due <= (now() AT TIME ZONE 'Asia/Jakarta')::date THEN RAISE EXCEPTION 'First repayment must be after the disbursement date'; END IF;
  IF a.term_months IS NULL OR a.term_months < 1 THEN RAISE EXCEPTION 'Loan tenure is missing'; END IF;
  monthly := round(a.amount/a.term_months + a.amount*a.interest_rate_monthly/100);
  SELECT jsonb_agg(jsonb_build_object('installment',n+1,'dueDate',to_char((_first_due + n*interval '1 month')::date,'YYYY-MM-DD'),'amount',CASE WHEN n=a.term_months-1 THEN round(a.amount+a.amount*a.interest_rate_monthly/100*a.term_months)-monthly*(a.term_months-1) ELSE monthly END) ORDER BY n) INTO schedule FROM generate_series(0,a.term_months-1) n;
  UPDATE public.loan_applications SET status=_status,disbursed_at=now(),repayment_schedule=schedule,updated_at=now() WHERE id=a.id;
 ELSE
  UPDATE public.loan_applications SET status=_status,updated_at=now() WHERE id=a.id;
 END IF;
END $function$;
REVOKE ALL ON FUNCTION public.set_lender_loan_status(uuid,text,date) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.set_lender_loan_status(uuid,text,date) TO authenticated;
CREATE OR REPLACE FUNCTION public.submit_worker_loan(_service_id uuid, _amount numeric, _months integer)
 RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE w uuid; s public.loan_services%ROWTYPE; result uuid;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in to submit a loan'; END IF;
 SELECT id INTO w FROM public.workers WHERE user_id=auth.uid();
 IF w IS NULL THEN RAISE EXCEPTION 'Worker profile not found'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(w::text, 0));
 IF EXISTS (SELECT 1 FROM public.loan_applications WHERE worker_id=w AND status IN ('pending_review','pending_documents','arranging_disbursement','pending','submitted','under_review','review','verifying','approved')) THEN
  RAISE EXCEPTION 'You already have an ongoing loan application. Please wait until it is disbursed or rejected before applying again.';
 END IF;
 SELECT * INTO s FROM public.loan_services WHERE id=_service_id;
 IF s.id IS NULL OR NOT s.enabled THEN RAISE EXCEPTION 'Loan product unavailable'; END IF;
 IF _amount IS NULL OR _months IS NULL OR _amount < s.min_amount OR _amount > s.max_amount OR _months < 1 OR _months > s.tenure_months THEN RAISE EXCEPTION 'Amount or tenure is outside lender terms'; END IF;
 INSERT INTO public.loan_applications(worker_id,loan_service_id,provider_user_id,provider_type,amount,currency,term_months,purpose,status,interest_rate_monthly)
 SELECT w,s.id,sp.user_id,'loan',_amount,'IDR',_months,s.loan_type,'pending_review',coalesce(s.interest_rate,0) FROM public.service_providers sp WHERE sp.id=s.loan_provider_id AND sp.provider_type='loan' RETURNING id INTO result;
 IF result IS NULL THEN RAISE EXCEPTION 'Lender not found'; END IF;
 RETURN result;
END $function$;
REVOKE ALL ON FUNCTION public.submit_worker_loan(uuid,numeric,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.submit_worker_loan(uuid,numeric,integer) TO authenticated;`,__vite_glob_1_6=`CREATE OR REPLACE FUNCTION public.loan_repayment_schedule(_amount numeric, _months integer, _rate numeric, _disbursed_date date)
RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $$
 SELECT jsonb_agg(jsonb_build_object('installment',n,'dueDate',to_char((_disbursed_date + n*interval '1 month')::date,'YYYY-MM-DD'),'amount',CASE WHEN n=_months THEN round(_amount+_amount*_rate/100*_months)-round(_amount/_months+_amount*_rate/100)*(_months-1) ELSE round(_amount/_months+_amount*_rate/100) END) ORDER BY n) FROM generate_series(1,_months) n;
$$;
REVOKE ALL ON FUNCTION public.loan_repayment_schedule(numeric,integer,numeric,date) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.loan_repayment_schedule(numeric,integer,numeric,date) TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.set_lender_loan_status(_id uuid, _status text, _first_due date DEFAULT NULL::date)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE a public.loan_applications%ROWTYPE; schedule jsonb; disbursed_time timestamptz;
BEGIN
 SELECT la.* INTO a FROM public.loan_applications la JOIN public.loan_services ls ON ls.id=la.loan_service_id JOIN public.service_providers sp ON sp.id=ls.loan_provider_id WHERE la.id=_id AND sp.user_id=auth.uid() AND sp.provider_type='loan' FOR UPDATE OF la;
 IF a.id IS NULL THEN RAISE EXCEPTION 'Application not found for this lender'; END IF;
 IF NOT ((_status='pending_documents' AND a.status IN ('pending_review','pending','submitted','under_review','review','verifying')) OR (_status='arranging_disbursement' AND a.status IN ('pending_documents','approved')) OR (_status='disbursed' AND a.status='arranging_disbursement') OR (_status='rejected' AND a.status IN ('pending_review','pending','submitted','under_review','review','verifying','pending_documents','approved','arranging_disbursement'))) THEN RAISE EXCEPTION 'Invalid loan status transition: verify documents and arrange disbursement before marking disbursed'; END IF;
 IF _status='disbursed' THEN
  IF a.term_months IS NULL OR a.term_months < 1 THEN RAISE EXCEPTION 'Loan tenure is missing'; END IF;
  disbursed_time := now();
  schedule := public.loan_repayment_schedule(a.amount,a.term_months,coalesce(a.interest_rate_monthly,0),(disbursed_time AT TIME ZONE 'Asia/Jakarta')::date);
  UPDATE public.loan_applications SET status=_status,disbursed_at=disbursed_time,repayment_schedule=schedule,updated_at=disbursed_time WHERE id=a.id;
 ELSE
  UPDATE public.loan_applications SET status=_status,updated_at=now() WHERE id=a.id;
 END IF;
END $function$;
COMMENT ON FUNCTION public.set_lender_loan_status(uuid,text,date) IS 'Repayments automatically start one calendar month after disbursement. Legacy _first_due parameter is deprecated and ignored.';
REVOKE ALL ON FUNCTION public.set_lender_loan_status(uuid,text,date) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.set_lender_loan_status(uuid,text,date) TO authenticated;`,__vite_glob_1_7=`CREATE OR REPLACE FUNCTION public.record_lender_loan_repayment(_id uuid, _installment integer)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE a public.loan_applications%ROWTYPE; schedule jsonb; paid_time timestamptz := now(); all_paid boolean;
BEGIN
 SELECT la.* INTO a FROM public.loan_applications la JOIN public.loan_services ls ON ls.id=la.loan_service_id JOIN public.service_providers sp ON sp.id=ls.loan_provider_id WHERE la.id=_id AND sp.user_id=auth.uid() AND sp.provider_type='loan' FOR UPDATE OF la;
 IF a.id IS NULL THEN RAISE EXCEPTION 'Loan not found for this lender'; END IF;
 IF a.status <> 'disbursed' THEN RAISE EXCEPTION 'Only active disbursed loans can record payments'; END IF;
 IF NOT EXISTS (SELECT 1 FROM jsonb_array_elements(coalesce(a.repayment_schedule,'[]'::jsonb)) r WHERE (r->>'installment')::integer=_installment) THEN RAISE EXCEPTION 'Repayment instalment not found'; END IF;
 IF EXISTS (SELECT 1 FROM jsonb_array_elements(a.repayment_schedule) r WHERE (r->>'installment')::integer=_installment AND (r->>'status'='paid' OR r->>'paidAt' IS NOT NULL)) THEN RAISE EXCEPTION 'This repayment is already paid'; END IF;
 SELECT jsonb_agg(CASE WHEN (r->>'installment')::integer=_installment THEN r || jsonb_build_object('status','paid','paidAt',paid_time,'recordedBy',auth.uid()) ELSE r END ORDER BY (r->>'installment')::integer) INTO schedule FROM jsonb_array_elements(a.repayment_schedule) r;
 SELECT bool_and(r->>'status'='paid' OR r->>'paidAt' IS NOT NULL) INTO all_paid FROM jsonb_array_elements(schedule) r;
 UPDATE public.loan_applications SET repayment_schedule=schedule,status=CASE WHEN coalesce(all_paid,false) THEN 'paid_off' ELSE status END,updated_at=paid_time WHERE id=a.id;
END;
$$;
REVOKE ALL ON FUNCTION public.record_lender_loan_repayment(uuid,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.record_lender_loan_repayment(uuid,integer) TO authenticated;`,__vite_glob_1_8=`CREATE OR REPLACE FUNCTION public.record_lender_loan_repayment(_id uuid, _installment integer)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE a public.loan_applications%ROWTYPE; schedule jsonb; paid_time timestamptz := now(); all_paid boolean;
BEGIN
 SELECT la.* INTO a FROM public.loan_applications la JOIN public.loan_services ls ON ls.id=la.loan_service_id JOIN public.service_providers sp ON sp.id=ls.loan_provider_id WHERE la.id=_id AND sp.user_id=auth.uid() AND sp.provider_type='loan' FOR UPDATE OF la;
 IF a.id IS NULL THEN RAISE EXCEPTION 'Loan not found for this lender'; END IF;
 IF a.status <> 'disbursed' THEN RAISE EXCEPTION 'Only active disbursed loans can record payments'; END IF;
 IF NOT EXISTS (SELECT 1 FROM jsonb_array_elements(coalesce(a.repayment_schedule,'[]'::jsonb)) r WHERE (r->>'installment')::integer=_installment) THEN RAISE EXCEPTION 'Repayment instalment not found'; END IF;
 IF EXISTS (SELECT 1 FROM jsonb_array_elements(a.repayment_schedule) r WHERE (r->>'installment')::integer=_installment AND (r->>'status'='paid' OR r->>'paidAt' IS NOT NULL)) THEN RAISE EXCEPTION 'This repayment is already paid'; END IF;
 SELECT jsonb_agg(CASE WHEN (r->>'installment')::integer=_installment THEN r || jsonb_build_object('status','paid','paidAt',paid_time,'recordedBy',auth.uid()) ELSE r END ORDER BY (r->>'installment')::integer) INTO schedule FROM jsonb_array_elements(a.repayment_schedule) r;
 SELECT bool_and(coalesce(r->>'status'='paid',false) OR r->>'paidAt' IS NOT NULL) INTO all_paid FROM jsonb_array_elements(schedule) r;
 UPDATE public.loan_applications SET repayment_schedule=schedule,status=CASE WHEN coalesce(all_paid,false) THEN 'paid_off' ELSE status END,updated_at=paid_time WHERE id=a.id;
END;
$$;
REVOKE ALL ON FUNCTION public.record_lender_loan_repayment(uuid,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.record_lender_loan_repayment(uuid,integer) TO authenticated;`,__vite_glob_1_9=`CREATE OR REPLACE FUNCTION public.list_employer_scores()
RETURNS TABLE(employer_id uuid, total integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
WITH payroll AS (
  SELECT pa.employer_id,
         count(*)::int AS cnt,
         count(*) FILTER (WHERE pt.confirmed_by_worker)::int AS confirmed
  FROM public.payroll_transactions pt
  JOIN public.payroll_accounts pa ON pa.id = pt.payroll_account_id
  GROUP BY pa.employer_id
),
apps AS (
  SELECT j.employer_id,
         count(*)::int AS cnt,
         count(*) FILTER (WHERE a.status <> 'submitted' OR a.updated_at IS DISTINCT FROM a.applied_at)::int AS responded,
         count(*) FILTER (WHERE (a.status <> 'submitted' OR a.updated_at IS DISTINCT FROM a.applied_at) AND a.updated_at - a.applied_at <= interval '48 hours')::int AS fast
  FROM public.applications a
  JOIN public.jobs j ON j.id = a.job_id
  GROUP BY j.employer_id
),
reviews AS (
  SELECT employer_id, count(*)::int AS cnt, avg(rating)::numeric AS avg_rating
  FROM public.employer_reviews
  GROUP BY employer_id
)
SELECT p.id,
  LEAST(250, (CASE WHEN p.is_id_verified THEN 125 ELSE 0 END) + (CASE WHEN p.is_business_verified THEN 125 ELSE 0 END))
  + LEAST(300, COALESCE(round(pr.confirmed::numeric / pr.cnt * 200), 0) + COALESCE(LEAST(100, pr.cnt * 10), 0))
  + LEAST(200, COALESCE(round(a.responded::numeric / a.cnt * 120), 0) + COALESCE(round(a.fast::numeric / a.cnt * 80), 0))
  + LEAST(250, COALESCE(round(r.avg_rating / 5 * 150), 0) + COALESCE(LEAST(100, r.cnt * 20), 0))::integer
FROM public.employer_public_profiles p
LEFT JOIN payroll pr ON pr.employer_id = p.id
LEFT JOIN apps a ON a.employer_id = p.id
LEFT JOIN reviews r ON r.employer_id = p.id
WHERE auth.uid() IS NOT NULL;
$$;
REVOKE ALL ON FUNCTION public.list_employer_scores() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.list_employer_scores() TO authenticated, service_role;`,__vite_glob_1_10=`CREATE TABLE public.partner_statements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL REFERENCES public.service_providers(id) ON DELETE CASCADE,
  period_month date NOT NULL,
  provider_type text NOT NULL,
  currency text NOT NULL DEFAULT 'SGD',
  activity jsonb NOT NULL DEFAULT '[]'::jsonb,
  gross_amount numeric NOT NULL DEFAULT 0,
  partner_earnings numeric NOT NULL DEFAULT 0,
  naya_fee numeric NOT NULL DEFAULT 0,
  naya_fee_rate numeric NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'issued',
  issued_by uuid,
  issued_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider_id, period_month)
);

GRANT SELECT ON public.partner_statements TO authenticated;
GRANT ALL ON public.partner_statements TO service_role;

ALTER TABLE public.partner_statements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Partners and admin read statements"
ON public.partner_statements FOR SELECT TO authenticated
USING (public.is_service_provider_owner(provider_id, auth.uid()) OR public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.compute_partner_statement(_provider_id uuid, _month date)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_sp public.service_providers%ROWTYPE;
  v_start timestamptz;
  v_end timestamptz;
  v_gross numeric := 0;
  v_earn numeric := 0;
  v_fee numeric := 0;
  v_rate numeric := 0;
  v_currency text := 'SGD';
  v_activity jsonb := '[]'::jsonb;
  v_onboarding numeric := 0;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Forbidden';
  END IF;
  SELECT * INTO v_sp FROM public.service_providers WHERE id = _provider_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Unknown partner'; END IF;
  v_start := (_month::timestamp AT TIME ZONE 'Asia/Jakarta');
  v_end := ((_month + interval '1 month')::timestamp AT TIME ZONE 'Asia/Jakarta');

  IF v_sp.provider_type = 'loan' THEN
    v_currency := 'IDR';
    SELECT coalesce(jsonb_agg(jsonb_build_object(
             'label', 'Successful disbursement',
             'detail', 'Loan application ' || left(la.id::text, 8),
             'date', la.disbursed_at,
             'amount', la.amount) ORDER BY la.disbursed_at), '[]'::jsonb),
           coalesce(sum(la.amount), 0)
      INTO v_activity, v_gross
      FROM public.loan_applications la
      JOIN public.loan_services ls ON ls.id = la.loan_service_id
     WHERE ls.loan_provider_id = _provider_id
       AND la.status IN ('disbursed', 'paid_off')
       AND la.disbursed_at >= v_start AND la.disbursed_at < v_end;
    v_earn := v_gross;
    v_rate := 5;
    v_fee := round(v_gross * 0.05, 2);
  ELSIF v_sp.provider_type = 'remittance' THEN
    SELECT coalesce(jsonb_agg(jsonb_build_object(
             'label', 'Successful remittance',
             'detail', coalesce(rc.recipient_name, 'Recipient') || ' · ' || coalesce(rc.recipient_bank, ''),
             'date', coalesce(rc.decided_at, rc.created_at),
             'amount', rc.amount) ORDER BY coalesce(rc.decided_at, rc.created_at)), '[]'::jsonb),
           coalesce(sum(rc.amount), 0)
      INTO v_activity, v_gross
      FROM public.remittance_cases rc
     WHERE rc.remittance_provider_id = _provider_id
       AND rc.status IN ('completed', 'successful', 'success')
       AND coalesce(rc.decided_at, rc.created_at) >= v_start
       AND coalesce(rc.decided_at, rc.created_at) < v_end;
    v_earn := v_gross;
    v_rate := 5;
    v_fee := round(v_gross * 0.05, 2);
  ELSIF v_sp.provider_type IN ('insurance', 'manpower') THEN
    SELECT coalesce(sum(amount), 0) INTO v_onboarding
      FROM public.escrow_payments
     WHERE status = 'paid' AND paid_at >= v_start AND paid_at < v_end;
    v_gross := v_onboarding;
    v_activity := jsonb_build_array(jsonb_build_object(
      'label', 'Onboarding fees collected',
      'detail', 'Escrow deposit plus remaining onboarding fees collected from employers',
      'date', v_start,
      'amount', v_onboarding));
    IF v_sp.provider_type = 'insurance' THEN
      v_earn := round(v_onboarding * 0.20, 2);
      v_rate := 2;
      v_fee := round(v_earn * 0.02, 2);
    ELSE
      v_earn := round(v_onboarding * 0.40, 2);
      v_rate := 40;
      v_fee := round(v_earn * 0.40, 2);
    END IF;
  ELSE
    RAISE EXCEPTION 'No statement rule for partner type %', v_sp.provider_type;
  END IF;

  RETURN jsonb_build_object(
    'providerId', _provider_id,
    'providerName', v_sp.provider_name,
    'providerType', v_sp.provider_type,
    'periodMonth', _month,
    'currency', v_currency,
    'activity', v_activity,
    'grossAmount', v_gross,
    'partnerEarnings', v_earn,
    'nayaFee', v_fee,
    'nayaFeeRate', v_rate);
END $$;

CREATE OR REPLACE FUNCTION public.issue_partner_statement(_provider_id uuid, _month date)
RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v jsonb;
  v_id uuid;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Forbidden';
  END IF;
  v := public.compute_partner_statement(_provider_id, _month);
  INSERT INTO public.partner_statements (
    provider_id, period_month, provider_type, currency, activity,
    gross_amount, partner_earnings, naya_fee, naya_fee_rate, issued_by)
  VALUES (
    _provider_id, _month, v->>'providerType', v->>'currency', v->'activity',
    (v->>'grossAmount')::numeric, (v->>'partnerEarnings')::numeric,
    (v->>'nayaFee')::numeric, (v->>'nayaFeeRate')::numeric, auth.uid())
  ON CONFLICT (provider_id, period_month) DO UPDATE SET
    provider_type = EXCLUDED.provider_type,
    currency = EXCLUDED.currency,
    activity = EXCLUDED.activity,
    gross_amount = EXCLUDED.gross_amount,
    partner_earnings = EXCLUDED.partner_earnings,
    naya_fee = EXCLUDED.naya_fee,
    naya_fee_rate = EXCLUDED.naya_fee_rate,
    issued_by = EXCLUDED.issued_by,
    issued_at = now(),
    updated_at = now()
  RETURNING id INTO v_id;
  RETURN v_id;
END $$;

REVOKE ALL ON FUNCTION public.compute_partner_statement(uuid, date) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.compute_partner_statement(uuid, date) TO authenticated;
REVOKE ALL ON FUNCTION public.issue_partner_statement(uuid, date) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.issue_partner_statement(uuid, date) TO authenticated;`,__vite_glob_1_11=`CREATE TABLE public.identity_verification_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES public.profiles(id),
 account_type text NOT NULL CHECK (account_type IN ('worker','employer')),
 full_name text NOT NULL,
 document_type text NOT NULL DEFAULT 'KTP and selfie',
 status text NOT NULL DEFAULT 'approved' CHECK (status IN ('pending','approved')),
 approval_source text NOT NULL DEFAULT 'demo_auto' CHECK (approval_source IN ('demo_auto','admin','pending')),
 evidence_mode text NOT NULL DEFAULT 'simulated' CHECK (evidence_mode IN ('simulated')),
 submitted_at timestamptz NOT NULL DEFAULT now(),
 approved_at timestamptz,
 confirmed_at timestamptz,
 confirmed_by uuid REFERENCES public.profiles(id),
 UNIQUE(user_id, account_type)
);
GRANT SELECT ON public.identity_verification_requests TO authenticated;
GRANT ALL ON public.identity_verification_requests TO service_role;
ALTER TABLE public.identity_verification_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner or admin reads identity requests" ON public.identity_verification_requests FOR SELECT TO authenticated USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE FUNCTION public.submit_demo_identity_verification(_account_type text, _full_name text, _details jsonb DEFAULT '{}'::jsonb) RETURNS public.identity_verification_requests LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE existing public.identity_verification_requests; saved public.identity_verification_requests;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in to submit identity verification'; END IF;
 IF _account_type NOT IN ('worker','employer') OR nullif(btrim(_full_name),'') IS NULL THEN RAISE EXCEPTION 'Valid identity details required'; END IF;
 IF (_account_type = 'worker' AND NOT EXISTS (SELECT 1 FROM public.workers WHERE user_id = auth.uid())) OR (_account_type = 'employer' AND NOT EXISTS (SELECT 1 FROM public.employers WHERE owner_user_id = auth.uid())) THEN RAISE EXCEPTION 'Account does not belong to this user'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(auth.uid()::text || ':identity:' || _account_type, 0));
 SELECT * INTO existing FROM public.identity_verification_requests WHERE user_id = auth.uid() AND account_type = _account_type;
 IF existing.id IS NOT NULL THEN RETURN existing; END IF;
 UPDATE public.profiles SET full_name = btrim(_full_name) WHERE id = auth.uid();
 IF _account_type = 'worker' THEN
 UPDATE public.workers SET full_name = btrim(_full_name), is_id_verified = true,
 date_of_birth = coalesce(nullif(_details->>'date_of_birth','')::date, date_of_birth),
 gender = coalesce(_details->>'gender', gender), nationality = coalesce(_details->>'nationality', nationality),
 district = coalesce(_details->>'district', district), address = coalesce(_details->>'address', address), city = coalesce(_details->>'city', city)
 WHERE user_id = auth.uid();
 ELSE
 UPDATE public.employers SET full_name = btrim(_full_name), is_id_verified = true WHERE owner_user_id = auth.uid();
 END IF;
 INSERT INTO public.identity_verification_requests(user_id, account_type, full_name, document_type, approved_at)
 VALUES(auth.uid(), _account_type, btrim(_full_name), CASE WHEN _account_type = 'worker' THEN 'KTP and selfie' ELSE 'Identity document and selfie' END, now()) RETURNING * INTO saved;
 RETURN saved;
END; $$;
REVOKE ALL ON FUNCTION public.submit_demo_identity_verification(text,text,jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_demo_identity_verification(text,text,jsonb) TO authenticated;
CREATE FUNCTION public.confirm_identity_verification(_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE request public.identity_verification_requests;
BEGIN
 IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Naya admin access required'; END IF;
 SELECT * INTO request FROM public.identity_verification_requests WHERE id = _id FOR UPDATE;
 IF request.id IS NULL THEN RAISE EXCEPTION 'Verification request not found'; END IF;
 IF request.confirmed_at IS NOT NULL THEN RAISE EXCEPTION 'Already confirmed by admin'; END IF;
 UPDATE public.identity_verification_requests SET status = 'approved', approval_source = 'admin', approved_at = coalesce(approved_at, now()), confirmed_at = now(), confirmed_by = auth.uid() WHERE id = _id;
 IF request.account_type = 'worker' THEN UPDATE public.workers SET is_id_verified = true WHERE user_id = request.user_id;
 ELSE UPDATE public.employers SET is_id_verified = true WHERE owner_user_id = request.user_id; END IF;
END; $$;
REVOKE ALL ON FUNCTION public.confirm_identity_verification(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.confirm_identity_verification(uuid) TO authenticated;
COMMENT ON TABLE public.identity_verification_requests IS 'Demo identity submissions: simulated evidence, automatically approved; actual admin confirmations are audited separately. Not production identity proof.';`,__vite_glob_1_12=`REVOKE INSERT, UPDATE, DELETE ON public.identity_verification_requests FROM authenticated, anon;
REVOKE SELECT ON public.identity_verification_requests FROM anon;`;var p$1=Object.create,i=Object.defineProperty,c=Object.getOwnPropertyDescriptor,f=Object.getOwnPropertyNames,l$1=Object.getPrototypeOf,s$1=Object.prototype.hasOwnProperty,a=e=>{throw TypeError(e)},_$1=(e,r,M)=>r in e?i(e,r,{enumerable:!0,configurable:!0,writable:!0,value:M}):e[r]=M,d=(e,r)=>()=>(e&&(r=e(e=0)),r),D$1=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports),F$1=(e,r)=>{for(var M in r)i(e,M,{get:r[M],enumerable:!0})},g$3=(e,r,M,Hn)=>{if(r&&typeof r=="object"||typeof r=="function")for(let $n of f(r))!s$1.call(e,$n)&&$n!==M&&i(e,$n,{get:()=>r[$n],enumerable:!(Hn=c(r,$n))||Hn.enumerable});return e},L$3=(e,r,M)=>(M=e!=null?p$1(l$1(e)):{},g$3(i(M,"default",{value:e,enumerable:!0}),e)),P$1=(e,r,M)=>_$1(e,typeof r!="symbol"?r+"":r,M),n=(e,r,M)=>r.has(e)||a("Cannot "+M),h$1=(e,r,M)=>(n(e,r,"read from private field"),M?M.call(e):r.get(e)),R$2=(e,r,M)=>r.has(e)?a("Cannot add the same private member more than once"):r instanceof WeakSet?r.add(e):r.set(e,M),x$3=(e,r,M,Hn)=>(n(e,r,"write to private field"),r.set(e,M),M),T$2=(e,r,M)=>(n(e,r,"access private method"),M),U$1=(e,r,M,Hn)=>({set _($n){x$3(e,r,$n)},get _(){return h$1(e,r,Hn)}}),u=d(()=>{}),hn={};F$1(hn,{ABSTIME:()=>Et,ACLITEM:()=>Vt,BIT:()=>jt,BOOL:()=>be,BPCHAR:()=>_e$1,BYTEA:()=>ge$1,CHAR:()=>gt,CID:()=>St,CIDR:()=>Tt,CIRCLE:()=>Ut,DATE:()=>He$1,FLOAT4:()=>Qe,FLOAT8:()=>We$1,GTSVECTOR:()=>rn,INET:()=>kt,INT2:()=>ve,INT4:()=>Ge$1,INT8:()=>we$1,INTERVAL:()=>vt,JSON:()=>Ae,JSONB:()=>Ye$1,MACADDR:()=>Ot,MACADDR8:()=>Nt,MONEY:()=>Lt,NUMERIC:()=>Wt,OID:()=>je$1,PATH:()=>Mt,PG_DEPENDENCIES:()=>en,PG_LSN:()=>Xt,PG_NDISTINCT:()=>Zt,PG_NODE_TREE:()=>Bt,POLYGON:()=>Rt,REFCURSOR:()=>_t$1,REGCLASS:()=>Yt,REGCONFIG:()=>sn,REGDICTIONARY:()=>an,REGNAMESPACE:()=>on,REGOPER:()=>Ht,REGOPERATOR:()=>qt,REGPROC:()=>wt,REGPROCEDURE:()=>zt,REGROLE:()=>un,REGTYPE:()=>$t,RELTIME:()=>Ct,SMGR:()=>It,TEXT:()=>V,TID:()=>At,TIME:()=>Ft,TIMESTAMP:()=>qe,TIMESTAMPTZ:()=>xe$1,TIMETZ:()=>Gt,TINTERVAL:()=>Pt,TSQUERY:()=>nn,TSVECTOR:()=>tn,TXID_SNAPSHOT:()=>Jt,UUID:()=>Kt,VARBIT:()=>Qt,VARCHAR:()=>ze,XID:()=>xt,XML:()=>Dt,arrayParser:()=>yn,arraySerializer:()=>Ke$1,parseType:()=>ue$1,parsers:()=>ln,serializers:()=>cn,types:()=>$e});u();var ht=globalThis.JSON.parse,bt=globalThis.JSON.stringify,be=16,ge$1=17,gt=18,we$1=20,ve=21,Ge$1=23,wt=24,V=25,je$1=26,At=27,xt=28,St=29,Ae=114,Dt=142,Bt=194,It=210,Mt=602,Rt=604,Tt=650,Qe=700,We$1=701,Et=702,Ct=703,Pt=704,Ut=718,Nt=774,Lt=790,Ot=829,kt=869,Vt=1033,_e$1=1042,ze=1043,He$1=1082,Ft=1083,qe=1114,xe$1=1184,vt=1186,Gt=1266,jt=1560,Qt=1562,Wt=1700,_t$1=1790,zt=2202,Ht=2203,qt=2204,Yt=2205,$t=2206,Kt=2950,Jt=2970,Xt=3220,Zt=3361,en=3402,tn=3614,nn=3615,rn=3642,sn=3734,an=3769,Ye$1=3802,on=4089,un=4096,$e={string:{to:V,from:[V,ze,_e$1],serialize:e=>{if(typeof e=="string")return e;if(typeof e=="number")return e.toString();throw new Error("Invalid input for string type")},parse:e=>e},number:{to:0,from:[ve,Ge$1,je$1,Qe,We$1],serialize:e=>e.toString(),parse:e=>+e},bigint:{to:we$1,from:[we$1],serialize:e=>e.toString(),parse:e=>{let r=BigInt(e);return r<Number.MIN_SAFE_INTEGER||r>Number.MAX_SAFE_INTEGER?r:Number(r)}},json:{to:Ae,from:[Ae,Ye$1],serialize:e=>typeof e=="string"?e:bt(e),parse:e=>ht(e)},boolean:{to:be,from:[be],serialize:e=>{if(typeof e!="boolean")throw new Error("Invalid input for boolean type");return e?"t":"f"},parse:e=>e==="t"},date:{to:xe$1,from:[He$1,qe,xe$1],serialize:e=>{if(typeof e=="string")return e;if(typeof e=="number")return new Date(e).toISOString();if(e instanceof Date)return e.toISOString();throw new Error("Invalid input for date type")},parse:e=>new Date(e)},bytea:{to:ge$1,from:[ge$1],serialize:e=>{if(!(e instanceof Uint8Array))throw new Error("Invalid input for bytea type");return"\\x"+Array.from(e).map(r=>r.toString(16).padStart(2,"0")).join("")},parse:e=>{let r=e.slice(2);return Uint8Array.from({length:r.length/2},(M,Hn)=>parseInt(r.substring(Hn*2,(Hn+1)*2),16))}}},Se$1=pn($e),ln=Se$1.parsers,cn=Se$1.serializers;function ue$1(e,r,M){if(e===null)return null;let Hn=M?.[r]??Se$1.parsers[r];return Hn?Hn(e,r):e}function pn(e){return Object.keys(e).reduce(({parsers:r,serializers:M},Hn)=>{let{to:$n,from:qn,serialize:Xn,parse:Yn}=e[Hn];return M[$n]=Xn,M[Hn]=Xn,r[Hn]=Yn,Array.isArray(qn)?qn.forEach(Kn=>{r[Kn]=Yn,M[Kn]=Xn}):(r[qn]=Yn,M[qn]=Xn),{parsers:r,serializers:M}},{parsers:{},serializers:{}})}var dn=/\\/g,fn=/"/g;function mn(e){return e.replace(dn,"\\\\").replace(fn,'\\"')}function Ke$1(e,r,M){if(Array.isArray(e)===!1)return e;if(!e.length)return"{}";let Hn=e[0],$n=M===1020?";":",";return Array.isArray(Hn)?`{${e.map(qn=>Ke$1(qn,r,M)).join($n)}}`:`{${e.map(qn=>(qn===void 0&&(qn=null),qn===null?"null":'"'+mn(r?r(qn):qn.toString())+'"')).join($n)}}`}var he={i:0,char:null,str:"",quoted:!1,last:0,p:null};function yn(e,r,M){return he.i=he.last=0,Je(he,e,r,M)[0]}function Je(e,r,M,Hn){let $n=[],qn=Hn===1020?";":",";for(;e.i<r.length;e.i++){if(e.char=r[e.i],e.quoted)e.char==="\\"?e.str+=r[++e.i]:e.char==='"'?($n.push(M?M(e.str):e.str),e.str="",e.quoted=r[e.i+1]==='"',e.last=e.i+2):e.str+=e.char;else if(e.char==='"')e.quoted=!0;else if(e.char==="{")e.last=++e.i,$n.push(Je(e,r,M,Hn));else if(e.char==="}"){e.quoted=!1,e.last<e.i&&$n.push(M?M(r.slice(e.last,e.i)):r.slice(e.last,e.i)),e.last=e.i+1;break}else e.char===qn&&e.p!=="}"&&e.p!=='"'&&($n.push(M?M(r.slice(e.last,e.i)):r.slice(e.last,e.i)),e.last=e.i+1);e.p=e.char}return e.last<e.i&&$n.push(M?M(r.slice(e.last,e.i+1)):r.slice(e.last,e.i+1)),$n}var wn={};F$1(wn,{parseDescribeStatementResults:()=>De,parseResults:()=>bn});u();function bn(e,r,M,Hn){let $n=[],qn={rows:[],fields:[]},Xn=0,Yn={...r,...M?.parsers};return e.forEach(Kn=>{switch(Kn.name){case"rowDescription":{let Jn=Kn;qn.fields=Jn.fields.map(Zn=>({name:Zn.name,dataTypeID:Zn.dataTypeID}));break}case"dataRow":{if(!qn)break;let Jn=Kn;M?.rowMode==="array"?qn.rows.push(Jn.fields.map((Zn,tr)=>ue$1(Zn,qn.fields[tr].dataTypeID,Yn))):qn.rows.push(Object.fromEntries(Jn.fields.map((Zn,tr)=>[qn.fields[tr].name,ue$1(Zn,qn.fields[tr].dataTypeID,Yn)])));break}case"commandComplete":{Xn+=gn(Kn),$n.push({...qn,affectedRows:Xn,...Hn?{blob:Hn}:{}}),qn={rows:[],fields:[]};break}}}),$n.length===0&&$n.push({affectedRows:0,rows:[],fields:[]}),$n}function gn(e){let r=e.text.split(" ");switch(r[0]){case"INSERT":return parseInt(r[2],10);case"UPDATE":case"DELETE":case"COPY":case"MERGE":return parseInt(r[1],10);default:return 0}}function De(e){let r=e.find(M=>M.name==="parameterDescription");return r?r.dataTypeIDs:[]}var Ue$1={};F$1(Ue$1,{AuthenticationCleartextPassword:()=>v,AuthenticationMD5Password:()=>G$1,AuthenticationOk:()=>F,AuthenticationSASL:()=>j,AuthenticationSASLContinue:()=>Q$1,AuthenticationSASLFinal:()=>W,BackendKeyDataMessage:()=>K$1,CommandCompleteMessage:()=>Z$1,CopyDataMessage:()=>_,CopyResponse:()=>z,DataRowMessage:()=>ee,DatabaseError:()=>C$2,Field:()=>H$1,NoticeMessage:()=>te$1,NotificationResponseMessage:()=>J$1,ParameterDescriptionMessage:()=>Y$1,ParameterStatusMessage:()=>$$1,ReadyForQueryMessage:()=>X,RowDescriptionMessage:()=>q,bindComplete:()=>Ie,closeComplete:()=>Me$1,copyDone:()=>Pe,emptyQuery:()=>Ce,noData:()=>Re,parseComplete:()=>Be$1,portalSuspended:()=>Te,replicationStart:()=>Ee});u();var Be$1={name:"parseComplete",length:5},Ie={name:"bindComplete",length:5},Me$1={name:"closeComplete",length:5},Re={name:"noData",length:5},Te={name:"portalSuspended",length:5},Ee={name:"replicationStart",length:4},Ce={name:"emptyQuery",length:4},Pe={name:"copyDone",length:4},F=class{constructor(e){this.length=e,this.name="authenticationOk"}},v=class{constructor(e){this.length=e,this.name="authenticationCleartextPassword"}},G$1=class{constructor(r,M){this.length=r,this.salt=M,this.name="authenticationMD5Password"}},j=class{constructor(e,r){this.length=e,this.mechanisms=r,this.name="authenticationSASL"}},Q$1=class{constructor(r,M){this.length=r,this.data=M,this.name="authenticationSASLContinue"}},W=class{constructor(e,r){this.length=e,this.data=r,this.name="authenticationSASLFinal"}},C$2=class extends Error{constructor(r,M,Hn){super(r),this.length=M,this.name=Hn}},_=class{constructor(e,r){this.length=e,this.chunk=r,this.name="copyData"}},z=class{constructor(e,r,M,Hn){this.length=e,this.name=r,this.binary=M,this.columnTypes=new Array(Hn)}},H$1=class{constructor(r,M,Hn,$n,qn,Xn,Yn){this.name=r,this.tableID=M,this.columnID=Hn,this.dataTypeID=$n,this.dataTypeSize=qn,this.dataTypeModifier=Xn,this.format=Yn}},q=class{constructor(e,r){this.length=e,this.fieldCount=r,this.name="rowDescription",this.fields=new Array(this.fieldCount)}},Y$1=class{constructor(r,M){this.length=r,this.parameterCount=M,this.name="parameterDescription",this.dataTypeIDs=new Array(this.parameterCount)}},$$1=class{constructor(r,M,Hn){this.length=r,this.parameterName=M,this.parameterValue=Hn,this.name="parameterStatus"}},K$1=class{constructor(r,M,Hn){this.length=r,this.processID=M,this.secretKey=Hn,this.name="backendKeyData"}},J$1=class{constructor(r,M,Hn,$n){this.length=r,this.processId=M,this.channel=Hn,this.payload=$n,this.name="notification"}},X=class{constructor(e,r){this.length=e,this.status=r,this.name="readyForQuery"}},Z$1=class{constructor(r,M){this.length=r,this.text=M,this.name="commandComplete"}},ee=class{constructor(e,r){this.length=e,this.fields=r,this.name="dataRow",this.fieldCount=r.length}},te$1=class{constructor(r,M){this.length=r,this.message=M,this.name="notice"}},zn={};F$1(zn,{Parser:()=>ye$1,messages:()=>Ue$1,serialize:()=>k$1});u();u();u();u();function P(e){let r=e.length;for(let M=e.length-1;M>=0;M--){let Hn=e.charCodeAt(M);Hn>127&&Hn<=2047?r++:Hn>2047&&Hn<=65535&&(r+=2),Hn>=56320&&Hn<=57343&&M--}return r}var b,g$2,N$1,ce$2,L$2,x$2,le$1,U,Xe$1,T$1=class{constructor(r=256){this.size=r,R$2(this,x$2),R$2(this,b),R$2(this,g$2,5),R$2(this,N$1,!1),R$2(this,ce$2,new TextEncoder),R$2(this,L$2,0),x$3(this,b,T$2(this,x$2,le$1).call(this,r))}addInt32(r){return T$2(this,x$2,U).call(this,4),h$1(this,b).setInt32(h$1(this,g$2),r,h$1(this,N$1)),x$3(this,g$2,h$1(this,g$2)+4),this}addInt16(r){return T$2(this,x$2,U).call(this,2),h$1(this,b).setInt16(h$1(this,g$2),r,h$1(this,N$1)),x$3(this,g$2,h$1(this,g$2)+2),this}addCString(r){return r&&this.addString(r),T$2(this,x$2,U).call(this,1),h$1(this,b).setUint8(h$1(this,g$2),0),U$1(this,g$2)._++,this}addString(r=""){let M=P(r);return T$2(this,x$2,U).call(this,M),h$1(this,ce$2).encodeInto(r,new Uint8Array(h$1(this,b).buffer,h$1(this,g$2))),x$3(this,g$2,h$1(this,g$2)+M),this}add(r){return T$2(this,x$2,U).call(this,r.byteLength),new Uint8Array(h$1(this,b).buffer).set(new Uint8Array(r),h$1(this,g$2)),x$3(this,g$2,h$1(this,g$2)+r.byteLength),this}flush(r){let M=T$2(this,x$2,Xe$1).call(this,r);return x$3(this,g$2,5),x$3(this,b,T$2(this,x$2,le$1).call(this,this.size)),new Uint8Array(M)}};b=new WeakMap,g$2=new WeakMap,N$1=new WeakMap,ce$2=new WeakMap,L$2=new WeakMap,x$2=new WeakSet,le$1=function(e){return new DataView(new ArrayBuffer(e))},U=function(e){if(h$1(this,b).byteLength-h$1(this,g$2)<e){let r=h$1(this,b).buffer,M=r.byteLength+(r.byteLength>>1)+e;x$3(this,b,T$2(this,x$2,le$1).call(this,M)),new Uint8Array(h$1(this,b).buffer).set(new Uint8Array(r))}},Xe$1=function(e){if(e){h$1(this,b).setUint8(h$1(this,L$2),e);let r=h$1(this,g$2)-(h$1(this,L$2)+1);h$1(this,b).setInt32(h$1(this,L$2)+1,r,h$1(this,N$1))}return h$1(this,b).buffer.slice(e?0:5,h$1(this,g$2))};var m=new T$1,An=e=>{m.addInt16(3).addInt16(0);for(let Hn of Object.keys(e))m.addCString(Hn).addCString(e[Hn]);m.addCString("client_encoding").addCString("UTF8");let r=m.addCString("").flush(),M=r.byteLength+4;return new T$1().addInt32(M).add(r).flush()},xn=()=>{let e=new DataView(new ArrayBuffer(8));return e.setInt32(0,8,!1),e.setInt32(4,80877103,!1),new Uint8Array(e.buffer)},Sn=e=>m.addCString(e).flush(112),Dn=(e,r)=>(m.addCString(e).addInt32(P(r)).addString(r),m.flush(112)),Bn=e=>m.addString(e).flush(112),In=e=>m.addCString(e).flush(81),Mn=[],Rn=e=>{let r=e.name??"";r.length>63&&(console.error("Warning! Postgres only supports 63 characters for query names."),console.error("You supplied %s (%s)",r,r.length),console.error("This can cause conflicts and silent errors executing queries"));let M=m.addCString(r).addCString(e.text).addInt16(e.types?.length??0);return e.types?.forEach(Hn=>M.addInt32(Hn)),m.flush(80)},O$1=new T$1,Tn=(e,r)=>{for(let M=0;M<e.length;M++){let Hn=r?r(e[M],M):e[M];if(Hn===null)m.addInt16(0),O$1.addInt32(-1);else if(Hn instanceof ArrayBuffer||ArrayBuffer.isView(Hn)){let $n=ArrayBuffer.isView(Hn)?Hn.buffer.slice(Hn.byteOffset,Hn.byteOffset+Hn.byteLength):Hn;m.addInt16(1),O$1.addInt32($n.byteLength),O$1.add($n)}else m.addInt16(0),O$1.addInt32(P(Hn)),O$1.addString(Hn)}},En=(e={})=>{let r=e.portal??"",M=e.statement??"",Hn=e.binary??!1,$n=e.values??Mn,qn=$n.length;return m.addCString(r).addCString(M),m.addInt16(qn),Tn($n,e.valueMapper),m.addInt16(qn),m.add(O$1.flush()),m.addInt16(Hn?1:0),m.flush(66)},Cn=new Uint8Array([69,0,0,0,9,0,0,0,0,0]),Pn=e=>{if(!e||!e.portal&&!e.rows)return Cn;let r=e.portal??"",M=e.rows??0,Hn=P(r),$n=4+Hn+1+4,qn=new DataView(new ArrayBuffer(1+$n));return qn.setUint8(0,69),qn.setInt32(1,$n,!1),new TextEncoder().encodeInto(r,new Uint8Array(qn.buffer,5)),qn.setUint8(Hn+5,0),qn.setUint32(qn.byteLength-4,M,!1),new Uint8Array(qn.buffer)},Un=(e,r)=>{let M=new DataView(new ArrayBuffer(16));return M.setInt32(0,16,!1),M.setInt16(4,1234,!1),M.setInt16(6,5678,!1),M.setInt32(8,e,!1),M.setInt32(12,r,!1),new Uint8Array(M.buffer)},Ne=(e,r)=>{let M=new T$1;return M.addCString(r),M.flush(e)},Nn=m.addCString("P").flush(68),Ln=m.addCString("S").flush(68),On=e=>e.name?Ne(68,`${e.type}${e.name??""}`):e.type==="P"?Nn:Ln,kn=e=>{let r=`${e.type}${e.name??""}`;return Ne(67,r)},Vn=e=>m.add(e).flush(100),Fn=e=>Ne(102,e),pe$1=e=>new Uint8Array([e,0,0,0,4]),vn=pe$1(72),Gn=pe$1(83),jn=pe$1(88),Qn=pe$1(99),k$1={startup:An,password:Sn,requestSsl:xn,sendSASLInitialResponseMessage:Dn,sendSCRAMClientFinalMessage:Bn,query:In,parse:Rn,bind:En,execute:Pn,describe:On,close:kn,flush:()=>vn,sync:()=>Gn,end:()=>jn,copyData:Vn,copyDone:()=>Qn,copyFail:Fn,cancel:Un};u();u();var Le$1={text:0,binary:1};u();var Wn=new ArrayBuffer(0),R$1,w$1,fe$1,me$1,ne$1,de$1=class{constructor(r=0){R$2(this,R$1,new DataView(Wn)),R$2(this,w$1),R$2(this,fe$1,"utf-8"),R$2(this,me$1,new TextDecoder(h$1(this,fe$1))),R$2(this,ne$1,!1),x$3(this,w$1,r)}setBuffer(r,M){x$3(this,w$1,r),x$3(this,R$1,new DataView(M))}int16(){let r=h$1(this,R$1).getInt16(h$1(this,w$1),h$1(this,ne$1));return x$3(this,w$1,h$1(this,w$1)+2),r}byte(){let r=h$1(this,R$1).getUint8(h$1(this,w$1));return U$1(this,w$1)._++,r}int32(){let r=h$1(this,R$1).getInt32(h$1(this,w$1),h$1(this,ne$1));return x$3(this,w$1,h$1(this,w$1)+4),r}string(r){return h$1(this,me$1).decode(this.bytes(r))}cstring(){let r=h$1(this,w$1),M=r;for(;h$1(this,R$1).getUint8(M++)!==0;);let Hn=this.string(M-r-1);return x$3(this,w$1,M),Hn}bytes(r){let M=h$1(this,R$1).buffer.slice(h$1(this,w$1),h$1(this,w$1)+r);return x$3(this,w$1,h$1(this,w$1)+r),new Uint8Array(M)}};R$1=new WeakMap,w$1=new WeakMap,fe$1=new WeakMap,me$1=new WeakMap,ne$1=new WeakMap;var Oe=1,_n=4,Ze=Oe+_n,et=new ArrayBuffer(0),A,S,D,o$1,l,tt,nt$1,rt,st$1,it$1,at,ot,ke$1,ut,lt$1,ct,pt,dt$1,ft,mt,yt,Ve$1,ye$1=class{constructor(){R$2(this,l),R$2(this,A,new DataView(et)),R$2(this,S,0),R$2(this,D,0),R$2(this,o$1,new de$1)}parse(r,M){T$2(this,l,tt).call(this,ArrayBuffer.isView(r)?r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength):r);let Hn=h$1(this,D)+h$1(this,S),$n=h$1(this,D);for(;$n+Ze<=Hn;){let qn=h$1(this,A).getUint8($n),Xn=h$1(this,A).getUint32($n+Oe,!1),Yn=Oe+Xn;if(Yn+$n<=Hn&&Xn>0){let Kn=T$2(this,l,nt$1).call(this,$n+Ze,qn,Xn,h$1(this,A).buffer);M(Kn),$n+=Yn}else break}$n===Hn?(x$3(this,A,new DataView(et)),x$3(this,S,0),x$3(this,D,0)):(x$3(this,S,Hn-$n),x$3(this,D,$n))}};A=new WeakMap,S=new WeakMap,D=new WeakMap,o$1=new WeakMap,l=new WeakSet,tt=function(e){if(h$1(this,S)>0){let r=h$1(this,S)+e.byteLength;if(r+h$1(this,D)>h$1(this,A).byteLength){let M;if(r<=h$1(this,A).byteLength&&h$1(this,D)>=h$1(this,S))M=h$1(this,A).buffer;else{let Hn=h$1(this,A).byteLength*2;for(;r>=Hn;)Hn*=2;M=new ArrayBuffer(Hn)}new Uint8Array(M).set(new Uint8Array(h$1(this,A).buffer,h$1(this,D),h$1(this,S))),x$3(this,A,new DataView(M)),x$3(this,D,0)}new Uint8Array(h$1(this,A).buffer).set(new Uint8Array(e),h$1(this,D)+h$1(this,S)),x$3(this,S,r)}else x$3(this,A,new DataView(e)),x$3(this,D,0),x$3(this,S,e.byteLength)},nt$1=function(e,r,M,Hn){switch(r){case 50:return Ie;case 49:return Be$1;case 51:return Me$1;case 110:return Re;case 115:return Te;case 99:return Pe;case 87:return Ee;case 73:return Ce;case 68:return T$2(this,l,dt$1).call(this,e,M,Hn);case 67:return T$2(this,l,st$1).call(this,e,M,Hn);case 90:return T$2(this,l,rt).call(this,e,M,Hn);case 65:return T$2(this,l,ut).call(this,e,M,Hn);case 82:return T$2(this,l,yt).call(this,e,M,Hn);case 83:return T$2(this,l,ft).call(this,e,M,Hn);case 75:return T$2(this,l,mt).call(this,e,M,Hn);case 69:return T$2(this,l,Ve$1).call(this,e,M,Hn,"error");case 78:return T$2(this,l,Ve$1).call(this,e,M,Hn,"notice");case 84:return T$2(this,l,lt$1).call(this,e,M,Hn);case 116:return T$2(this,l,pt).call(this,e,M,Hn);case 71:return T$2(this,l,at).call(this,e,M,Hn);case 72:return T$2(this,l,ot).call(this,e,M,Hn);case 100:return T$2(this,l,it$1).call(this,e,M,Hn);default:return new C$2("received invalid response: "+r.toString(16),M,"error")}},rt=function(e,r,M){h$1(this,o$1).setBuffer(e,M);let Hn=h$1(this,o$1).string(1);return new X(r,Hn)},st$1=function(e,r,M){h$1(this,o$1).setBuffer(e,M);let Hn=h$1(this,o$1).cstring();return new Z$1(r,Hn)},it$1=function(e,r,M){let Hn=M.slice(e,e+(r-4));return new _(r,new Uint8Array(Hn))},at=function(e,r,M){return T$2(this,l,ke$1).call(this,e,r,M,"copyInResponse")},ot=function(e,r,M){return T$2(this,l,ke$1).call(this,e,r,M,"copyOutResponse")},ke$1=function(e,r,M,Hn){h$1(this,o$1).setBuffer(e,M);let $n=h$1(this,o$1).byte()!==0,qn=h$1(this,o$1).int16(),Xn=new z(r,Hn,$n,qn);for(let Yn=0;Yn<qn;Yn++)Xn.columnTypes[Yn]=h$1(this,o$1).int16();return Xn},ut=function(e,r,M){h$1(this,o$1).setBuffer(e,M);let Hn=h$1(this,o$1).int32(),$n=h$1(this,o$1).cstring(),qn=h$1(this,o$1).cstring();return new J$1(r,Hn,$n,qn)},lt$1=function(e,r,M){h$1(this,o$1).setBuffer(e,M);let Hn=h$1(this,o$1).int16(),$n=new q(r,Hn);for(let qn=0;qn<Hn;qn++)$n.fields[qn]=T$2(this,l,ct).call(this);return $n},ct=function(){let e=h$1(this,o$1).cstring(),r=h$1(this,o$1).int32(),M=h$1(this,o$1).int16(),Hn=h$1(this,o$1).int32(),$n=h$1(this,o$1).int16(),qn=h$1(this,o$1).int32(),Xn=h$1(this,o$1).int16()===0?Le$1.text:Le$1.binary;return new H$1(e,r,M,Hn,$n,qn,Xn)},pt=function(e,r,M){h$1(this,o$1).setBuffer(e,M);let Hn=h$1(this,o$1).int16(),$n=new Y$1(r,Hn);for(let qn=0;qn<Hn;qn++)$n.dataTypeIDs[qn]=h$1(this,o$1).int32();return $n},dt$1=function(e,r,M){h$1(this,o$1).setBuffer(e,M);let Hn=h$1(this,o$1).int16(),$n=new Array(Hn);for(let qn=0;qn<Hn;qn++){let Xn=h$1(this,o$1).int32();$n[qn]=Xn===-1?null:h$1(this,o$1).string(Xn)}return new ee(r,$n)},ft=function(e,r,M){h$1(this,o$1).setBuffer(e,M);let Hn=h$1(this,o$1).cstring(),$n=h$1(this,o$1).cstring();return new $$1(r,Hn,$n)},mt=function(e,r,M){h$1(this,o$1).setBuffer(e,M);let Hn=h$1(this,o$1).int32(),$n=h$1(this,o$1).int32();return new K$1(r,Hn,$n)},yt=function(e,r,M){h$1(this,o$1).setBuffer(e,M);let Hn=h$1(this,o$1).int32();switch(Hn){case 0:return new F(r);case 3:return new v(r);case 5:return new G$1(r,h$1(this,o$1).bytes(4));case 10:{let $n=[];for(;;){let qn=h$1(this,o$1).cstring();if(qn.length===0)return new j(r,$n);$n.push(qn)}}case 11:return new Q$1(r,h$1(this,o$1).string(r-8));case 12:return new W(r,h$1(this,o$1).string(r-8));default:throw new Error("Unknown authenticationOk message type "+Hn)}},Ve$1=function(e,r,M,Hn){h$1(this,o$1).setBuffer(e,M);let $n={},qn=h$1(this,o$1).string(1);for(;qn!=="\0";)$n[qn]=h$1(this,o$1).cstring(),qn=h$1(this,o$1).string(1);let Xn=$n.M,Yn=Hn==="notice"?new te$1(r,Xn):new C$2(Xn,r,Hn);return Yn.severity=$n.S,Yn.code=$n.C,Yn.detail=$n.D,Yn.hint=$n.H,Yn.position=$n.P,Yn.internalPosition=$n.p,Yn.internalQuery=$n.q,Yn.where=$n.W,Yn.schema=$n.s,Yn.table=$n.t,Yn.column=$n.c,Yn.dataType=$n.d,Yn.constraint=$n.n,Yn.file=$n.F,Yn.line=$n.L,Yn.routine=$n.R,Yn};u();var Fe$1=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",se$1;async function Rr(){if(Fe$1||se$1)return;let e=new URL(""+new URL("pglite-BdRI_ZYT.wasm",import.meta.url).href,import.meta.url);se$1=fetch(e)}var re$1;async function Tr(e,r){if(r||re$1)return{instance:await WebAssembly.instantiate(r||re$1,e),module:r||re$1};let M=new URL(""+new URL("pglite-BdRI_ZYT.wasm",import.meta.url).href,import.meta.url);if(Fe$1){let Hn=await(await __vitePreload(async()=>{const{readFile:Xn}=await import("./__vite-browser-external-BIHI7g3E.r28.js");return{readFile:Xn}},[],import.meta.url)).readFile(M),{module:$n,instance:qn}=await WebAssembly.instantiate(Hn,e);return re$1=$n,{instance:qn,module:$n}}else{se$1||(se$1=fetch(M));let Hn=await se$1,{module:$n,instance:qn}=await WebAssembly.instantiateStreaming(Hn,e);return re$1=$n,{instance:qn,module:$n}}}async function Er(){let e=new URL(""+new URL("pglite-COscPi1Y.data",import.meta.url).href,import.meta.url);return Fe$1?(await(await __vitePreload(async()=>{const{readFile:r}=await import("./__vite-browser-external-BIHI7g3E.r28.js");return{readFile:r}},[],import.meta.url)).readFile(e)).buffer:(await fetch(e)).arrayBuffer()}function Nr(e){let r;return e.startsWith('"')&&e.endsWith('"')?r=e.substring(1,e.length-1):r=e.toLowerCase(),r}u();var o={part:"part",container:"container"};function s(e,r,...M){let Hn=e.length-1,$n=M.length-1;if($n!==-1){if($n===0){e[Hn]=e[Hn]+M[0]+r;return}e[Hn]=e[Hn]+M[0],e.push(...M.slice(1,$n)),e.push(M[$n]+r)}}function y$1(e,...r){let M=[e[0]];M.raw=[e.raw[0]];let Hn=[];for(let $n=0;$n<r.length;$n++){let qn=r[$n],Xn=$n+1;if(qn?._templateType===o.part){s(M,e[Xn],qn.str),s(M.raw,e.raw[Xn],qn.str);continue}if(qn?._templateType===o.container){s(M,e[Xn],...qn.strings),s(M.raw,e.raw[Xn],...qn.strings.raw),Hn.push(...qn.values);continue}M.push(e[Xn]),M.raw.push(e.raw[Xn]),Hn.push(qn)}return{_templateType:"container",strings:M,values:Hn}}function g$1(e,...r){let{strings:M,values:Hn}=y$1(e,...r);return{query:[M[0],...Hn.flatMap(($n,qn)=>[`$${qn+1}`,M[qn+1]])].join(""),params:Hn}}u();u();function E(e){let r=e.e;return r.query=e.query,r.params=e.params,r.queryOptions=e.options,r}var T,p,t,y,x$1,h,O,k=class{constructor(){R$2(this,t),this.serializers={...cn},this.parsers={...ln},R$2(this,T,!1),R$2(this,p,!1)}async _initArrayTypes({force:e=!1}={}){if(h$1(this,T)&&!e)return;x$3(this,T,!0);let r=await this.query(`
      SELECT b.oid, b.typarray
      FROM pg_catalog.pg_type a
      LEFT JOIN pg_catalog.pg_type b ON b.oid = a.typelem
      WHERE a.typcategory = 'A'
      GROUP BY b.oid, b.typarray
      ORDER BY b.oid
    `);for(let M of r.rows)this.serializers[M.typarray]=Hn=>Ke$1(Hn,this.serializers[M.oid],M.typarray),this.parsers[M.typarray]=Hn=>yn(Hn,this.parsers[M.oid],M.typarray)}async refreshArrayTypes(){await this._initArrayTypes({force:!0})}async query(e,r,M){return await this._checkReady(),await this._runExclusiveTransaction(async()=>await T$2(this,t,x$1).call(this,e,r,M))}async sql(e,...r){let{query:M,params:Hn}=g$1(e,...r);return await this.query(M,Hn)}async exec(e,r){return await this._checkReady(),await this._runExclusiveTransaction(async()=>await T$2(this,t,h).call(this,e,r))}async describeQuery(e,r){let M=[];try{await T$2(this,t,y).call(this,k$1.parse({text:e,types:r?.paramTypes}),r),M=await T$2(this,t,y).call(this,k$1.describe({type:"S"}),r)}catch(Yn){throw Yn instanceof C$2?E({e:Yn,options:r,params:void 0,query:e}):Yn}finally{M.push(...await T$2(this,t,y).call(this,k$1.sync(),r))}let Hn=M.find(Yn=>Yn.name==="parameterDescription"),$n=M.find(Yn=>Yn.name==="rowDescription"),qn=Hn?.dataTypeIDs.map(Yn=>({dataTypeID:Yn,serializer:this.serializers[Yn]}))??[],Xn=$n?.fields.map(Yn=>({name:Yn.name,dataTypeID:Yn.dataTypeID,parser:this.parsers[Yn.dataTypeID]}))??[];return{queryParams:qn,resultFields:Xn}}async transaction(e){return await this._checkReady(),await this._runExclusiveTransaction(async()=>{await T$2(this,t,h).call(this,"BEGIN"),x$3(this,p,!0);let r=!1,M=()=>{if(r)throw new Error("Transaction is closed")},Hn={query:async($n,qn,Xn)=>(M(),await T$2(this,t,x$1).call(this,$n,qn,Xn)),sql:async($n,...qn)=>{let{query:Xn,params:Yn}=g$1($n,...qn);return await T$2(this,t,x$1).call(this,Xn,Yn)},exec:async($n,qn)=>(M(),await T$2(this,t,h).call(this,$n,qn)),rollback:async()=>{M(),await T$2(this,t,h).call(this,"ROLLBACK"),r=!0},listen:async($n,qn)=>(M(),await this.listen($n,qn,Hn)),get closed(){return r}};try{let $n=await e(Hn);return r||(r=!0,await T$2(this,t,h).call(this,"COMMIT")),x$3(this,p,!1),$n}catch($n){throw r||await T$2(this,t,h).call(this,"ROLLBACK"),x$3(this,p,!1),$n}})}async runExclusive(e){return await this._runExclusiveQuery(e)}};T=new WeakMap,p=new WeakMap,t=new WeakSet,y=async function(e,r={}){return await this.execProtocolStream(e,{...r,syncToFs:!1})},x$1=async function(e,r=[],M){return await this._runExclusiveQuery(async()=>{T$2(this,t,O).call(this,"runQuery",e,r,M),await this._handleBlob(M?.blob);let Hn=[];try{let qn=await T$2(this,t,y).call(this,k$1.parse({text:e,types:M?.paramTypes}),M),Xn=De(await T$2(this,t,y).call(this,k$1.describe({type:"S"}),M)),Yn=r.map((Kn,Jn)=>{let Zn=Xn[Jn];if(Kn==null)return null;let tr=M?.serializers?.[Zn]??this.serializers[Zn];return tr?tr(Kn):Kn.toString()});Hn=[...qn,...await T$2(this,t,y).call(this,k$1.bind({values:Yn}),M),...await T$2(this,t,y).call(this,k$1.describe({type:"P"}),M),...await T$2(this,t,y).call(this,k$1.execute({}),M)]}catch(qn){throw qn instanceof C$2?E({e:qn,options:M,params:r,query:e}):qn}finally{Hn.push(...await T$2(this,t,y).call(this,k$1.sync(),M))}await this._cleanupBlob(),h$1(this,p)||await this.syncToFs();let $n=await this._getWrittenBlob();return bn(Hn,this.parsers,M,$n)[0]})},h=async function(e,r){return await this._runExclusiveQuery(async()=>{T$2(this,t,O).call(this,"runExec",e,r),await this._handleBlob(r?.blob);let M=[];try{M=await T$2(this,t,y).call(this,k$1.query(e),r)}catch($n){throw $n instanceof C$2?E({e:$n,options:r,params:void 0,query:e}):$n}finally{M.push(...await T$2(this,t,y).call(this,k$1.sync(),r))}this._cleanupBlob(),h$1(this,p)||await this.syncToFs();let Hn=await this._getWrittenBlob();return bn(M,this.parsers,r,Hn)})},O=function(...e){this.debug>0&&console.log(...e)};var w=D$1((e,r)=>{u();var M=9007199254740991,Hn=(function(hr){return hr})();function $n(hr){return hr===Hn}function qn(hr){return typeof hr=="string"||Object.prototype.toString.call(hr)=="[object String]"}function Xn(hr){return Object.prototype.toString.call(hr)=="[object Date]"}function Yn(hr){return hr!==null&&typeof hr=="object"}function Kn(hr){return typeof hr=="function"}function Jn(hr){return typeof hr=="number"&&hr>-1&&hr%1==0&&hr<=M}function Zn(hr){return Object.prototype.toString.call(hr)=="[object Array]"}function tr(hr){return Yn(hr)&&!Kn(hr)&&Jn(hr.length)}function lr(hr){return Object.prototype.toString.call(hr)=="[object ArrayBuffer]"}function dr(hr,rr){return Array.prototype.map.call(hr,rr)}function _r(hr,rr){var ir=Hn;return Kn(rr)&&Array.prototype.every.call(hr,function(fr,yr,Ar){var Or=rr(fr,yr,Ar);return Or&&(ir=fr),!Or}),ir}function br(hr){return Object.assign.apply(null,arguments)}function Sr(hr){var rr,ir,fr;if(qn(hr)){for(ir=hr.length,fr=new Uint8Array(ir),rr=0;rr<ir;rr++)fr[rr]=hr.charCodeAt(rr)&255;return fr}return lr(hr)?new Uint8Array(hr):Yn(hr)&&lr(hr.buffer)?new Uint8Array(hr.buffer):tr(hr)?new Uint8Array(hr):Yn(hr)&&Kn(hr.toString)?Sr(hr.toString()):new Uint8Array}r.exports.MAX_SAFE_INTEGER=M,r.exports.isUndefined=$n,r.exports.isString=qn,r.exports.isObject=Yn,r.exports.isDateTime=Xn,r.exports.isFunction=Kn,r.exports.isArray=Zn,r.exports.isArrayLike=tr,r.exports.isArrayBuffer=lr,r.exports.map=dr,r.exports.find=_r,r.exports.extend=br,r.exports.toUint8Array=Sr}),x=D$1((e,r)=>{u();var M="\0";r.exports={NULL_CHAR:M,TMAGIC:"ustar"+M+"00",OLDGNU_MAGIC:"ustar  "+M,REGTYPE:0,LNKTYPE:1,SYMTYPE:2,CHRTYPE:3,BLKTYPE:4,DIRTYPE:5,FIFOTYPE:6,CONTTYPE:7,TSUID:parseInt("4000",8),TSGID:parseInt("2000",8),TSVTX:parseInt("1000",8),TUREAD:parseInt("0400",8),TUWRITE:parseInt("0200",8),TUEXEC:parseInt("0100",8),TGREAD:parseInt("0040",8),TGWRITE:parseInt("0020",8),TGEXEC:parseInt("0010",8),TOREAD:parseInt("0004",8),TOWRITE:parseInt("0002",8),TOEXEC:parseInt("0001",8),TPERMALL:parseInt("0777",8),TPERMMASK:parseInt("0777",8)}}),L$1=D$1((e,r)=>{u();var M=w(),Hn=x(),$n=512,qn=Hn.TPERMALL,Xn=0,Yn=0,Kn=[["name",100,0,function(rr,ir){return tr(rr[ir[0]],ir[1])},function(rr,ir,fr){return _r(rr.slice(ir,ir+fr[1]))}],["mode",8,100,function(rr,ir){var fr=rr[ir[0]]||qn;return fr=fr&Hn.TPERMMASK,lr(fr,ir[1],qn)},function(rr,ir,fr){var yr=br(rr.slice(ir,ir+fr[1]));return yr&=Hn.TPERMMASK,yr}],["uid",8,108,function(rr,ir){return lr(rr[ir[0]],ir[1],Xn)},function(rr,ir,fr){return br(rr.slice(ir,ir+fr[1]))}],["gid",8,116,function(rr,ir){return lr(rr[ir[0]],ir[1],Yn)},function(rr,ir,fr){return br(rr.slice(ir,ir+fr[1]))}],["size",12,124,function(rr,ir){return lr(rr.data.length,ir[1])},function(rr,ir,fr){return br(rr.slice(ir,ir+fr[1]))}],["modifyTime",12,136,function(rr,ir){return dr(rr[ir[0]],ir[1])},function(rr,ir,fr){return Sr(rr.slice(ir,ir+fr[1]))}],["checksum",8,148,function(rr,ir){return"        "},function(rr,ir,fr){return br(rr.slice(ir,ir+fr[1]))}],["type",1,156,function(rr,ir){return""+(parseInt(rr[ir[0]],10)||0)%8},function(rr,ir,fr){return(parseInt(String.fromCharCode(rr[ir]),10)||0)%8}],["linkName",100,157,function(rr,ir){return""},function(rr,ir,fr){return _r(rr.slice(ir,ir+fr[1]))}],["ustar",8,257,function(rr,ir){return Hn.TMAGIC},function(rr,ir,fr){return Zn(_r(rr.slice(ir,ir+fr[1]),!0))},function(rr,ir){return rr[ir[0]]==Hn.TMAGIC||rr[ir[0]]==Hn.OLDGNU_MAGIC}],["owner",32,265,function(rr,ir){return tr(rr[ir[0]],ir[1])},function(rr,ir,fr){return _r(rr.slice(ir,ir+fr[1]))}],["group",32,297,function(rr,ir){return tr(rr[ir[0]],ir[1])},function(rr,ir,fr){return _r(rr.slice(ir,ir+fr[1]))}],["majorNumber",8,329,function(rr,ir){return""},function(rr,ir,fr){return br(rr.slice(ir,ir+fr[1]))}],["minorNumber",8,337,function(rr,ir){return""},function(rr,ir,fr){return br(rr.slice(ir,ir+fr[1]))}],["prefix",131,345,function(rr,ir){return tr(rr[ir[0]],ir[1])},function(rr,ir,fr){return _r(rr.slice(ir,ir+fr[1]))}],["accessTime",12,476,function(rr,ir){return dr(rr[ir[0]],ir[1])},function(rr,ir,fr){return Sr(rr.slice(ir,ir+fr[1]))}],["createTime",12,488,function(rr,ir){return dr(rr[ir[0]],ir[1])},function(rr,ir,fr){return Sr(rr.slice(ir,ir+fr[1]))}]],Jn=(function(rr){var ir=rr[rr.length-1];return ir[2]+ir[1]})(Kn);function Zn(rr){if(rr.length==8){var ir=rr.split("");if(ir[5]==Hn.NULL_CHAR)return(ir[6]==" "||ir[6]==Hn.NULL_CHAR)&&(ir[6]="0"),(ir[7]==" "||ir[7]==Hn.NULL_CHAR)&&(ir[7]="0"),ir=ir.join(""),ir==Hn.TMAGIC?ir:rr;if(ir[7]==Hn.NULL_CHAR)return ir[5]==Hn.NULL_CHAR&&(ir[5]=" "),ir[6]==Hn.NULL_CHAR&&(ir[6]=" "),ir==Hn.OLDGNU_MAGIC?ir:rr}return rr}function tr(rr,ir){return ir-=1,M.isUndefined(rr)&&(rr=""),rr=(""+rr).substr(0,ir),rr+Hn.NULL_CHAR}function lr(rr,ir,fr){for(fr=parseInt(fr)||0,ir-=1,rr=(parseInt(rr)||fr).toString(8).substr(-ir,ir);rr.length<ir;)rr="0"+rr;return rr+Hn.NULL_CHAR}function dr(rr,ir){if(M.isDateTime(rr))rr=Math.floor(1*rr/1e3);else if(rr=parseInt(rr,10),isFinite(rr)){if(rr<=0)return""}else rr=Math.floor(1*new Date/1e3);return lr(rr,ir,0)}function _r(rr,ir){var fr=String.fromCharCode.apply(null,rr);if(ir)return fr;var yr=fr.indexOf(Hn.NULL_CHAR);return yr>=0?fr.substr(0,yr):fr}function br(rr){var ir=String.fromCharCode.apply(null,rr);return parseInt(ir.replace(/^0+$/g,""),8)||0}function Sr(rr){return rr.length==0||rr[0]==0?null:new Date(1e3*br(rr))}function hr(rr,ir,fr){var yr=parseInt(ir,10)||0,Ar=Math.min(yr+Jn,rr.length),Or=0,Ir=0,Mr=0;fr&&Kn.every(function(Ur){return Ur[0]=="checksum"?(Ir=yr+Ur[2],Mr=Ir+Ur[1],!1):!0});for(var kr=32,Pr=yr;Pr<Ar;Pr++){var Fr=Pr>=Ir&&Pr<Mr?kr:rr[Pr];Or=(Or+Fr)%262144}return Or}r.exports.recordSize=$n,r.exports.defaultFileMode=qn,r.exports.defaultUid=Xn,r.exports.defaultGid=Yn,r.exports.posixHeader=Kn,r.exports.effectiveHeaderSize=Jn,r.exports.calculateChecksum=hr,r.exports.formatTarString=tr,r.exports.formatTarNumber=lr,r.exports.formatTarDateTime=dr,r.exports.parseTarString=_r,r.exports.parseTarNumber=br,r.exports.parseTarDateTime=Sr}),er=D$1((e,r)=>{u();var M=x(),Hn=w(),$n=L$1();function qn(tr){return $n.recordSize}function Xn(tr){return Math.ceil(tr.data.length/$n.recordSize)*$n.recordSize}function Yn(tr){var lr=0;return tr.forEach(function(dr){lr+=qn()+Xn(dr)}),lr+=$n.recordSize*2,new Uint8Array(lr)}function Kn(tr,lr,dr){dr=parseInt(dr)||0;var _r=dr;$n.posixHeader.forEach(function(ir){for(var fr=ir[3](lr,ir),yr=fr.length,Ar=0;Ar<yr;Ar+=1)tr[_r+Ar]=fr.charCodeAt(Ar)&255;_r+=ir[1]});var br=Hn.find($n.posixHeader,function(ir){return ir[0]=="checksum"});if(br){var Sr=$n.calculateChecksum(tr,dr,!0),hr=$n.formatTarNumber(Sr,br[1]-2)+M.NULL_CHAR+" ";_r=dr+br[2];for(var rr=0;rr<hr.length;rr+=1)tr[_r]=hr.charCodeAt(rr)&255,_r++}return dr+qn()}function Jn(tr,lr,dr){return dr=parseInt(dr,10)||0,tr.set(lr.data,dr),dr+Xn(lr)}function Zn(tr){tr=Hn.map(tr,function(_r){return Hn.extend({},_r,{data:Hn.toUint8Array(_r.data)})});var lr=Yn(tr),dr=0;return tr.forEach(function(_r){dr=Kn(lr,_r,dr),dr=Jn(lr,_r,dr)}),lr}r.exports.tar=Zn}),nr=D$1((e,r)=>{u();var M=x(),Hn=w(),$n=L$1(),qn={extractData:!0,checkHeader:!0,checkChecksum:!0,checkFileSize:!0},Xn={size:!0,checksum:!0,ustar:!0},Yn={unexpectedEndOfFile:"Unexpected end of file.",fileCorrupted:"File is corrupted.",checksumCheckFailed:"Checksum check failed."};function Kn(br){return $n.recordSize}function Jn(br){return Math.ceil(br/$n.recordSize)*$n.recordSize}function Zn(br,Sr){for(var hr=Sr,rr=Math.min(br.length,Sr+$n.recordSize*2),ir=hr;ir<rr;ir++)if(br[ir]!=0)return!1;return!0}function tr(br,Sr,hr){if(br.length-Sr<$n.recordSize){if(hr.checkFileSize)throw new Error(Yn.unexpectedEndOfFile);return null}Sr=parseInt(Sr)||0;var rr={},ir=Sr;if($n.posixHeader.forEach(function(Ar){rr[Ar[0]]=Ar[4](br,ir,Ar),ir+=Ar[1]}),rr.type!=0&&(rr.size=0),hr.checkHeader&&$n.posixHeader.forEach(function(Ar){if(Hn.isFunction(Ar[5])&&!Ar[5](rr,Ar)){var Or=new Error(Yn.fileCorrupted);throw Or.data={offset:Sr+Ar[2],field:Ar[0]},Or}}),hr.checkChecksum){var fr=$n.calculateChecksum(br,Sr,!0);if(fr!=rr.checksum){var yr=new Error(Yn.checksumCheckFailed);throw yr.data={offset:Sr,header:rr,checksum:fr},yr}}return rr}function lr(br,Sr,hr,rr){return rr.extractData?hr.size<=0?new Uint8Array:br.slice(Sr,Sr+hr.size):null}function dr(br,Sr){var hr={};return $n.posixHeader.forEach(function(rr){var ir=rr[0];Xn[ir]||(hr[ir]=br[ir])}),hr.isOldGNUFormat=br.ustar==M.OLDGNU_MAGIC,Sr&&(hr.data=Sr),hr}function _r(br,Sr){Sr=Hn.extend({},qn,Sr);for(var hr=[],rr=0,ir=br.length;ir-rr>=$n.recordSize;){br=Hn.toUint8Array(br);var fr=tr(br,rr,Sr);if(!fr)break;rr+=Kn();var yr=lr(br,rr,fr,Sr);if(hr.push(dr(fr,yr)),rr+=Jn(fr.size),Zn(br,rr))break}return hr}r.exports.untar=_r}),or=D$1((e,r)=>{u();var M=w(),Hn=x(),$n=er(),qn=nr();M.extend(r.exports,$n,qn,Hn)});u();u();var g=L$3(or());async function H(e,r,M="pgdata",Hn="auto"){let $n=Br(e,r),[qn,Xn]=await qr($n,Hn),Yn=M+(Xn?".tar.gz":".tar"),Kn=Xn?"application/x-gzip":"application/x-tar";return typeof File<"u"?new File([qn],Yn,{type:Kn}):new Blob([qn],{type:Kn})}var Hr=["application/x-gtar","application/x-tar+gzip","application/x-gzip","application/gzip"];async function ce$1(e,r,M){let Hn=new Uint8Array(await r.arrayBuffer()),$n=typeof File<"u"&&r instanceof File?r.name:void 0;(Hr.includes(r.type)||$n?.endsWith(".tgz")||$n?.endsWith(".tar.gz"))&&(Hn=await ar(Hn));let qn;try{qn=(0,g.untar)(Hn)}catch(Xn){if(Xn instanceof Error&&Xn.message.includes("File is corrupted"))Hn=await ar(Hn),qn=(0,g.untar)(Hn);else throw Xn}for(let Xn of qn){let Yn=M+Xn.name,Kn=Yn.split("/").slice(0,-1);for(let Jn=1;Jn<=Kn.length;Jn++){let Zn=Kn.slice(0,Jn).join("/");e.analyzePath(Zn).exists||e.mkdir(Zn)}Xn.type===g.REGTYPE?(e.writeFile(Yn,Xn.data),e.utime(Yn,sr(Xn.modifyTime),sr(Xn.modifyTime))):Xn.type===g.DIRTYPE&&e.mkdir(Yn)}}function jr(e,r){let M=[],Hn=$n=>{e.readdir($n).forEach(qn=>{if(qn==="."||qn==="..")return;let Xn=$n+"/"+qn,Yn=e.stat(Xn),Kn=e.isFile(Yn.mode)?e.readFile(Xn,{encoding:"binary"}):new Uint8Array(0);M.push({name:Xn.substring(r.length),mode:Yn.mode,size:Yn.size,type:e.isFile(Yn.mode)?g.REGTYPE:g.DIRTYPE,modifyTime:Yn.mtime,data:Kn}),e.isDir(Yn.mode)&&Hn(Xn)})};return Hn(r),M}function Br(e,r){let M=jr(e,r);return(0,g.tar)(M)}async function qr(e,r="auto"){if(r==="none")return[e,!1];if(typeof CompressionStream<"u")return[await Yr(e),!0];if(typeof process<"u"&&process.versions&&process.versions.node)return[await Wr(e),!0];if(r==="auto")return[e,!1];throw new Error("Compression not supported in this environment")}async function Yr(e){let r=new CompressionStream("gzip"),M=r.writable.getWriter(),Hn=r.readable.getReader();M.write(e),M.close();let $n=[];for(;;){let{value:Yn,done:Kn}=await Hn.read();if(Kn)break;Yn&&$n.push(Yn)}let qn=new Uint8Array($n.reduce((Yn,Kn)=>Yn+Kn.length,0)),Xn=0;return $n.forEach(Yn=>{qn.set(Yn,Xn),Xn+=Yn.length}),qn}async function Wr(e){let{promisify:r}=await __vitePreload(()=>import("./__vite-browser-external-BIHI7g3E.r28.js"),[],import.meta.url),{gzip:M}=await __vitePreload(async()=>{const{gzip:Hn}=await import("./__vite-browser-external-BIHI7g3E.r28.js");return{gzip:Hn}},[],import.meta.url);return await r(M)(e)}async function ar(e){if(typeof CompressionStream<"u")return await Xr(e);if(typeof process<"u"&&process.versions&&process.versions.node)return await Kr(e);throw new Error("Unsupported environment for decompression")}async function Xr(e){let r=new DecompressionStream("gzip"),M=r.writable.getWriter(),Hn=r.readable.getReader();M.write(e),M.close();let $n=[];for(;;){let{value:Yn,done:Kn}=await Hn.read();if(Kn)break;Yn&&$n.push(Yn)}let qn=new Uint8Array($n.reduce((Yn,Kn)=>Yn+Kn.length,0)),Xn=0;return $n.forEach(Yn=>{qn.set(Yn,Xn),Xn+=Yn.length}),qn}async function Kr(e){let{promisify:r}=await __vitePreload(()=>import("./__vite-browser-external-BIHI7g3E.r28.js"),[],import.meta.url),{gunzip:M}=await __vitePreload(async()=>{const{gunzip:Hn}=await import("./__vite-browser-external-BIHI7g3E.r28.js");return{gunzip:Hn}},[],import.meta.url);return await r(M)(e)}function sr(e){return e?typeof e=="number"?e:Math.floor(e.getTime()/1e3):Math.floor(Date.now()/1e3)}var Vr="/tmp/pglite",C$1=Vr+"/base",ur=class{constructor(e){this.dataDir=e}async init(e,r){return this.pg=e,{emscriptenOpts:r}}async syncToFs(e){}async initialSyncFs(){}async closeFs(){}async dumpTar(e,r){return H(this.pg.Module.FS,C$1,e,r)}},cr=class{constructor(e,{debug:r=!1}={}){this.dataDir=e,this.debug=r}async syncToFs(e){}async initialSyncFs(){}async closeFs(){}async dumpTar(e,r){return H(this.pg.Module.FS,C$1,e,r)}async init(e,r){return this.pg=e,{emscriptenOpts:{...r,preRun:[...r.preRun||[],M=>{let Hn=Zr(M,this);M.FS.mkdir(C$1),M.FS.mount(Hn,{},C$1)}]}}}},pr={EBADF:8,EBADFD:127,EEXIST:20,EINVAL:28,EISDIR:31,ENODEV:43,ENOENT:44,ENOTDIR:54,ENOTEMPTY:55},Zr=(e,r)=>{let M=e.FS,Hn=r.debug?console.log:null,$n={tryFSOperation(qn){try{return qn()}catch(Xn){throw Xn.code?Xn.code==="UNKNOWN"?new M.ErrnoError(pr.EINVAL):new M.ErrnoError(Xn.code):Xn}},mount(qn){return $n.createNode(null,"/",16895,0)},syncfs(qn,Xn,Yn){},createNode(qn,Xn,Yn,Kn){if(!M.isDir(Yn)&&!M.isFile(Yn))throw new M.ErrnoError(28);let Jn=M.createNode(qn,Xn,Yn);return Jn.node_ops=$n.node_ops,Jn.stream_ops=$n.stream_ops,Jn},getMode:function(qn){return Hn?.("getMode",qn),$n.tryFSOperation(()=>r.lstat(qn).mode)},realPath:function(qn){let Xn=[];for(;qn.parent!==qn;)Xn.push(qn.name),qn=qn.parent;return Xn.push(qn.mount.opts.root),Xn.reverse(),Xn.join("/")},node_ops:{getattr(qn){Hn?.("getattr",$n.realPath(qn));let Xn=$n.realPath(qn);return $n.tryFSOperation(()=>{let Yn=r.lstat(Xn);return{...Yn,dev:0,ino:qn.id,nlink:1,rdev:qn.rdev,atime:new Date(Yn.atime),mtime:new Date(Yn.mtime),ctime:new Date(Yn.ctime)}})},setattr(qn,Xn){Hn?.("setattr",$n.realPath(qn),Xn);let Yn=$n.realPath(qn);$n.tryFSOperation(()=>{Xn.mode!==void 0&&r.chmod(Yn,Xn.mode),Xn.size!==void 0&&r.truncate(Yn,Xn.size),Xn.timestamp!==void 0&&r.utimes(Yn,Xn.timestamp,Xn.timestamp),Xn.size!==void 0&&r.truncate(Yn,Xn.size)})},lookup(qn,Xn){Hn?.("lookup",$n.realPath(qn),Xn);let Yn=[$n.realPath(qn),Xn].join("/"),Kn=$n.getMode(Yn);return $n.createNode(qn,Xn,Kn)},mknod(qn,Xn,Yn,Kn){Hn?.("mknod",$n.realPath(qn),Xn,Yn,Kn);let Jn=$n.createNode(qn,Xn,Yn,Kn),Zn=$n.realPath(Jn);return $n.tryFSOperation(()=>(M.isDir(Jn.mode)?r.mkdir(Zn,{mode:Yn}):r.writeFile(Zn,"",{mode:Yn}),Jn))},rename(qn,Xn,Yn){Hn?.("rename",$n.realPath(qn),$n.realPath(Xn),Yn);let Kn=$n.realPath(qn),Jn=[$n.realPath(Xn),Yn].join("/");$n.tryFSOperation(()=>{r.rename(Kn,Jn)}),qn.name=Yn},unlink(qn,Xn){Hn?.("unlink",$n.realPath(qn),Xn);let Yn=[$n.realPath(qn),Xn].join("/");try{r.unlink(Yn)}catch{}},rmdir(qn,Xn){Hn?.("rmdir",$n.realPath(qn),Xn);let Yn=[$n.realPath(qn),Xn].join("/");return $n.tryFSOperation(()=>{r.rmdir(Yn)})},readdir(qn){Hn?.("readdir",$n.realPath(qn));let Xn=$n.realPath(qn);return $n.tryFSOperation(()=>r.readdir(Xn))},symlink(qn,Xn,Yn){throw Hn?.("symlink",$n.realPath(qn),Xn,Yn),new M.ErrnoError(63)},readlink(qn){throw Hn?.("readlink",$n.realPath(qn)),new M.ErrnoError(63)}},stream_ops:{open(qn){Hn?.("open stream",$n.realPath(qn.node));let Xn=$n.realPath(qn.node);return $n.tryFSOperation(()=>{M.isFile(qn.node.mode)&&(qn.shared.refcount=1,qn.nfd=r.open(Xn))})},close(qn){return Hn?.("close stream",$n.realPath(qn.node)),$n.tryFSOperation(()=>{M.isFile(qn.node.mode)&&qn.nfd&&--qn.shared.refcount===0&&r.close(qn.nfd)})},dup(qn){Hn?.("dup stream",$n.realPath(qn.node)),qn.shared.refcount++},read(qn,Xn,Yn,Kn,Jn){return Hn?.("read stream",$n.realPath(qn.node),Yn,Kn,Jn),Kn===0?0:$n.tryFSOperation(()=>r.read(qn.nfd,Xn,Yn,Kn,Jn))},write(qn,Xn,Yn,Kn,Jn){return Hn?.("write stream",$n.realPath(qn.node),Yn,Kn,Jn),$n.tryFSOperation(()=>r.write(qn.nfd,Xn.buffer,Yn,Kn,Jn))},llseek(qn,Xn,Yn){Hn?.("llseek stream",$n.realPath(qn.node),Xn,Yn);let Kn=Xn;if(Yn===1?Kn+=qn.position:Yn===2&&M.isFile(qn.node.mode)&&$n.tryFSOperation(()=>{let Jn=r.fstat(qn.nfd);Kn+=Jn.size}),Kn<0)throw new M.ErrnoError(28);return Kn},mmap(qn,Xn,Yn,Kn,Jn){if(Hn?.("mmap stream",$n.realPath(qn.node),Xn,Yn,Kn,Jn),!M.isFile(qn.node.mode))throw new M.ErrnoError(pr.ENODEV);let Zn=e.mmapAlloc(Xn);return $n.stream_ops.read(qn,e.HEAP8,Zn,Xn,Yn),{ptr:Zn,allocated:!0}},msync(qn,Xn,Yn,Kn,Jn){return Hn?.("msync stream",$n.realPath(qn.node),Yn,Kn,Jn),$n.stream_ops.write(qn,Xn,0,Kn,Yn),0}}};return $n};u();u();u();var st=new Error("request for lock canceled"),_t=function(e,r,M,Hn){function $n(qn){return qn instanceof M?qn:new M(function(Xn){Xn(qn)})}return new(M||(M=Promise))(function(qn,Xn){function Yn(Zn){try{Jn(Hn.next(Zn))}catch(tr){Xn(tr)}}function Kn(Zn){try{Jn(Hn.throw(Zn))}catch(tr){Xn(tr)}}function Jn(Zn){Zn.done?qn(Zn.value):$n(Zn.value).then(Yn,Kn)}Jn((Hn=Hn.apply(e,[])).next())})},ke=class{constructor(e,r=st){this._value=e,this._cancelError=r,this._weightedQueues=[],this._weightedWaiters=[]}acquire(e=1){if(e<=0)throw new Error(`invalid weight ${e}: must be positive`);return new Promise((r,M)=>{this._weightedQueues[e-1]||(this._weightedQueues[e-1]=[]),this._weightedQueues[e-1].push({resolve:r,reject:M}),this._dispatch()})}runExclusive(e,r=1){return _t(this,void 0,void 0,function*(){let[M,Hn]=yield this.acquire(r);try{return yield e(M)}finally{Hn()}})}waitForUnlock(e=1){if(e<=0)throw new Error(`invalid weight ${e}: must be positive`);return new Promise(r=>{this._weightedWaiters[e-1]||(this._weightedWaiters[e-1]=[]),this._weightedWaiters[e-1].push(r),this._dispatch()})}isLocked(){return this._value<=0}getValue(){return this._value}setValue(e){this._value=e,this._dispatch()}release(e=1){if(e<=0)throw new Error(`invalid weight ${e}: must be positive`);this._value+=e,this._dispatch()}cancel(){this._weightedQueues.forEach(e=>e.forEach(r=>r.reject(this._cancelError))),this._weightedQueues=[]}_dispatch(){var e;for(let r=this._value;r>0;r--){let M=(e=this._weightedQueues[r-1])===null||e===void 0?void 0:e.shift();if(!M)continue;let Hn=this._value,$n=r;this._value-=r,r=this._value+1,M.resolve([Hn,this._newReleaser($n)])}this._drainUnlockWaiters()}_newReleaser(e){let r=!1;return()=>{r||(r=!0,this.release(e))}}_drainUnlockWaiters(){for(let e=this._value;e>0;e--)this._weightedWaiters[e-1]&&(this._weightedWaiters[e-1].forEach(r=>r()),this._weightedWaiters[e-1]=[])}},nt=function(e,r,M,Hn){function $n(qn){return qn instanceof M?qn:new M(function(Xn){Xn(qn)})}return new(M||(M=Promise))(function(qn,Xn){function Yn(Zn){try{Jn(Hn.next(Zn))}catch(tr){Xn(tr)}}function Kn(Zn){try{Jn(Hn.throw(Zn))}catch(tr){Xn(tr)}}function Jn(Zn){Zn.done?qn(Zn.value):$n(Zn.value).then(Yn,Kn)}Jn((Hn=Hn.apply(e,[])).next())})},Y=class{constructor(e){this._semaphore=new ke(1,e)}acquire(){return nt(this,void 0,void 0,function*(){let[,e]=yield this._semaphore.acquire();return e})}runExclusive(e){return this._semaphore.runExclusive(()=>e())}isLocked(){return this._semaphore.isLocked()}waitForUnlock(){return this._semaphore.waitForUnlock()}release(){this._semaphore.isLocked()&&this._semaphore.release()}cancel(){return this._semaphore.cancel()}};u();var Le=L$3(or());async function Fe(e){if(Fe$1){let r=await __vitePreload(()=>import("./__vite-browser-external-BIHI7g3E.r28.js"),[],import.meta.url),M=await __vitePreload(()=>import("./__vite-browser-external-BIHI7g3E.r28.js"),[],import.meta.url),{Writable:Hn}=await __vitePreload(async()=>{const{Writable:Yn}=await import("./__vite-browser-external-BIHI7g3E.r28.js");return{Writable:Yn}},[],import.meta.url),{pipeline:$n}=await __vitePreload(async()=>{const{pipeline:Yn}=await import("./__vite-browser-external-BIHI7g3E.r28.js");return{pipeline:Yn}},[],import.meta.url);if(!r.existsSync(e))throw new Error(`Extension bundle not found: ${e}`);let qn=M.createGunzip(),Xn=[];return await $n(r.createReadStream(e),qn,new Hn({write(Yn,Kn,Jn){Xn.push(Yn),Jn()}})),new Blob(Xn)}else{let r=await fetch(e.toString());if(!r.ok||!r.body)return null;if(r.headers.get("Content-Encoding")==="gzip")return r.blob();{let M=new DecompressionStream("gzip");return new Response(r.body.pipeThrough(M)).blob()}}}async function Be(e,r){for(let M in e.pg_extensions){let Hn;try{Hn=await e.pg_extensions[M]}catch($n){console.error("Failed to fetch extension:",M,$n);continue}if(Hn){let $n=new Uint8Array(await Hn.arrayBuffer());it(e,M,$n,r)}else console.error("Could not get binary data for extension:",M)}}function it(e,r,M,Hn){Le.default.untar(M).forEach($n=>{if(!$n.name.startsWith(".")){let qn=e.WASM_PREFIX+"/"+$n.name;if($n.name.endsWith(".so")){let Xn=(...Kn)=>{Hn("pgfs:ext OK",qn,Kn)},Yn=(...Kn)=>{Hn("pgfs:ext FAIL",qn,Kn)};e.FS.createPreloadedFile(lt(qn),$n.name.split("/").pop().slice(0,-3),$n.data,!0,!0,Xn,Yn,!1)}else try{let Xn=qn.substring(0,qn.lastIndexOf("/"));e.FS.analyzePath(Xn).exists===!1&&e.FS.mkdirTree(Xn),e.FS.writeFile(qn,$n.data)}catch(Xn){console.error(`Error writing file ${qn}`,Xn)}}})}function lt(e){let r=e.lastIndexOf("/");return r>0?e.slice(0,r):e}u();u();var ce=class extends ur{async init(e,r){return this.pg=e,{emscriptenOpts:{...r,preRun:[...r.preRun||[],M=>{let Hn=M.FS.filesystems.IDBFS;M.FS.mkdir("/pglite"),M.FS.mkdir(`/pglite/${this.dataDir}`),M.FS.mount(Hn,{},`/pglite/${this.dataDir}`),M.FS.symlink(`/pglite/${this.dataDir}`,C$1)}]}}}initialSyncFs(){return new Promise((e,r)=>{this.pg.Module.FS.syncfs(!0,M=>{M?r(M):e()})})}syncToFs(e){return new Promise((r,M)=>{this.pg.Module.FS.syncfs(!1,Hn=>{Hn?M(Hn):r()})})}async closeFs(){let e=this.pg.Module.FS.filesystems.IDBFS.dbs[this.dataDir];e&&e.close(),this.pg.Module.FS.quit()}};u();var ge=class extends ur{async closeFs(){this.pg.Module.FS.quit()}};function Ge(e){let r;if(e?.startsWith("file://")){if(e=e.slice(7),!e)throw new Error("Invalid dataDir, must be a valid path");r="nodefs"}else e?.startsWith("idb://")?(e=e.slice(6),r="idbfs"):e?.startsWith("opfs-ahp://")?(e=e.slice(11),r="opfs-ahp"):!e||e?.startsWith("memory://")?r="memoryfs":r="nodefs";return{dataDir:e,fsType:r}}async function Ue(e,r){let M;if(e&&r==="nodefs"){let{NodeFS:Hn}=await __vitePreload(()=>import("./nodefs-BJMF7Mm8.r28.js"),[],import.meta.url);M=new Hn(e)}else if(e&&r==="idbfs")M=new ce(e);else if(e&&r==="opfs-ahp"){let{OpfsAhpFS:Hn}=await __vitePreload(()=>import("./opfs-ahp-DTGaJ60l.r28.js"),[],import.meta.url);M=new Hn(e)}else M=new ge;return M}u();u();var dt=(()=>{var _scriptName=import.meta.url;return async function(moduleArg={}){var moduleRtn,Module=moduleArg,readyPromiseResolve,readyPromiseReject,readyPromise=new Promise((e,r)=>{readyPromiseResolve=e,readyPromiseReject=r}),ENVIRONMENT_IS_WEB=typeof window=="object",ENVIRONMENT_IS_WORKER=typeof WorkerGlobalScope<"u",ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string"&&process.type!="renderer";if(ENVIRONMENT_IS_NODE){let{createRequire:e}=await __vitePreload(()=>import("./__vite-browser-external-BIHI7g3E.r28.js"),[],import.meta.url),r=import.meta.url;r.startsWith("data:")&&(r="/");var require=e(r)}Module.expectedDataFileDownloads??(Module.expectedDataFileDownloads=0),Module.expectedDataFileDownloads++,(()=>{var e=typeof ENVIRONMENT_IS_PTHREAD<"u"&&ENVIRONMENT_IS_PTHREAD,r=typeof ENVIRONMENT_IS_WASM_WORKER<"u"&&ENVIRONMENT_IS_WASM_WORKER;if(e||r)return;var M=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";function Hn($n){typeof window=="object"?window.encodeURIComponent(window.location.pathname.substring(0,window.location.pathname.lastIndexOf("/"))+"/"):typeof process>"u"&&typeof location<"u"&&encodeURIComponent(location.pathname.substring(0,location.pathname.lastIndexOf("/"))+"/");var qn="pglite.data",Xn="pglite.data",Yn=Module.locateFile?Module.locateFile(Xn,""):Xn,Kn=$n.remote_package_size;function Jn(_r,br,Sr,hr){if(M){require("fs").readFile(_r,(rr,ir)=>{rr?hr(rr):Sr(ir.buffer)});return}Module.dataFileDownloads??(Module.dataFileDownloads={}),fetch(_r).catch(rr=>Promise.reject(new Error(`Network Error: ${_r}`,{cause:rr}))).then(rr=>{if(!rr.ok)return Promise.reject(new Error(`${rr.status}: ${rr.url}`));if(!rr.body&&rr.arrayBuffer)return rr.arrayBuffer().then(Sr);let ir=rr.body.getReader(),fr=()=>ir.read().then(Mr).catch(kr=>Promise.reject(new Error(`Unexpected error while handling : ${rr.url} ${kr}`,{cause:kr}))),yr=[],Ar=rr.headers,Or=Number(Ar.get("Content-Length")??br),Ir=0,Mr=({done:kr,value:Pr})=>{if(kr){let Fr=new Uint8Array(yr.map(Dr=>Dr.length).reduce((Dr,$r)=>Dr+$r,0)),Ur=0;for(let Dr of yr)Fr.set(Dr,Ur),Ur+=Dr.length;Sr(Fr.buffer)}else{yr.push(Pr),Ir+=Pr.length,Module.dataFileDownloads[_r]={loaded:Ir,total:Or};let Fr=0,Ur=0;for(let Dr of Object.values(Module.dataFileDownloads))Fr+=Dr.loaded,Ur+=Dr.total;return Module.setStatus?.(`Downloading data... (${Fr}/${Ur})`),fr()}};return Module.setStatus?.("Downloading data..."),fr()})}function Zn(_r){console.error("package error:",_r)}var tr=null,lr=Module.getPreloadedPackage?Module.getPreloadedPackage(Yn,Kn):null;lr||Jn(Yn,Kn,_r=>{tr?(tr(_r),tr=null):lr=_r},Zn);function dr(_r){function br(fr,yr){if(!fr)throw yr+new Error().stack}_r.FS_createPath("/","home",!0,!0),_r.FS_createPath("/home","web_user",!0,!0),_r.FS_createPath("/","tmp",!0,!0),_r.FS_createPath("/tmp","pglite",!0,!0),_r.FS_createPath("/tmp/pglite","bin",!0,!0),_r.FS_createPath("/tmp/pglite","lib",!0,!0),_r.FS_createPath("/tmp/pglite/lib","postgresql",!0,!0),_r.FS_createPath("/tmp/pglite/lib/postgresql","pgxs",!0,!0),_r.FS_createPath("/tmp/pglite/lib/postgresql/pgxs","config",!0,!0),_r.FS_createPath("/tmp/pglite/lib/postgresql/pgxs","src",!0,!0),_r.FS_createPath("/tmp/pglite/lib/postgresql/pgxs/src","makefiles",!0,!0),_r.FS_createPath("/tmp/pglite","share",!0,!0),_r.FS_createPath("/tmp/pglite/share","postgresql",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql","extension",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql","timezone",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Africa",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","America",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone/America","Argentina",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone/America","Indiana",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone/America","Kentucky",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone/America","North_Dakota",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Antarctica",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Arctic",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Asia",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Atlantic",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Australia",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Brazil",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Canada",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Chile",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Etc",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Europe",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Indian",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Mexico",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","Pacific",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql/timezone","US",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql","timezonesets",!0,!0),_r.FS_createPath("/tmp/pglite/share/postgresql","tsearch_data",!0,!0);function Sr(fr,yr,Ar){this.start=fr,this.end=yr,this.audio=Ar}Sr.prototype={requests:{},open:function(fr,yr){this.name=yr,this.requests[yr]=this,_r.addRunDependency(`fp ${this.name}`)},send:function(){},onload:function(){var fr=this.byteArray.subarray(this.start,this.end);this.finish(fr)},finish:function(fr){var yr=this;_r.FS_createDataFile(this.name,null,fr,!0,!0,!0),_r.removeRunDependency(`fp ${yr.name}`),this.requests[this.name]=null}};for(var hr=$n.files,rr=0;rr<hr.length;++rr)new Sr(hr[rr].start,hr[rr].end,hr[rr].audio||0).open("GET",hr[rr].filename);function ir(fr){br(fr,"Loading data file failed."),br(fr.constructor.name===ArrayBuffer.name,"bad input to processPackageData");var yr=new Uint8Array(fr);Sr.prototype.byteArray=yr;for(var Ar=$n.files,Or=0;Or<Ar.length;++Or)Sr.prototype.requests[Ar[Or].filename].onload();_r.removeRunDependency("datafile_pglite.data")}_r.addRunDependency("datafile_pglite.data"),_r.preloadResults??(_r.preloadResults={}),_r.preloadResults[qn]={fromCache:!1},lr?(ir(lr),lr=null):tr=ir}Module.calledRun?dr(Module):(Module.preRun??(Module.preRun=[])).push(dr)}Hn({files:[{filename:"/home/web_user/.pgpass",start:0,end:204},{filename:"/tmp/pglite/bin/initdb",start:204,end:223},{filename:"/tmp/pglite/bin/postgres",start:223,end:242},{filename:"/tmp/pglite/lib/postgresql/cyrillic_and_mic.so",start:242,end:4736},{filename:"/tmp/pglite/lib/postgresql/dict_snowball.so",start:4736,end:577939},{filename:"/tmp/pglite/lib/postgresql/euc2004_sjis2004.so",start:577939,end:580012},{filename:"/tmp/pglite/lib/postgresql/euc_cn_and_mic.so",start:580012,end:580953},{filename:"/tmp/pglite/lib/postgresql/euc_jp_and_sjis.so",start:580953,end:588213},{filename:"/tmp/pglite/lib/postgresql/euc_kr_and_mic.so",start:588213,end:589164},{filename:"/tmp/pglite/lib/postgresql/euc_tw_and_big5.so",start:589164,end:593722},{filename:"/tmp/pglite/lib/postgresql/latin2_and_win1250.so",start:593722,end:595128},{filename:"/tmp/pglite/lib/postgresql/latin_and_mic.so",start:595128,end:596149},{filename:"/tmp/pglite/lib/postgresql/libpqwalreceiver.so",start:596149,end:717020},{filename:"/tmp/pglite/lib/postgresql/pgoutput.so",start:717020,end:730469},{filename:"/tmp/pglite/lib/postgresql/pgxs/config/install-sh",start:730469,end:744466},{filename:"/tmp/pglite/lib/postgresql/pgxs/config/missing",start:744466,end:745814},{filename:"/tmp/pglite/lib/postgresql/pgxs/src/Makefile.global",start:745814,end:782478},{filename:"/tmp/pglite/lib/postgresql/pgxs/src/Makefile.port",start:782478,end:783331},{filename:"/tmp/pglite/lib/postgresql/pgxs/src/Makefile.shlib",start:783331,end:798759},{filename:"/tmp/pglite/lib/postgresql/pgxs/src/makefiles/pgxs.mk",start:798759,end:814724},{filename:"/tmp/pglite/lib/postgresql/pgxs/src/nls-global.mk",start:814724,end:821592},{filename:"/tmp/pglite/lib/postgresql/plpgsql.so",start:821592,end:973259},{filename:"/tmp/pglite/lib/postgresql/utf8_and_big5.so",start:973259,end:1088007},{filename:"/tmp/pglite/lib/postgresql/utf8_and_cyrillic.so",start:1088007,end:1093981},{filename:"/tmp/pglite/lib/postgresql/utf8_and_euc2004.so",start:1093981,end:1298913},{filename:"/tmp/pglite/lib/postgresql/utf8_and_euc_cn.so",start:1298913,end:1374093},{filename:"/tmp/pglite/lib/postgresql/utf8_and_euc_jp.so",start:1374093,end:1525321},{filename:"/tmp/pglite/lib/postgresql/utf8_and_euc_kr.so",start:1525321,end:1628177},{filename:"/tmp/pglite/lib/postgresql/utf8_and_euc_tw.so",start:1628177,end:1827733},{filename:"/tmp/pglite/lib/postgresql/utf8_and_gb18030.so",start:1827733,end:2090110},{filename:"/tmp/pglite/lib/postgresql/utf8_and_gbk.so",start:2090110,end:2236642},{filename:"/tmp/pglite/lib/postgresql/utf8_and_iso8859.so",start:2236642,end:2260217},{filename:"/tmp/pglite/lib/postgresql/utf8_and_iso8859_1.so",start:2260217,end:2261189},{filename:"/tmp/pglite/lib/postgresql/utf8_and_johab.so",start:2261189,end:2422893},{filename:"/tmp/pglite/lib/postgresql/utf8_and_sjis.so",start:2422893,end:2504553},{filename:"/tmp/pglite/lib/postgresql/utf8_and_sjis2004.so",start:2504553,end:2631185},{filename:"/tmp/pglite/lib/postgresql/utf8_and_uhc.so",start:2631185,end:2798457},{filename:"/tmp/pglite/lib/postgresql/utf8_and_win.so",start:2798457,end:2824959},{filename:"/tmp/pglite/password",start:2824959,end:2824968},{filename:"/tmp/pglite/share/postgresql/errcodes.txt",start:2824968,end:2858360},{filename:"/tmp/pglite/share/postgresql/extension/plpgsql--1.0.sql",start:2858360,end:2859018},{filename:"/tmp/pglite/share/postgresql/extension/plpgsql.control",start:2859018,end:2859211},{filename:"/tmp/pglite/share/postgresql/information_schema.sql",start:2859211,end:2974734},{filename:"/tmp/pglite/share/postgresql/pg_hba.conf.sample",start:2974734,end:2980359},{filename:"/tmp/pglite/share/postgresql/pg_ident.conf.sample",start:2980359,end:2982999},{filename:"/tmp/pglite/share/postgresql/pg_service.conf.sample",start:2982999,end:2983603},{filename:"/tmp/pglite/share/postgresql/postgres.bki",start:2983603,end:3936871},{filename:"/tmp/pglite/share/postgresql/postgresql.conf.sample",start:3936871,end:3967533},{filename:"/tmp/pglite/share/postgresql/psqlrc.sample",start:3967533,end:3967811},{filename:"/tmp/pglite/share/postgresql/snowball_create.sql",start:3967811,end:4011987},{filename:"/tmp/pglite/share/postgresql/sql_features.txt",start:4011987,end:4047720},{filename:"/tmp/pglite/share/postgresql/system_constraints.sql",start:4047720,end:4056615},{filename:"/tmp/pglite/share/postgresql/system_functions.sql",start:4056615,end:4080918},{filename:"/tmp/pglite/share/postgresql/system_views.sql",start:4080918,end:4132612},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Abidjan",start:4132612,end:4132760},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Accra",start:4132760,end:4132908},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Addis_Ababa",start:4132908,end:4133173},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Algiers",start:4133173,end:4133908},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Asmara",start:4133908,end:4134173},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Asmera",start:4134173,end:4134438},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Bamako",start:4134438,end:4134586},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Bangui",start:4134586,end:4134821},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Banjul",start:4134821,end:4134969},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Bissau",start:4134969,end:4135163},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Blantyre",start:4135163,end:4135312},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Brazzaville",start:4135312,end:4135547},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Bujumbura",start:4135547,end:4135696},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Cairo",start:4135696,end:4138095},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Casablanca",start:4138095,end:4140524},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Ceuta",start:4140524,end:4142576},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Conakry",start:4142576,end:4142724},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Dakar",start:4142724,end:4142872},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Dar_es_Salaam",start:4142872,end:4143137},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Djibouti",start:4143137,end:4143402},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Douala",start:4143402,end:4143637},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/El_Aaiun",start:4143637,end:4145932},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Freetown",start:4145932,end:4146080},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Gaborone",start:4146080,end:4146229},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Harare",start:4146229,end:4146378},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Johannesburg",start:4146378,end:4146624},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Juba",start:4146624,end:4147303},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Kampala",start:4147303,end:4147568},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Khartoum",start:4147568,end:4148247},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Kigali",start:4148247,end:4148396},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Kinshasa",start:4148396,end:4148631},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Lagos",start:4148631,end:4148866},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Libreville",start:4148866,end:4149101},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Lome",start:4149101,end:4149249},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Luanda",start:4149249,end:4149484},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Lubumbashi",start:4149484,end:4149633},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Lusaka",start:4149633,end:4149782},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Malabo",start:4149782,end:4150017},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Maputo",start:4150017,end:4150166},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Maseru",start:4150166,end:4150412},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Mbabane",start:4150412,end:4150658},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Mogadishu",start:4150658,end:4150923},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Monrovia",start:4150923,end:4151131},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Nairobi",start:4151131,end:4151396},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Ndjamena",start:4151396,end:4151595},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Niamey",start:4151595,end:4151830},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Nouakchott",start:4151830,end:4151978},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Ouagadougou",start:4151978,end:4152126},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Porto-Novo",start:4152126,end:4152361},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Sao_Tome",start:4152361,end:4152615},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Timbuktu",start:4152615,end:4152763},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Tripoli",start:4152763,end:4153388},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Tunis",start:4153388,end:4154077},{filename:"/tmp/pglite/share/postgresql/timezone/Africa/Windhoek",start:4154077,end:4155032},{filename:"/tmp/pglite/share/postgresql/timezone/America/Adak",start:4155032,end:4157388},{filename:"/tmp/pglite/share/postgresql/timezone/America/Anchorage",start:4157388,end:4159759},{filename:"/tmp/pglite/share/postgresql/timezone/America/Anguilla",start:4159759,end:4160005},{filename:"/tmp/pglite/share/postgresql/timezone/America/Antigua",start:4160005,end:4160251},{filename:"/tmp/pglite/share/postgresql/timezone/America/Araguaina",start:4160251,end:4161135},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/Buenos_Aires",start:4161135,end:4162211},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/Catamarca",start:4162211,end:4163287},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/ComodRivadavia",start:4163287,end:4164363},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/Cordoba",start:4164363,end:4165439},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/Jujuy",start:4165439,end:4166487},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/La_Rioja",start:4166487,end:4167577},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/Mendoza",start:4167577,end:4168653},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/Rio_Gallegos",start:4168653,end:4169729},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/Salta",start:4169729,end:4170777},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/San_Juan",start:4170777,end:4171867},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/San_Luis",start:4171867,end:4172969},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/Tucuman",start:4172969,end:4174073},{filename:"/tmp/pglite/share/postgresql/timezone/America/Argentina/Ushuaia",start:4174073,end:4175149},{filename:"/tmp/pglite/share/postgresql/timezone/America/Aruba",start:4175149,end:4175395},{filename:"/tmp/pglite/share/postgresql/timezone/America/Asuncion",start:4175395,end:4177053},{filename:"/tmp/pglite/share/postgresql/timezone/America/Atikokan",start:4177053,end:4177235},{filename:"/tmp/pglite/share/postgresql/timezone/America/Atka",start:4177235,end:4179591},{filename:"/tmp/pglite/share/postgresql/timezone/America/Bahia",start:4179591,end:4180615},{filename:"/tmp/pglite/share/postgresql/timezone/America/Bahia_Banderas",start:4180615,end:4181715},{filename:"/tmp/pglite/share/postgresql/timezone/America/Barbados",start:4181715,end:4182151},{filename:"/tmp/pglite/share/postgresql/timezone/America/Belem",start:4182151,end:4182727},{filename:"/tmp/pglite/share/postgresql/timezone/America/Belize",start:4182727,end:4184341},{filename:"/tmp/pglite/share/postgresql/timezone/America/Blanc-Sablon",start:4184341,end:4184587},{filename:"/tmp/pglite/share/postgresql/timezone/America/Boa_Vista",start:4184587,end:4185219},{filename:"/tmp/pglite/share/postgresql/timezone/America/Bogota",start:4185219,end:4185465},{filename:"/tmp/pglite/share/postgresql/timezone/America/Boise",start:4185465,end:4187875},{filename:"/tmp/pglite/share/postgresql/timezone/America/Buenos_Aires",start:4187875,end:4188951},{filename:"/tmp/pglite/share/postgresql/timezone/America/Cambridge_Bay",start:4188951,end:4191205},{filename:"/tmp/pglite/share/postgresql/timezone/America/Campo_Grande",start:4191205,end:4192649},{filename:"/tmp/pglite/share/postgresql/timezone/America/Cancun",start:4192649,end:4193513},{filename:"/tmp/pglite/share/postgresql/timezone/America/Caracas",start:4193513,end:4193777},{filename:"/tmp/pglite/share/postgresql/timezone/America/Catamarca",start:4193777,end:4194853},{filename:"/tmp/pglite/share/postgresql/timezone/America/Cayenne",start:4194853,end:4195051},{filename:"/tmp/pglite/share/postgresql/timezone/America/Cayman",start:4195051,end:4195233},{filename:"/tmp/pglite/share/postgresql/timezone/America/Chicago",start:4195233,end:4198825},{filename:"/tmp/pglite/share/postgresql/timezone/America/Chihuahua",start:4198825,end:4199927},{filename:"/tmp/pglite/share/postgresql/timezone/America/Ciudad_Juarez",start:4199927,end:4201465},{filename:"/tmp/pglite/share/postgresql/timezone/America/Coral_Harbour",start:4201465,end:4201647},{filename:"/tmp/pglite/share/postgresql/timezone/America/Cordoba",start:4201647,end:4202723},{filename:"/tmp/pglite/share/postgresql/timezone/America/Costa_Rica",start:4202723,end:4203039},{filename:"/tmp/pglite/share/postgresql/timezone/America/Coyhaique",start:4203039,end:4205179},{filename:"/tmp/pglite/share/postgresql/timezone/America/Creston",start:4205179,end:4205539},{filename:"/tmp/pglite/share/postgresql/timezone/America/Cuiaba",start:4205539,end:4206955},{filename:"/tmp/pglite/share/postgresql/timezone/America/Curacao",start:4206955,end:4207201},{filename:"/tmp/pglite/share/postgresql/timezone/America/Danmarkshavn",start:4207201,end:4207899},{filename:"/tmp/pglite/share/postgresql/timezone/America/Dawson",start:4207899,end:4209513},{filename:"/tmp/pglite/share/postgresql/timezone/America/Dawson_Creek",start:4209513,end:4210563},{filename:"/tmp/pglite/share/postgresql/timezone/America/Denver",start:4210563,end:4213023},{filename:"/tmp/pglite/share/postgresql/timezone/America/Detroit",start:4213023,end:4215253},{filename:"/tmp/pglite/share/postgresql/timezone/America/Dominica",start:4215253,end:4215499},{filename:"/tmp/pglite/share/postgresql/timezone/America/Edmonton",start:4215499,end:4217831},{filename:"/tmp/pglite/share/postgresql/timezone/America/Eirunepe",start:4217831,end:4218487},{filename:"/tmp/pglite/share/postgresql/timezone/America/El_Salvador",start:4218487,end:4218711},{filename:"/tmp/pglite/share/postgresql/timezone/America/Ensenada",start:4218711,end:4221169},{filename:"/tmp/pglite/share/postgresql/timezone/America/Fort_Nelson",start:4221169,end:4223409},{filename:"/tmp/pglite/share/postgresql/timezone/America/Fort_Wayne",start:4223409,end:4225091},{filename:"/tmp/pglite/share/postgresql/timezone/America/Fortaleza",start:4225091,end:4225807},{filename:"/tmp/pglite/share/postgresql/timezone/America/Glace_Bay",start:4225807,end:4227999},{filename:"/tmp/pglite/share/postgresql/timezone/America/Godthab",start:4227999,end:4229902},{filename:"/tmp/pglite/share/postgresql/timezone/America/Goose_Bay",start:4229902,end:4233112},{filename:"/tmp/pglite/share/postgresql/timezone/America/Grand_Turk",start:4233112,end:4234946},{filename:"/tmp/pglite/share/postgresql/timezone/America/Grenada",start:4234946,end:4235192},{filename:"/tmp/pglite/share/postgresql/timezone/America/Guadeloupe",start:4235192,end:4235438},{filename:"/tmp/pglite/share/postgresql/timezone/America/Guatemala",start:4235438,end:4235718},{filename:"/tmp/pglite/share/postgresql/timezone/America/Guayaquil",start:4235718,end:4235964},{filename:"/tmp/pglite/share/postgresql/timezone/America/Guyana",start:4235964,end:4236226},{filename:"/tmp/pglite/share/postgresql/timezone/America/Halifax",start:4236226,end:4239650},{filename:"/tmp/pglite/share/postgresql/timezone/America/Havana",start:4239650,end:4242066},{filename:"/tmp/pglite/share/postgresql/timezone/America/Hermosillo",start:4242066,end:4242454},{filename:"/tmp/pglite/share/postgresql/timezone/America/Indiana/Indianapolis",start:4242454,end:4244136},{filename:"/tmp/pglite/share/postgresql/timezone/America/Indiana/Knox",start:4244136,end:4246580},{filename:"/tmp/pglite/share/postgresql/timezone/America/Indiana/Marengo",start:4246580,end:4248318},{filename:"/tmp/pglite/share/postgresql/timezone/America/Indiana/Petersburg",start:4248318,end:4250238},{filename:"/tmp/pglite/share/postgresql/timezone/America/Indiana/Tell_City",start:4250238,end:4251938},{filename:"/tmp/pglite/share/postgresql/timezone/America/Indiana/Vevay",start:4251938,end:4253368},{filename:"/tmp/pglite/share/postgresql/timezone/America/Indiana/Vincennes",start:4253368,end:4255078},{filename:"/tmp/pglite/share/postgresql/timezone/America/Indiana/Winamac",start:4255078,end:4256872},{filename:"/tmp/pglite/share/postgresql/timezone/America/Indianapolis",start:4256872,end:4258554},{filename:"/tmp/pglite/share/postgresql/timezone/America/Inuvik",start:4258554,end:4260628},{filename:"/tmp/pglite/share/postgresql/timezone/America/Iqaluit",start:4260628,end:4262830},{filename:"/tmp/pglite/share/postgresql/timezone/America/Jamaica",start:4262830,end:4263312},{filename:"/tmp/pglite/share/postgresql/timezone/America/Jujuy",start:4263312,end:4264360},{filename:"/tmp/pglite/share/postgresql/timezone/America/Juneau",start:4264360,end:4266713},{filename:"/tmp/pglite/share/postgresql/timezone/America/Kentucky/Louisville",start:4266713,end:4269501},{filename:"/tmp/pglite/share/postgresql/timezone/America/Kentucky/Monticello",start:4269501,end:4271869},{filename:"/tmp/pglite/share/postgresql/timezone/America/Knox_IN",start:4271869,end:4274313},{filename:"/tmp/pglite/share/postgresql/timezone/America/Kralendijk",start:4274313,end:4274559},{filename:"/tmp/pglite/share/postgresql/timezone/America/La_Paz",start:4274559,end:4274791},{filename:"/tmp/pglite/share/postgresql/timezone/America/Lima",start:4274791,end:4275197},{filename:"/tmp/pglite/share/postgresql/timezone/America/Los_Angeles",start:4275197,end:4278049},{filename:"/tmp/pglite/share/postgresql/timezone/America/Louisville",start:4278049,end:4280837},{filename:"/tmp/pglite/share/postgresql/timezone/America/Lower_Princes",start:4280837,end:4281083},{filename:"/tmp/pglite/share/postgresql/timezone/America/Maceio",start:4281083,end:4281827},{filename:"/tmp/pglite/share/postgresql/timezone/America/Managua",start:4281827,end:4282257},{filename:"/tmp/pglite/share/postgresql/timezone/America/Manaus",start:4282257,end:4282861},{filename:"/tmp/pglite/share/postgresql/timezone/America/Marigot",start:4282861,end:4283107},{filename:"/tmp/pglite/share/postgresql/timezone/America/Martinique",start:4283107,end:4283339},{filename:"/tmp/pglite/share/postgresql/timezone/America/Matamoros",start:4283339,end:4284757},{filename:"/tmp/pglite/share/postgresql/timezone/America/Mazatlan",start:4284757,end:4285817},{filename:"/tmp/pglite/share/postgresql/timezone/America/Mendoza",start:4285817,end:4286893},{filename:"/tmp/pglite/share/postgresql/timezone/America/Menominee",start:4286893,end:4289167},{filename:"/tmp/pglite/share/postgresql/timezone/America/Merida",start:4289167,end:4290171},{filename:"/tmp/pglite/share/postgresql/timezone/America/Metlakatla",start:4290171,end:4291594},{filename:"/tmp/pglite/share/postgresql/timezone/America/Mexico_City",start:4291594,end:4292816},{filename:"/tmp/pglite/share/postgresql/timezone/America/Miquelon",start:4292816,end:4294482},{filename:"/tmp/pglite/share/postgresql/timezone/America/Moncton",start:4294482,end:4297636},{filename:"/tmp/pglite/share/postgresql/timezone/America/Monterrey",start:4297636,end:4298750},{filename:"/tmp/pglite/share/postgresql/timezone/America/Montevideo",start:4298750,end:4300260},{filename:"/tmp/pglite/share/postgresql/timezone/America/Montreal",start:4300260,end:4303754},{filename:"/tmp/pglite/share/postgresql/timezone/America/Montserrat",start:4303754,end:4304e3},{filename:"/tmp/pglite/share/postgresql/timezone/America/Nassau",start:4304e3,end:4307494},{filename:"/tmp/pglite/share/postgresql/timezone/America/New_York",start:4307494,end:4311046},{filename:"/tmp/pglite/share/postgresql/timezone/America/Nipigon",start:4311046,end:4314540},{filename:"/tmp/pglite/share/postgresql/timezone/America/Nome",start:4314540,end:4316907},{filename:"/tmp/pglite/share/postgresql/timezone/America/Noronha",start:4316907,end:4317623},{filename:"/tmp/pglite/share/postgresql/timezone/America/North_Dakota/Beulah",start:4317623,end:4320019},{filename:"/tmp/pglite/share/postgresql/timezone/America/North_Dakota/Center",start:4320019,end:4322415},{filename:"/tmp/pglite/share/postgresql/timezone/America/North_Dakota/New_Salem",start:4322415,end:4324811},{filename:"/tmp/pglite/share/postgresql/timezone/America/Nuuk",start:4324811,end:4326714},{filename:"/tmp/pglite/share/postgresql/timezone/America/Ojinaga",start:4326714,end:4328238},{filename:"/tmp/pglite/share/postgresql/timezone/America/Panama",start:4328238,end:4328420},{filename:"/tmp/pglite/share/postgresql/timezone/America/Pangnirtung",start:4328420,end:4330622},{filename:"/tmp/pglite/share/postgresql/timezone/America/Paramaribo",start:4330622,end:4330884},{filename:"/tmp/pglite/share/postgresql/timezone/America/Phoenix",start:4330884,end:4331244},{filename:"/tmp/pglite/share/postgresql/timezone/America/Port-au-Prince",start:4331244,end:4332678},{filename:"/tmp/pglite/share/postgresql/timezone/America/Port_of_Spain",start:4332678,end:4332924},{filename:"/tmp/pglite/share/postgresql/timezone/America/Porto_Acre",start:4332924,end:4333552},{filename:"/tmp/pglite/share/postgresql/timezone/America/Porto_Velho",start:4333552,end:4334128},{filename:"/tmp/pglite/share/postgresql/timezone/America/Puerto_Rico",start:4334128,end:4334374},{filename:"/tmp/pglite/share/postgresql/timezone/America/Punta_Arenas",start:4334374,end:4336290},{filename:"/tmp/pglite/share/postgresql/timezone/America/Rainy_River",start:4336290,end:4339158},{filename:"/tmp/pglite/share/postgresql/timezone/America/Rankin_Inlet",start:4339158,end:4341224},{filename:"/tmp/pglite/share/postgresql/timezone/America/Recife",start:4341224,end:4341940},{filename:"/tmp/pglite/share/postgresql/timezone/America/Regina",start:4341940,end:4342920},{filename:"/tmp/pglite/share/postgresql/timezone/America/Resolute",start:4342920,end:4344986},{filename:"/tmp/pglite/share/postgresql/timezone/America/Rio_Branco",start:4344986,end:4345614},{filename:"/tmp/pglite/share/postgresql/timezone/America/Rosario",start:4345614,end:4346690},{filename:"/tmp/pglite/share/postgresql/timezone/America/Santa_Isabel",start:4346690,end:4349148},{filename:"/tmp/pglite/share/postgresql/timezone/America/Santarem",start:4349148,end:4349750},{filename:"/tmp/pglite/share/postgresql/timezone/America/Santiago",start:4349750,end:4352279},{filename:"/tmp/pglite/share/postgresql/timezone/America/Santo_Domingo",start:4352279,end:4352737},{filename:"/tmp/pglite/share/postgresql/timezone/America/Sao_Paulo",start:4352737,end:4354181},{filename:"/tmp/pglite/share/postgresql/timezone/America/Scoresbysund",start:4354181,end:4356130},{filename:"/tmp/pglite/share/postgresql/timezone/America/Shiprock",start:4356130,end:4358590},{filename:"/tmp/pglite/share/postgresql/timezone/America/Sitka",start:4358590,end:4360919},{filename:"/tmp/pglite/share/postgresql/timezone/America/St_Barthelemy",start:4360919,end:4361165},{filename:"/tmp/pglite/share/postgresql/timezone/America/St_Johns",start:4361165,end:4364820},{filename:"/tmp/pglite/share/postgresql/timezone/America/St_Kitts",start:4364820,end:4365066},{filename:"/tmp/pglite/share/postgresql/timezone/America/St_Lucia",start:4365066,end:4365312},{filename:"/tmp/pglite/share/postgresql/timezone/America/St_Thomas",start:4365312,end:4365558},{filename:"/tmp/pglite/share/postgresql/timezone/America/St_Vincent",start:4365558,end:4365804},{filename:"/tmp/pglite/share/postgresql/timezone/America/Swift_Current",start:4365804,end:4366364},{filename:"/tmp/pglite/share/postgresql/timezone/America/Tegucigalpa",start:4366364,end:4366616},{filename:"/tmp/pglite/share/postgresql/timezone/America/Thule",start:4366616,end:4368118},{filename:"/tmp/pglite/share/postgresql/timezone/America/Thunder_Bay",start:4368118,end:4371612},{filename:"/tmp/pglite/share/postgresql/timezone/America/Tijuana",start:4371612,end:4374070},{filename:"/tmp/pglite/share/postgresql/timezone/America/Toronto",start:4374070,end:4377564},{filename:"/tmp/pglite/share/postgresql/timezone/America/Tortola",start:4377564,end:4377810},{filename:"/tmp/pglite/share/postgresql/timezone/America/Vancouver",start:4377810,end:4380702},{filename:"/tmp/pglite/share/postgresql/timezone/America/Virgin",start:4380702,end:4380948},{filename:"/tmp/pglite/share/postgresql/timezone/America/Whitehorse",start:4380948,end:4382562},{filename:"/tmp/pglite/share/postgresql/timezone/America/Winnipeg",start:4382562,end:4385430},{filename:"/tmp/pglite/share/postgresql/timezone/America/Yakutat",start:4385430,end:4387735},{filename:"/tmp/pglite/share/postgresql/timezone/America/Yellowknife",start:4387735,end:4390067},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/Casey",start:4390067,end:4390504},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/Davis",start:4390504,end:4390801},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/DumontDUrville",start:4390801,end:4390987},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/Macquarie",start:4390987,end:4393247},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/Mawson",start:4393247,end:4393446},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/McMurdo",start:4393446,end:4395883},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/Palmer",start:4395883,end:4397301},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/Rothera",start:4397301,end:4397465},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/South_Pole",start:4397465,end:4399902},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/Syowa",start:4399902,end:4400067},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/Troll",start:4400067,end:4401229},{filename:"/tmp/pglite/share/postgresql/timezone/Antarctica/Vostok",start:4401229,end:4401456},{filename:"/tmp/pglite/share/postgresql/timezone/Arctic/Longyearbyen",start:4401456,end:4403754},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Aden",start:4403754,end:4403919},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Almaty",start:4403919,end:4404916},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Amman",start:4404916,end:4406363},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Anadyr",start:4406363,end:4407551},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Aqtau",start:4407551,end:4408534},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Aqtobe",start:4408534,end:4409545},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Ashgabat",start:4409545,end:4410164},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Ashkhabad",start:4410164,end:4410783},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Atyrau",start:4410783,end:4411774},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Baghdad",start:4411774,end:4412757},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Bahrain",start:4412757,end:4412956},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Baku",start:4412956,end:4414183},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Bangkok",start:4414183,end:4414382},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Barnaul",start:4414382,end:4415603},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Beirut",start:4415603,end:4417757},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Bishkek",start:4417757,end:4418740},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Brunei",start:4418740,end:4419223},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Calcutta",start:4419223,end:4419508},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Chita",start:4419508,end:4420729},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Choibalsan",start:4420729,end:4421620},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Chongqing",start:4421620,end:4422181},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Chungking",start:4422181,end:4422742},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Colombo",start:4422742,end:4423114},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Dacca",start:4423114,end:4423451},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Damascus",start:4423451,end:4425338},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Dhaka",start:4425338,end:4425675},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Dili",start:4425675,end:4425946},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Dubai",start:4425946,end:4426111},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Dushanbe",start:4426111,end:4426702},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Famagusta",start:4426702,end:4428730},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Gaza",start:4428730,end:4432574},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Harbin",start:4432574,end:4433135},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Hebron",start:4433135,end:4437007},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Ho_Chi_Minh",start:4437007,end:4437358},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Hong_Kong",start:4437358,end:4438591},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Hovd",start:4438591,end:4439482},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Irkutsk",start:4439482,end:4440725},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Istanbul",start:4440725,end:4442672},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Jakarta",start:4442672,end:4443055},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Jayapura",start:4443055,end:4443276},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Jerusalem",start:4443276,end:4445664},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Kabul",start:4445664,end:4445872},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Kamchatka",start:4445872,end:4447038},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Karachi",start:4447038,end:4447417},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Kashgar",start:4447417,end:4447582},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Kathmandu",start:4447582,end:4447794},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Katmandu",start:4447794,end:4448006},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Khandyga",start:4448006,end:4449277},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Kolkata",start:4449277,end:4449562},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Krasnoyarsk",start:4449562,end:4450769},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Kuala_Lumpur",start:4450769,end:4451184},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Kuching",start:4451184,end:4451667},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Kuwait",start:4451667,end:4451832},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Macao",start:4451832,end:4453059},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Macau",start:4453059,end:4454286},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Magadan",start:4454286,end:4455508},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Makassar",start:4455508,end:4455762},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Manila",start:4455762,end:4456184},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Muscat",start:4456184,end:4456349},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Nicosia",start:4456349,end:4458351},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Novokuznetsk",start:4458351,end:4459516},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Novosibirsk",start:4459516,end:4460737},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Omsk",start:4460737,end:4461944},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Oral",start:4461944,end:4462949},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Phnom_Penh",start:4462949,end:4463148},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Pontianak",start:4463148,end:4463501},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Pyongyang",start:4463501,end:4463738},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Qatar",start:4463738,end:4463937},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Qostanay",start:4463937,end:4464976},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Qyzylorda",start:4464976,end:4466001},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Rangoon",start:4466001,end:4466269},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Riyadh",start:4466269,end:4466434},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Saigon",start:4466434,end:4466785},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Sakhalin",start:4466785,end:4467987},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Samarkand",start:4467987,end:4468564},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Seoul",start:4468564,end:4469181},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Shanghai",start:4469181,end:4469742},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Singapore",start:4469742,end:4470157},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Srednekolymsk",start:4470157,end:4471365},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Taipei",start:4471365,end:4472126},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Tashkent",start:4472126,end:4472717},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Tbilisi",start:4472717,end:4473752},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Tehran",start:4473752,end:4475014},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Tel_Aviv",start:4475014,end:4477402},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Thimbu",start:4477402,end:4477605},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Thimphu",start:4477605,end:4477808},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Tokyo",start:4477808,end:4478117},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Tomsk",start:4478117,end:4479338},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Ujung_Pandang",start:4479338,end:4479592},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Ulaanbaatar",start:4479592,end:4480483},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Ulan_Bator",start:4480483,end:4481374},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Urumqi",start:4481374,end:4481539},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Ust-Nera",start:4481539,end:4482791},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Vientiane",start:4482791,end:4482990},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Vladivostok",start:4482990,end:4484198},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Yakutsk",start:4484198,end:4485405},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Yangon",start:4485405,end:4485673},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Yekaterinburg",start:4485673,end:4486916},{filename:"/tmp/pglite/share/postgresql/timezone/Asia/Yerevan",start:4486916,end:4488067},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Azores",start:4488067,end:4491523},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Bermuda",start:4491523,end:4493919},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Canary",start:4493919,end:4495816},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Cape_Verde",start:4495816,end:4496086},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Faeroe",start:4496086,end:4497901},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Faroe",start:4497901,end:4499716},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Jan_Mayen",start:4499716,end:4502014},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Madeira",start:4502014,end:4505391},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Reykjavik",start:4505391,end:4505539},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/South_Georgia",start:4505539,end:4505703},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/St_Helena",start:4505703,end:4505851},{filename:"/tmp/pglite/share/postgresql/timezone/Atlantic/Stanley",start:4505851,end:4507065},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/ACT",start:4507065,end:4509255},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Adelaide",start:4509255,end:4511463},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Brisbane",start:4511463,end:4511882},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Broken_Hill",start:4511882,end:4514111},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Canberra",start:4514111,end:4516301},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Currie",start:4516301,end:4518659},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Darwin",start:4518659,end:4518984},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Eucla",start:4518984,end:4519454},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Hobart",start:4519454,end:4521812},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/LHI",start:4521812,end:4523672},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Lindeman",start:4523672,end:4524147},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Lord_Howe",start:4524147,end:4526007},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Melbourne",start:4526007,end:4528197},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/NSW",start:4528197,end:4530387},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/North",start:4530387,end:4530712},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Perth",start:4530712,end:4531158},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Queensland",start:4531158,end:4531577},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/South",start:4531577,end:4533785},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Sydney",start:4533785,end:4535975},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Tasmania",start:4535975,end:4538333},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Victoria",start:4538333,end:4540523},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/West",start:4540523,end:4540969},{filename:"/tmp/pglite/share/postgresql/timezone/Australia/Yancowinna",start:4540969,end:4543198},{filename:"/tmp/pglite/share/postgresql/timezone/Brazil/Acre",start:4543198,end:4543826},{filename:"/tmp/pglite/share/postgresql/timezone/Brazil/DeNoronha",start:4543826,end:4544542},{filename:"/tmp/pglite/share/postgresql/timezone/Brazil/East",start:4544542,end:4545986},{filename:"/tmp/pglite/share/postgresql/timezone/Brazil/West",start:4545986,end:4546590},{filename:"/tmp/pglite/share/postgresql/timezone/CET",start:4546590,end:4549523},{filename:"/tmp/pglite/share/postgresql/timezone/CST6CDT",start:4549523,end:4553115},{filename:"/tmp/pglite/share/postgresql/timezone/Canada/Atlantic",start:4553115,end:4556539},{filename:"/tmp/pglite/share/postgresql/timezone/Canada/Central",start:4556539,end:4559407},{filename:"/tmp/pglite/share/postgresql/timezone/Canada/Eastern",start:4559407,end:4562901},{filename:"/tmp/pglite/share/postgresql/timezone/Canada/Mountain",start:4562901,end:4565233},{filename:"/tmp/pglite/share/postgresql/timezone/Canada/Newfoundland",start:4565233,end:4568888},{filename:"/tmp/pglite/share/postgresql/timezone/Canada/Pacific",start:4568888,end:4571780},{filename:"/tmp/pglite/share/postgresql/timezone/Canada/Saskatchewan",start:4571780,end:4572760},{filename:"/tmp/pglite/share/postgresql/timezone/Canada/Yukon",start:4572760,end:4574374},{filename:"/tmp/pglite/share/postgresql/timezone/Chile/Continental",start:4574374,end:4576903},{filename:"/tmp/pglite/share/postgresql/timezone/Chile/EasterIsland",start:4576903,end:4579136},{filename:"/tmp/pglite/share/postgresql/timezone/Cuba",start:4579136,end:4581552},{filename:"/tmp/pglite/share/postgresql/timezone/EET",start:4581552,end:4583814},{filename:"/tmp/pglite/share/postgresql/timezone/EST",start:4583814,end:4583996},{filename:"/tmp/pglite/share/postgresql/timezone/EST5EDT",start:4583996,end:4587548},{filename:"/tmp/pglite/share/postgresql/timezone/Egypt",start:4587548,end:4589947},{filename:"/tmp/pglite/share/postgresql/timezone/Eire",start:4589947,end:4593439},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT",start:4593439,end:4593553},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+0",start:4593553,end:4593667},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+1",start:4593667,end:4593783},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+10",start:4593783,end:4593900},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+11",start:4593900,end:4594017},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+12",start:4594017,end:4594134},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+2",start:4594134,end:4594250},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+3",start:4594250,end:4594366},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+4",start:4594366,end:4594482},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+5",start:4594482,end:4594598},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+6",start:4594598,end:4594714},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+7",start:4594714,end:4594830},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+8",start:4594830,end:4594946},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT+9",start:4594946,end:4595062},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-0",start:4595062,end:4595176},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-1",start:4595176,end:4595293},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-10",start:4595293,end:4595411},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-11",start:4595411,end:4595529},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-12",start:4595529,end:4595647},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-13",start:4595647,end:4595765},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-14",start:4595765,end:4595883},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-2",start:4595883,end:4596e3},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-3",start:4596e3,end:4596117},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-4",start:4596117,end:4596234},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-5",start:4596234,end:4596351},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-6",start:4596351,end:4596468},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-7",start:4596468,end:4596585},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-8",start:4596585,end:4596702},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT-9",start:4596702,end:4596819},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/GMT0",start:4596819,end:4596933},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/Greenwich",start:4596933,end:4597047},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/UCT",start:4597047,end:4597161},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/UTC",start:4597161,end:4597275},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/Universal",start:4597275,end:4597389},{filename:"/tmp/pglite/share/postgresql/timezone/Etc/Zulu",start:4597389,end:4597503},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Amsterdam",start:4597503,end:4600436},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Andorra",start:4600436,end:4602178},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Astrakhan",start:4602178,end:4603343},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Athens",start:4603343,end:4605605},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Belfast",start:4605605,end:4609269},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Belgrade",start:4609269,end:4611189},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Berlin",start:4611189,end:4613487},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Bratislava",start:4613487,end:4615788},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Brussels",start:4615788,end:4618721},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Bucharest",start:4618721,end:4620905},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Budapest",start:4620905,end:4623273},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Busingen",start:4623273,end:4625182},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Chisinau",start:4625182,end:4627572},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Copenhagen",start:4627572,end:4629870},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Dublin",start:4629870,end:4633362},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Gibraltar",start:4633362,end:4636430},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Guernsey",start:4636430,end:4640094},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Helsinki",start:4640094,end:4641994},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Isle_of_Man",start:4641994,end:4645658},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Istanbul",start:4645658,end:4647605},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Jersey",start:4647605,end:4651269},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Kaliningrad",start:4651269,end:4652762},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Kiev",start:4652762,end:4654882},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Kirov",start:4654882,end:4656067},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Kyiv",start:4656067,end:4658187},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Lisbon",start:4658187,end:4661714},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Ljubljana",start:4661714,end:4663634},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/London",start:4663634,end:4667298},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Luxembourg",start:4667298,end:4670231},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Madrid",start:4670231,end:4672845},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Malta",start:4672845,end:4675465},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Mariehamn",start:4675465,end:4677365},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Minsk",start:4677365,end:4678686},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Monaco",start:4678686,end:4681648},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Moscow",start:4681648,end:4683183},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Nicosia",start:4683183,end:4685185},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Oslo",start:4685185,end:4687483},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Paris",start:4687483,end:4690445},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Podgorica",start:4690445,end:4692365},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Prague",start:4692365,end:4694666},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Riga",start:4694666,end:4696864},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Rome",start:4696864,end:4699505},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Samara",start:4699505,end:4700720},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/San_Marino",start:4700720,end:4703361},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Sarajevo",start:4703361,end:4705281},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Saratov",start:4705281,end:4706464},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Simferopol",start:4706464,end:4707933},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Skopje",start:4707933,end:4709853},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Sofia",start:4709853,end:4711930},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Stockholm",start:4711930,end:4714228},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Tallinn",start:4714228,end:4716376},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Tirane",start:4716376,end:4718460},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Tiraspol",start:4718460,end:4720850},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Ulyanovsk",start:4720850,end:4722117},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Uzhgorod",start:4722117,end:4724237},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Vaduz",start:4724237,end:4726146},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Vatican",start:4726146,end:4728787},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Vienna",start:4728787,end:4730987},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Vilnius",start:4730987,end:4733149},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Volgograd",start:4733149,end:4734342},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Warsaw",start:4734342,end:4736996},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Zagreb",start:4736996,end:4738916},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Zaporozhye",start:4738916,end:4741036},{filename:"/tmp/pglite/share/postgresql/timezone/Europe/Zurich",start:4741036,end:4742945},{filename:"/tmp/pglite/share/postgresql/timezone/Factory",start:4742945,end:4743061},{filename:"/tmp/pglite/share/postgresql/timezone/GB",start:4743061,end:4746725},{filename:"/tmp/pglite/share/postgresql/timezone/GB-Eire",start:4746725,end:4750389},{filename:"/tmp/pglite/share/postgresql/timezone/GMT",start:4750389,end:4750503},{filename:"/tmp/pglite/share/postgresql/timezone/GMT+0",start:4750503,end:4750617},{filename:"/tmp/pglite/share/postgresql/timezone/GMT-0",start:4750617,end:4750731},{filename:"/tmp/pglite/share/postgresql/timezone/GMT0",start:4750731,end:4750845},{filename:"/tmp/pglite/share/postgresql/timezone/Greenwich",start:4750845,end:4750959},{filename:"/tmp/pglite/share/postgresql/timezone/HST",start:4750959,end:4751288},{filename:"/tmp/pglite/share/postgresql/timezone/Hongkong",start:4751288,end:4752521},{filename:"/tmp/pglite/share/postgresql/timezone/Iceland",start:4752521,end:4752669},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Antananarivo",start:4752669,end:4752934},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Chagos",start:4752934,end:4753133},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Christmas",start:4753133,end:4753332},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Cocos",start:4753332,end:4753600},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Comoro",start:4753600,end:4753865},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Kerguelen",start:4753865,end:4754064},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Mahe",start:4754064,end:4754229},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Maldives",start:4754229,end:4754428},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Mauritius",start:4754428,end:4754669},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Mayotte",start:4754669,end:4754934},{filename:"/tmp/pglite/share/postgresql/timezone/Indian/Reunion",start:4754934,end:4755099},{filename:"/tmp/pglite/share/postgresql/timezone/Iran",start:4755099,end:4756361},{filename:"/tmp/pglite/share/postgresql/timezone/Israel",start:4756361,end:4758749},{filename:"/tmp/pglite/share/postgresql/timezone/Jamaica",start:4758749,end:4759231},{filename:"/tmp/pglite/share/postgresql/timezone/Japan",start:4759231,end:4759540},{filename:"/tmp/pglite/share/postgresql/timezone/Kwajalein",start:4759540,end:4759856},{filename:"/tmp/pglite/share/postgresql/timezone/Libya",start:4759856,end:4760481},{filename:"/tmp/pglite/share/postgresql/timezone/MET",start:4760481,end:4763414},{filename:"/tmp/pglite/share/postgresql/timezone/MST",start:4763414,end:4763774},{filename:"/tmp/pglite/share/postgresql/timezone/MST7MDT",start:4763774,end:4766234},{filename:"/tmp/pglite/share/postgresql/timezone/Mexico/BajaNorte",start:4766234,end:4768692},{filename:"/tmp/pglite/share/postgresql/timezone/Mexico/BajaSur",start:4768692,end:4769752},{filename:"/tmp/pglite/share/postgresql/timezone/Mexico/General",start:4769752,end:4770974},{filename:"/tmp/pglite/share/postgresql/timezone/NZ",start:4770974,end:4773411},{filename:"/tmp/pglite/share/postgresql/timezone/NZ-CHAT",start:4773411,end:4775479},{filename:"/tmp/pglite/share/postgresql/timezone/Navajo",start:4775479,end:4777939},{filename:"/tmp/pglite/share/postgresql/timezone/PRC",start:4777939,end:4778500},{filename:"/tmp/pglite/share/postgresql/timezone/PST8PDT",start:4778500,end:4781352},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Apia",start:4781352,end:4781964},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Auckland",start:4781964,end:4784401},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Bougainville",start:4784401,end:4784669},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Chatham",start:4784669,end:4786737},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Chuuk",start:4786737,end:4786923},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Easter",start:4786923,end:4789156},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Efate",start:4789156,end:4789694},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Enderbury",start:4789694,end:4789928},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Fakaofo",start:4789928,end:4790128},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Fiji",start:4790128,end:4790706},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Funafuti",start:4790706,end:4790872},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Galapagos",start:4790872,end:4791110},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Gambier",start:4791110,end:4791274},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Guadalcanal",start:4791274,end:4791440},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Guam",start:4791440,end:4791934},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Honolulu",start:4791934,end:4792263},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Johnston",start:4792263,end:4792592},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Kanton",start:4792592,end:4792826},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Kiritimati",start:4792826,end:4793064},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Kosrae",start:4793064,end:4793415},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Kwajalein",start:4793415,end:4793731},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Majuro",start:4793731,end:4793897},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Marquesas",start:4793897,end:4794070},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Midway",start:4794070,end:4794245},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Nauru",start:4794245,end:4794497},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Niue",start:4794497,end:4794700},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Norfolk",start:4794700,end:4795580},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Noumea",start:4795580,end:4795884},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Pago_Pago",start:4795884,end:4796059},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Palau",start:4796059,end:4796239},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Pitcairn",start:4796239,end:4796441},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Pohnpei",start:4796441,end:4796607},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Ponape",start:4796607,end:4796773},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Port_Moresby",start:4796773,end:4796959},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Rarotonga",start:4796959,end:4797562},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Saipan",start:4797562,end:4798056},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Samoa",start:4798056,end:4798231},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Tahiti",start:4798231,end:4798396},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Tarawa",start:4798396,end:4798562},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Tongatapu",start:4798562,end:4798934},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Truk",start:4798934,end:4799120},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Wake",start:4799120,end:4799286},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Wallis",start:4799286,end:4799452},{filename:"/tmp/pglite/share/postgresql/timezone/Pacific/Yap",start:4799452,end:4799638},{filename:"/tmp/pglite/share/postgresql/timezone/Poland",start:4799638,end:4802292},{filename:"/tmp/pglite/share/postgresql/timezone/Portugal",start:4802292,end:4805819},{filename:"/tmp/pglite/share/postgresql/timezone/ROC",start:4805819,end:4806580},{filename:"/tmp/pglite/share/postgresql/timezone/ROK",start:4806580,end:4807197},{filename:"/tmp/pglite/share/postgresql/timezone/Singapore",start:4807197,end:4807612},{filename:"/tmp/pglite/share/postgresql/timezone/Turkey",start:4807612,end:4809559},{filename:"/tmp/pglite/share/postgresql/timezone/UCT",start:4809559,end:4809673},{filename:"/tmp/pglite/share/postgresql/timezone/US/Alaska",start:4809673,end:4812044},{filename:"/tmp/pglite/share/postgresql/timezone/US/Aleutian",start:4812044,end:4814400},{filename:"/tmp/pglite/share/postgresql/timezone/US/Arizona",start:4814400,end:4814760},{filename:"/tmp/pglite/share/postgresql/timezone/US/Central",start:4814760,end:4818352},{filename:"/tmp/pglite/share/postgresql/timezone/US/East-Indiana",start:4818352,end:4820034},{filename:"/tmp/pglite/share/postgresql/timezone/US/Eastern",start:4820034,end:4823586},{filename:"/tmp/pglite/share/postgresql/timezone/US/Hawaii",start:4823586,end:4823915},{filename:"/tmp/pglite/share/postgresql/timezone/US/Indiana-Starke",start:4823915,end:4826359},{filename:"/tmp/pglite/share/postgresql/timezone/US/Michigan",start:4826359,end:4828589},{filename:"/tmp/pglite/share/postgresql/timezone/US/Mountain",start:4828589,end:4831049},{filename:"/tmp/pglite/share/postgresql/timezone/US/Pacific",start:4831049,end:4833901},{filename:"/tmp/pglite/share/postgresql/timezone/US/Samoa",start:4833901,end:4834076},{filename:"/tmp/pglite/share/postgresql/timezone/UTC",start:4834076,end:4834190},{filename:"/tmp/pglite/share/postgresql/timezone/Universal",start:4834190,end:4834304},{filename:"/tmp/pglite/share/postgresql/timezone/W-SU",start:4834304,end:4835839},{filename:"/tmp/pglite/share/postgresql/timezone/WET",start:4835839,end:4839366},{filename:"/tmp/pglite/share/postgresql/timezone/Zulu",start:4839366,end:4839480},{filename:"/tmp/pglite/share/postgresql/timezonesets/Africa.txt",start:4839480,end:4846453},{filename:"/tmp/pglite/share/postgresql/timezonesets/America.txt",start:4846453,end:4857460},{filename:"/tmp/pglite/share/postgresql/timezonesets/Antarctica.txt",start:4857460,end:4858594},{filename:"/tmp/pglite/share/postgresql/timezonesets/Asia.txt",start:4858594,end:4866905},{filename:"/tmp/pglite/share/postgresql/timezonesets/Atlantic.txt",start:4866905,end:4870438},{filename:"/tmp/pglite/share/postgresql/timezonesets/Australia",start:4870438,end:4871573},{filename:"/tmp/pglite/share/postgresql/timezonesets/Australia.txt",start:4871573,end:4874957},{filename:"/tmp/pglite/share/postgresql/timezonesets/Default",start:4874957,end:4902171},{filename:"/tmp/pglite/share/postgresql/timezonesets/Etc.txt",start:4902171,end:4903421},{filename:"/tmp/pglite/share/postgresql/timezonesets/Europe.txt",start:4903421,end:4912167},{filename:"/tmp/pglite/share/postgresql/timezonesets/India",start:4912167,end:4912760},{filename:"/tmp/pglite/share/postgresql/timezonesets/Indian.txt",start:4912760,end:4914021},{filename:"/tmp/pglite/share/postgresql/timezonesets/Pacific.txt",start:4914021,end:4917789},{filename:"/tmp/pglite/share/postgresql/tsearch_data/danish.stop",start:4917789,end:4918213},{filename:"/tmp/pglite/share/postgresql/tsearch_data/dutch.stop",start:4918213,end:4918666},{filename:"/tmp/pglite/share/postgresql/tsearch_data/english.stop",start:4918666,end:4919288},{filename:"/tmp/pglite/share/postgresql/tsearch_data/finnish.stop",start:4919288,end:4920867},{filename:"/tmp/pglite/share/postgresql/tsearch_data/french.stop",start:4920867,end:4921672},{filename:"/tmp/pglite/share/postgresql/tsearch_data/german.stop",start:4921672,end:4923021},{filename:"/tmp/pglite/share/postgresql/tsearch_data/hungarian.stop",start:4923021,end:4924248},{filename:"/tmp/pglite/share/postgresql/tsearch_data/hunspell_sample.affix",start:4924248,end:4924491},{filename:"/tmp/pglite/share/postgresql/tsearch_data/hunspell_sample_long.affix",start:4924491,end:4925124},{filename:"/tmp/pglite/share/postgresql/tsearch_data/hunspell_sample_long.dict",start:4925124,end:4925222},{filename:"/tmp/pglite/share/postgresql/tsearch_data/hunspell_sample_num.affix",start:4925222,end:4925684},{filename:"/tmp/pglite/share/postgresql/tsearch_data/hunspell_sample_num.dict",start:4925684,end:4925813},{filename:"/tmp/pglite/share/postgresql/tsearch_data/ispell_sample.affix",start:4925813,end:4926278},{filename:"/tmp/pglite/share/postgresql/tsearch_data/ispell_sample.dict",start:4926278,end:4926359},{filename:"/tmp/pglite/share/postgresql/tsearch_data/italian.stop",start:4926359,end:4928013},{filename:"/tmp/pglite/share/postgresql/tsearch_data/nepali.stop",start:4928013,end:4932274},{filename:"/tmp/pglite/share/postgresql/tsearch_data/norwegian.stop",start:4932274,end:4933125},{filename:"/tmp/pglite/share/postgresql/tsearch_data/portuguese.stop",start:4933125,end:4934392},{filename:"/tmp/pglite/share/postgresql/tsearch_data/russian.stop",start:4934392,end:4935627},{filename:"/tmp/pglite/share/postgresql/tsearch_data/spanish.stop",start:4935627,end:4937805},{filename:"/tmp/pglite/share/postgresql/tsearch_data/swedish.stop",start:4937805,end:4938364},{filename:"/tmp/pglite/share/postgresql/tsearch_data/synonym_sample.syn",start:4938364,end:4938437},{filename:"/tmp/pglite/share/postgresql/tsearch_data/thesaurus_sample.ths",start:4938437,end:4938910},{filename:"/tmp/pglite/share/postgresql/tsearch_data/turkish.stop",start:4938910,end:4939170}],remote_package_size:4939170})})();var moduleOverrides=Object.assign({},Module),arguments_=[],thisProgram="./this.program",quit_=(e,r)=>{throw r},scriptDirectory="";function locateFile(e){return Module.locateFile?Module.locateFile(e,scriptDirectory):scriptDirectory+e}var readAsync,readBinary;if(ENVIRONMENT_IS_NODE){var fs=require("fs"),nodePath=require("path");import.meta.url.startsWith("data:")||(scriptDirectory=nodePath.dirname(require("url").fileURLToPath(import.meta.url))+"/"),readBinary=e=>{e=isFileURI(e)?new URL(e):e;var r=fs.readFileSync(e);return r},readAsync=async(e,r=!0)=>{e=isFileURI(e)?new URL(e):e;var M=fs.readFileSync(e,r?void 0:"utf8");return M},!Module.thisProgram&&process.argv.length>1&&(thisProgram=process.argv[1].replace(/\\/g,"/")),arguments_=process.argv.slice(2),quit_=(e,r)=>{throw process.exitCode=e,r}}else(ENVIRONMENT_IS_WEB||ENVIRONMENT_IS_WORKER)&&(ENVIRONMENT_IS_WORKER?scriptDirectory=self.location.href:typeof document<"u"&&document.currentScript&&(scriptDirectory=document.currentScript.src),_scriptName&&(scriptDirectory=_scriptName),scriptDirectory.startsWith("blob:")?scriptDirectory="":scriptDirectory=scriptDirectory.substr(0,scriptDirectory.replace(/[?#].*/,"").lastIndexOf("/")+1),ENVIRONMENT_IS_WORKER&&(readBinary=e=>{var r=new XMLHttpRequest;return r.open("GET",e,!1),r.responseType="arraybuffer",r.send(null),new Uint8Array(r.response)}),readAsync=async e=>{var r=await fetch(e,{credentials:"same-origin"});if(r.ok)return r.arrayBuffer();throw new Error(r.status+" : "+r.url)});var out=Module.print||console.log.bind(console),err=Module.printErr||console.error.bind(console);Object.assign(Module,moduleOverrides),moduleOverrides=null,Module.arguments&&(arguments_=Module.arguments),Module.thisProgram&&(thisProgram=Module.thisProgram);var dynamicLibraries=Module.dynamicLibraries||[],wasmBinary=Module.wasmBinary,wasmMemory,ABORT=!1,EXITSTATUS;function assert(e,r){e||abort(r)}var HEAP8,HEAPU8,HEAP16,HEAPU16,HEAP32,HEAPU32,HEAPF32,HEAP64,HEAPF64;function updateMemoryViews(){var e=wasmMemory.buffer;Module.HEAP8=HEAP8=new Int8Array(e),Module.HEAP16=HEAP16=new Int16Array(e),Module.HEAPU8=HEAPU8=new Uint8Array(e),Module.HEAPU16=HEAPU16=new Uint16Array(e),Module.HEAP32=HEAP32=new Int32Array(e),Module.HEAPU32=HEAPU32=new Uint32Array(e),Module.HEAPF32=HEAPF32=new Float32Array(e),Module.HEAPF64=HEAPF64=new Float64Array(e),Module.HEAP64=HEAP64=new BigInt64Array(e),Module.HEAPU64=new BigUint64Array(e)}if(Module.wasmMemory)wasmMemory=Module.wasmMemory;else{var INITIAL_MEMORY=Module.INITIAL_MEMORY||16777216;wasmMemory=new WebAssembly.Memory({initial:INITIAL_MEMORY/65536,maximum:32768})}updateMemoryViews();var __ATPRERUN__=[],__ATINIT__=[],__ATMAIN__=[],__ATPOSTRUN__=[],__RELOC_FUNCS__=[],runtimeInitialized=!1;function preRun(){if(Module.preRun)for(typeof Module.preRun=="function"&&(Module.preRun=[Module.preRun]);Module.preRun.length;)addOnPreRun(Module.preRun.shift());callRuntimeCallbacks(__ATPRERUN__)}function initRuntime(){runtimeInitialized=!0,callRuntimeCallbacks(__RELOC_FUNCS__),!Module.noFSInit&&!FS.initialized&&FS.init(),FS.ignorePermissions=!1,SOCKFS.root=FS.mount(SOCKFS,{},null),PIPEFS.root=FS.mount(PIPEFS,{},null),callRuntimeCallbacks(__ATINIT__)}function preMain(){callRuntimeCallbacks(__ATMAIN__)}function postRun(){if(Module.postRun)for(typeof Module.postRun=="function"&&(Module.postRun=[Module.postRun]);Module.postRun.length;)addOnPostRun(Module.postRun.shift());callRuntimeCallbacks(__ATPOSTRUN__)}function addOnPreRun(e){__ATPRERUN__.unshift(e)}function addOnInit(e){__ATINIT__.unshift(e)}function addOnPostRun(e){__ATPOSTRUN__.unshift(e)}var runDependencies=0,dependenciesFulfilled=null;function addRunDependency(e){runDependencies++,Module.monitorRunDependencies?.(runDependencies)}function removeRunDependency(e){if(runDependencies--,Module.monitorRunDependencies?.(runDependencies),runDependencies==0&&dependenciesFulfilled){var r=dependenciesFulfilled;dependenciesFulfilled=null,r()}}function abort(e){Module.onAbort?.(e),e="Aborted("+e+")",err(e),ABORT=!0,e+=". Build with -sASSERTIONS for more info.";var r=new WebAssembly.RuntimeError(e);throw readyPromiseReject(r),r}var dataURIPrefix="data:application/octet-stream;base64,",isDataURI=e=>e.startsWith(dataURIPrefix),isFileURI=e=>e.startsWith("file://");function findWasmBinary(){if(Module.locateFile){var e="pglite.wasm";return isDataURI(e)?e:locateFile(e)}return new URL(""+new URL("pglite-BdRI_ZYT.wasm",import.meta.url).href,import.meta.url).href}var wasmBinaryFile;function getBinarySync(e){if(e==wasmBinaryFile&&wasmBinary)return new Uint8Array(wasmBinary);if(readBinary)return readBinary(e);throw"both async and sync fetching of the wasm failed"}async function getWasmBinary(e){if(!wasmBinary)try{var r=await readAsync(e);return new Uint8Array(r)}catch{}return getBinarySync(e)}async function instantiateArrayBuffer(e,r){try{var M=await getWasmBinary(e),Hn=await WebAssembly.instantiate(M,r);return Hn}catch($n){err(`failed to asynchronously prepare wasm: ${$n}`),abort($n)}}async function instantiateAsync(e,r,M){if(!e&&typeof WebAssembly.instantiateStreaming=="function"&&!isDataURI(r)&&!ENVIRONMENT_IS_NODE&&typeof fetch=="function")try{var Hn=fetch(r,{credentials:"same-origin"}),$n=await WebAssembly.instantiateStreaming(Hn,M);return $n}catch(qn){err(`wasm streaming compile failed: ${qn}`),err("falling back to ArrayBuffer instantiation")}return instantiateArrayBuffer(r,M)}function getWasmImports(){return{env:wasmImports,wasi_snapshot_preview1:wasmImports,"GOT.mem":new Proxy(wasmImports,GOTHandler),"GOT.func":new Proxy(wasmImports,GOTHandler)}}async function createWasm(){function e($n,qn){wasmExports=$n.exports,wasmExports=relocateExports(wasmExports,1024);var Xn=getDylinkMetadata(qn);return Xn.neededDynlibs&&(dynamicLibraries=Xn.neededDynlibs.concat(dynamicLibraries)),mergeLibSymbols(wasmExports),LDSO.init(),loadDylibs(),addOnInit(wasmExports.__wasm_call_ctors),__RELOC_FUNCS__.push(wasmExports.__wasm_apply_data_relocs),removeRunDependency(),wasmExports}addRunDependency();function r($n){e($n.instance,$n.module)}var M=getWasmImports();if(Module.instantiateWasm)try{return Module.instantiateWasm(M,e)}catch($n){err(`Module.instantiateWasm callback failed with error: ${$n}`),readyPromiseReject($n)}wasmBinaryFile??(wasmBinaryFile=findWasmBinary());try{var Hn=await instantiateAsync(wasmBinary,wasmBinaryFile,M);return r(Hn),Hn}catch($n){readyPromiseReject($n);return}}var ASM_CONSTS={2537496:e=>{Module.is_worker=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope,Module.FD_BUFFER_MAX=e,Module.emscripten_copy_to=console.warn},2537668:()=>{Module.postMessage=function(e){console.log("# pg_main_emsdk.c:544: onCustomMessage:",e)}},2537797:()=>{if(Module.is_worker){let e=function(r){console.log("onCustomMessage:",r)};Module.onCustomMessage=e}else Module.postMessage=function(e){switch(e.type){case"raw":break;case"stdin":{stringToUTF8(e.data,1,Module.FD_BUFFER_MAX);break}case"rcon":break;default:console.warn("custom_postMessage?",e)}}}};class ExitStatus{constructor(r){P$1(this,"name","ExitStatus"),this.message=`Program terminated with exit(${r})`,this.status=r}}var GOT={},currentModuleWeakSymbols=new Set([]),GOTHandler={get(e,r){var M=GOT[r];return M||(M=GOT[r]=new WebAssembly.Global({value:"i32",mutable:!0})),currentModuleWeakSymbols.has(r)||(M.required=!0),M}},callRuntimeCallbacks=e=>{for(;e.length>0;)e.shift()(Module)},UTF8Decoder=typeof TextDecoder<"u"?new TextDecoder:void 0,UTF8ArrayToString=(e,r=0,M=NaN)=>{for(var Hn=r+M,$n=r;e[$n]&&!($n>=Hn);)++$n;if($n-r>16&&e.buffer&&UTF8Decoder)return UTF8Decoder.decode(e.subarray(r,$n));for(var qn="";r<$n;){var Xn=e[r++];if(!(Xn&128)){qn+=String.fromCharCode(Xn);continue}var Yn=e[r++]&63;if((Xn&224)==192){qn+=String.fromCharCode((Xn&31)<<6|Yn);continue}var Kn=e[r++]&63;if((Xn&240)==224?Xn=(Xn&15)<<12|Yn<<6|Kn:Xn=(Xn&7)<<18|Yn<<12|Kn<<6|e[r++]&63,Xn<65536)qn+=String.fromCharCode(Xn);else{var Jn=Xn-65536;qn+=String.fromCharCode(55296|Jn>>10,56320|Jn&1023)}}return qn},getDylinkMetadata=e=>{var r=0,M=0;function Hn(){return e[r++]}function $n(){for(var Fr=0,Ur=1;;){var Dr=e[r++];if(Fr+=(Dr&127)*Ur,Ur*=128,!(Dr&128))break}return Fr}function qn(){var Fr=$n();return r+=Fr,UTF8ArrayToString(e,r-Fr,Fr)}function Xn(Fr,Ur){if(Fr)throw new Error(Ur)}var Yn="dylink.0";if(e instanceof WebAssembly.Module){var Kn=WebAssembly.Module.customSections(e,Yn);Kn.length===0&&(Yn="dylink",Kn=WebAssembly.Module.customSections(e,Yn)),Xn(Kn.length===0,"need dylink section"),e=new Uint8Array(Kn[0]),M=e.length}else{var Jn=new Uint32Array(new Uint8Array(e.subarray(0,24)).buffer),Zn=Jn[0]==1836278016;Xn(!Zn,"need to see wasm magic number"),Xn(e[8]!==0,"need the dylink section to be first"),r=9;var tr=$n();M=r+tr,Yn=qn()}var lr={neededDynlibs:[],tlsExports:new Set,weakImports:new Set};if(Yn=="dylink"){lr.memorySize=$n(),lr.memoryAlign=$n(),lr.tableSize=$n(),lr.tableAlign=$n();for(var dr=$n(),_r=0;_r<dr;++_r){var br=qn();lr.neededDynlibs.push(br)}}else{Xn(Yn!=="dylink.0");for(var Sr=1,hr=2,rr=3,ir=4,fr=256,yr=3,Ar=1;r<M;){var Or=Hn(),Ir=$n();if(Or===Sr)lr.memorySize=$n(),lr.memoryAlign=$n(),lr.tableSize=$n(),lr.tableAlign=$n();else if(Or===hr)for(var dr=$n(),_r=0;_r<dr;++_r)br=qn(),lr.neededDynlibs.push(br);else if(Or===rr)for(var Mr=$n();Mr--;){var kr=qn(),Pr=$n();Pr&fr&&lr.tlsExports.add(kr)}else if(Or===ir)for(var Mr=$n();Mr--;){qn();var kr=qn(),Pr=$n();(Pr&yr)==Ar&&lr.weakImports.add(kr)}else r+=Ir}}return lr};function getValue(e,r="i8"){switch(r.endsWith("*")&&(r="*"),r){case"i1":return HEAP8[e];case"i8":return HEAP8[e];case"i16":return HEAP16[e>>1];case"i32":return HEAP32[e>>2];case"i64":return HEAP64[e>>3];case"float":return HEAPF32[e>>2];case"double":return HEAPF64[e>>3];case"*":return HEAPU32[e>>2];default:abort(`invalid type for getValue: ${r}`)}}var newDSO=(e,r,M)=>{var Hn={refcount:1/0,name:e,exports:M,global:!0};return LDSO.loadedLibsByName[e]=Hn,r!=null&&(LDSO.loadedLibsByHandle[r]=Hn),Hn},LDSO={loadedLibsByName:{},loadedLibsByHandle:{},init(){newDSO("__main__",0,wasmImports)}},___heap_base=2765616,alignMemory=(e,r)=>Math.ceil(e/r)*r,getMemory=e=>{if(runtimeInitialized)return _calloc(e,1);var r=___heap_base,M=r+alignMemory(e,16);return ___heap_base=M,GOT.__heap_base.value=M,r},isInternalSym=e=>["__cpp_exception","__c_longjmp","__wasm_apply_data_relocs","__dso_handle","__tls_size","__tls_align","__set_stack_limits","_emscripten_tls_init","__wasm_init_tls","__wasm_call_ctors","__start_em_asm","__stop_em_asm","__start_em_js","__stop_em_js"].includes(e)||e.startsWith("__em_js__"),uleb128Encode=(e,r)=>{e<128?r.push(e):r.push(e%128|128,e>>7)},sigToWasmTypes=e=>{for(var r={i:"i32",j:"i64",f:"f32",d:"f64",e:"externref",p:"i32"},M={parameters:[],results:e[0]=="v"?[]:[r[e[0]]]},Hn=1;Hn<e.length;++Hn)M.parameters.push(r[e[Hn]]);return M},generateFuncType=(e,r)=>{var M=e.slice(0,1),Hn=e.slice(1),$n={i:127,p:127,j:126,f:125,d:124,e:111};r.push(96),uleb128Encode(Hn.length,r);for(var qn=0;qn<Hn.length;++qn)r.push($n[Hn[qn]]);M=="v"?r.push(0):r.push(1,$n[M])},convertJsFunctionToWasm=(e,r)=>{if(typeof WebAssembly.Function=="function")return new WebAssembly.Function(sigToWasmTypes(r),e);var M=[1];generateFuncType(r,M);var Hn=[0,97,115,109,1,0,0,0,1];uleb128Encode(M.length,Hn),Hn.push(...M),Hn.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0);var $n=new WebAssembly.Module(new Uint8Array(Hn)),qn=new WebAssembly.Instance($n,{e:{f:e}}),Xn=qn.exports.f;return Xn},wasmTableMirror=[],wasmTable=new WebAssembly.Table({initial:5610,element:"anyfunc"}),getWasmTableEntry=e=>{var r=wasmTableMirror[e];return r||(e>=wasmTableMirror.length&&(wasmTableMirror.length=e+1),wasmTableMirror[e]=r=wasmTable.get(e)),r},updateTableMap=(e,r)=>{if(functionsInTableMap)for(var M=e;M<e+r;M++){var Hn=getWasmTableEntry(M);Hn&&functionsInTableMap.set(Hn,M)}},functionsInTableMap,getFunctionAddress=e=>(functionsInTableMap||(functionsInTableMap=new WeakMap,updateTableMap(0,wasmTable.length)),functionsInTableMap.get(e)||0),freeTableIndexes=[],getEmptyTableSlot=()=>{if(freeTableIndexes.length)return freeTableIndexes.pop();try{wasmTable.grow(1)}catch(e){throw e instanceof RangeError?"Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.":e}return wasmTable.length-1},setWasmTableEntry=(e,r)=>{wasmTable.set(e,r),wasmTableMirror[e]=wasmTable.get(e)},addFunction=(e,r)=>{var M=getFunctionAddress(e);if(M)return M;var Hn=getEmptyTableSlot();try{setWasmTableEntry(Hn,e)}catch(qn){if(!(qn instanceof TypeError))throw qn;var $n=convertJsFunctionToWasm(e,r);setWasmTableEntry(Hn,$n)}return functionsInTableMap.set(e,Hn),Hn},updateGOT=(e,r)=>{for(var M in e)if(!isInternalSym(M)){var Hn=e[M];GOT[M]||(GOT[M]=new WebAssembly.Global({value:"i32",mutable:!0})),GOT[M].value==0&&(typeof Hn=="function"?GOT[M].value=addFunction(Hn):typeof Hn=="number"?GOT[M].value=Hn:err(`unhandled export type for '${M}': ${typeof Hn}`))}},relocateExports=(e,r,M)=>{var Hn={};for(var $n in e){var qn=e[$n];typeof qn=="object"&&(qn=qn.value),typeof qn=="number"&&(qn+=r),Hn[$n]=qn}return updateGOT(Hn),Hn},isSymbolDefined=e=>{var r=wasmImports[e];return!(!r||r.stub)},dynCall=(e,r,M=[])=>{var Hn=getWasmTableEntry(r)(...M);return Hn},stackSave=()=>_emscripten_stack_get_current(),stackRestore=e=>__emscripten_stack_restore(e),createInvokeFunction=e=>(r,...M)=>{var Hn=stackSave();try{return dynCall(e,r,M)}catch($n){if(stackRestore(Hn),$n!==$n+0)throw $n;if(_setThrew(1,0),e[0]=="j")return 0n}},resolveGlobalSymbol=(e,r=!1)=>{var M;return isSymbolDefined(e)?M=wasmImports[e]:e.startsWith("invoke_")&&(M=wasmImports[e]=createInvokeFunction(e.split("_")[1])),{sym:M,name:e}},UTF8ToString=(e,r)=>e?UTF8ArrayToString(HEAPU8,e,r):"",loadWebAssemblyModule=(binary,flags,libName,localScope,handle)=>{var metadata=getDylinkMetadata(binary);currentModuleWeakSymbols=metadata.weakImports;function loadModule(){var firstLoad=!handle||!HEAP8[handle+8];if(firstLoad){var memAlign=Math.pow(2,metadata.memoryAlign),memoryBase=metadata.memorySize?alignMemory(getMemory(metadata.memorySize+memAlign),memAlign):0,tableBase=metadata.tableSize?wasmTable.length:0;handle&&(HEAP8[handle+8]=1,HEAPU32[handle+12>>2]=memoryBase,HEAP32[handle+16>>2]=metadata.memorySize,HEAPU32[handle+20>>2]=tableBase,HEAP32[handle+24>>2]=metadata.tableSize)}else memoryBase=HEAPU32[handle+12>>2],tableBase=HEAPU32[handle+20>>2];var tableGrowthNeeded=tableBase+metadata.tableSize-wasmTable.length;tableGrowthNeeded>0&&wasmTable.grow(tableGrowthNeeded);var moduleExports;function resolveSymbol(e){var r=resolveGlobalSymbol(e).sym;return!r&&localScope&&(r=localScope[e]),r||(r=moduleExports[e]),r}var proxyHandler={get(e,r){switch(r){case"__memory_base":return memoryBase;case"__table_base":return tableBase}if(r in wasmImports&&!wasmImports[r].stub)return wasmImports[r];if(!(r in e)){var M;e[r]=(...Hn)=>(M||(M=resolveSymbol(r)),M(...Hn))}return e[r]}},proxy=new Proxy({},proxyHandler),info={"GOT.mem":new Proxy({},GOTHandler),"GOT.func":new Proxy({},GOTHandler),env:proxy,wasi_snapshot_preview1:proxy};function postInstantiation(module,instance){updateTableMap(tableBase,metadata.tableSize),moduleExports=relocateExports(instance.exports,memoryBase),flags.allowUndefined||reportUndefinedSymbols();function addEmAsm(addr,body){for(var args=[],arity=0;arity<16&&body.indexOf("$"+arity)!=-1;arity++)args.push("$"+arity);args=args.join(",");var func=`(${args}) => { ${body} };`;ASM_CONSTS[start]=eval(func)}if("__start_em_asm"in moduleExports)for(var start=moduleExports.__start_em_asm,stop=moduleExports.__stop_em_asm;start<stop;){var jsString=UTF8ToString(start);addEmAsm(start,jsString),start=HEAPU8.indexOf(0,start)+1}function addEmJs(name,cSig,body){var jsArgs=[];if(cSig=cSig.slice(1,-1),cSig!="void"){cSig=cSig.split(",");for(var i in cSig){var jsArg=cSig[i].split(" ").pop();jsArgs.push(jsArg.replace("*",""))}}var func=`(${jsArgs}) => ${body};`;moduleExports[name]=eval(func)}for(var name in moduleExports)if(name.startsWith("__em_js__")){var start=moduleExports[name],jsString=UTF8ToString(start),parts=jsString.split("<::>");addEmJs(name.replace("__em_js__",""),parts[0],parts[1]),delete moduleExports[name]}var applyRelocs=moduleExports.__wasm_apply_data_relocs;applyRelocs&&(runtimeInitialized?applyRelocs():__RELOC_FUNCS__.push(applyRelocs));var init=moduleExports.__wasm_call_ctors;return init&&(runtimeInitialized?init():__ATINIT__.push(init)),moduleExports}if(flags.loadAsync){if(binary instanceof WebAssembly.Module){var instance=new WebAssembly.Instance(binary,info);return Promise.resolve(postInstantiation(binary,instance))}return WebAssembly.instantiate(binary,info).then(e=>postInstantiation(e.module,e.instance))}var module=binary instanceof WebAssembly.Module?binary:new WebAssembly.Module(binary),instance=new WebAssembly.Instance(module,info);return postInstantiation(module,instance)}return flags.loadAsync?metadata.neededDynlibs.reduce((e,r)=>e.then(()=>loadDynamicLibrary(r,flags,localScope)),Promise.resolve()).then(loadModule):(metadata.neededDynlibs.forEach(e=>loadDynamicLibrary(e,flags,localScope)),loadModule())},mergeLibSymbols=(e,r)=>{for(var[M,Hn]of Object.entries(e)){let $n=Xn=>{isSymbolDefined(Xn)||(wasmImports[Xn]=Hn)};$n(M);let qn="__main_argc_argv";M=="main"&&$n(qn),M==qn&&$n("main")}},asyncLoad=async e=>{var r=await readAsync(e);return new Uint8Array(r)},preloadPlugins=Module.preloadPlugins||[],registerWasmPlugin=()=>{var e={promiseChainEnd:Promise.resolve(),canHandle:r=>!Module.noWasmDecoding&&r.endsWith(".so"),handle:(r,M,Hn,$n)=>{e.promiseChainEnd=e.promiseChainEnd.then(()=>loadWebAssemblyModule(r,{loadAsync:!0,nodelete:!0},M,{})).then(qn=>{preloadedWasm[M]=qn,Hn(r)},qn=>{err(`failed to instantiate wasm: ${M}: ${qn}`),$n()})}};preloadPlugins.push(e)},preloadedWasm={};function loadDynamicLibrary(e,r={global:!0,nodelete:!0},M,Hn){var $n=LDSO.loadedLibsByName[e];if($n)return r.global?$n.global||($n.global=!0,mergeLibSymbols($n.exports)):M&&Object.assign(M,$n.exports),r.nodelete&&$n.refcount!==1/0&&($n.refcount=1/0),$n.refcount++,Hn&&(LDSO.loadedLibsByHandle[Hn]=$n),r.loadAsync?Promise.resolve(!0):!0;$n=newDSO(e,Hn,"loading"),$n.refcount=r.nodelete?1/0:1,$n.global=r.global;function qn(){if(Hn){var Kn=HEAPU32[Hn+28>>2],Jn=HEAPU32[Hn+32>>2];if(Kn&&Jn){var Zn=HEAP8.slice(Kn,Kn+Jn);return r.loadAsync?Promise.resolve(Zn):Zn}}var tr=locateFile(e);if(r.loadAsync)return asyncLoad(tr);if(!readBinary)throw new Error(`${tr}: file not found, and synchronous loading of external files is not available`);return readBinary(tr)}function Xn(){var Kn=preloadedWasm[e];return Kn?r.loadAsync?Promise.resolve(Kn):Kn:r.loadAsync?qn().then(Jn=>loadWebAssemblyModule(Jn,r,e,M,Hn)):loadWebAssemblyModule(qn(),r,e,M,Hn)}function Yn(Kn){$n.global?mergeLibSymbols(Kn):M&&Object.assign(M,Kn),$n.exports=Kn}return r.loadAsync?Xn().then(Kn=>(Yn(Kn),!0)):(Yn(Xn()),!0)}var reportUndefinedSymbols=()=>{for(var[e,r]of Object.entries(GOT))if(r.value==0){var M=resolveGlobalSymbol(e,!0).sym;if(!M&&!r.required)continue;if(typeof M=="function")r.value=addFunction(M,M.sig);else if(typeof M=="number")r.value=M;else throw new Error(`bad export type for '${e}': ${typeof M}`)}},loadDylibs=()=>{if(!dynamicLibraries.length){reportUndefinedSymbols();return}addRunDependency(),dynamicLibraries.reduce((e,r)=>e.then(()=>loadDynamicLibrary(r,{loadAsync:!0,global:!0,nodelete:!0,allowUndefined:!0})),Promise.resolve()).then(()=>{reportUndefinedSymbols(),removeRunDependency()})},noExitRuntime=Module.noExitRuntime||!0;function setValue(e,r,M="i8"){switch(M.endsWith("*")&&(M="*"),M){case"i1":HEAP8[e]=r;break;case"i8":HEAP8[e]=r;break;case"i16":HEAP16[e>>1]=r;break;case"i32":HEAP32[e>>2]=r;break;case"i64":HEAP64[e>>3]=BigInt(r);break;case"float":HEAPF32[e>>2]=r;break;case"double":HEAPF64[e>>3]=r;break;case"*":HEAPU32[e>>2]=r;break;default:abort(`invalid type for setValue: ${M}`)}}var ___assert_fail=(e,r,M,Hn)=>abort(`Assertion failed: ${UTF8ToString(e)}, at: `+[r?UTF8ToString(r):"unknown filename",M,Hn?UTF8ToString(Hn):"unknown function"]);___assert_fail.sig="vppip";var ___call_sighandler=(e,r)=>getWasmTableEntry(e)(r);___call_sighandler.sig="vpi";var ___memory_base=new WebAssembly.Global({value:"i32",mutable:!1},1024);Module.___memory_base=___memory_base;var ___stack_pointer=new WebAssembly.Global({value:"i32",mutable:!0},2765616);Module.___stack_pointer=___stack_pointer;var PATH={isAbs:e=>e.charAt(0)==="/",splitPath:e=>{var r=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return r.exec(e).slice(1)},normalizeArray:(e,r)=>{for(var M=0,Hn=e.length-1;Hn>=0;Hn--){var $n=e[Hn];$n==="."?e.splice(Hn,1):$n===".."?(e.splice(Hn,1),M++):M&&(e.splice(Hn,1),M--)}if(r)for(;M;M--)e.unshift("..");return e},normalize:e=>{var r=PATH.isAbs(e),M=e.substr(-1)==="/";return e=PATH.normalizeArray(e.split("/").filter(Hn=>!!Hn),!r).join("/"),!e&&!r&&(e="."),e&&M&&(e+="/"),(r?"/":"")+e},dirname:e=>{var r=PATH.splitPath(e),M=r[0],Hn=r[1];return!M&&!Hn?".":(Hn&&(Hn=Hn.substr(0,Hn.length-1)),M+Hn)},basename:e=>{if(e==="/")return"/";e=PATH.normalize(e),e=e.replace(/\/$/,"");var r=e.lastIndexOf("/");return r===-1?e:e.substr(r+1)},join:(...e)=>PATH.normalize(e.join("/")),join2:(e,r)=>PATH.normalize(e+"/"+r)},initRandomFill=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return Hn=>crypto.getRandomValues(Hn);if(ENVIRONMENT_IS_NODE)try{var e=require("crypto"),r=e.randomFillSync;if(r)return Hn=>e.randomFillSync(Hn);var M=e.randomBytes;return Hn=>(Hn.set(M(Hn.byteLength)),Hn)}catch{}abort("initRandomDevice")},randomFill=e=>(randomFill=initRandomFill())(e),PATH_FS={resolve:(...e)=>{for(var r="",M=!1,Hn=e.length-1;Hn>=-1&&!M;Hn--){var $n=Hn>=0?e[Hn]:FS.cwd();if(typeof $n!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!$n)return"";r=$n+"/"+r,M=PATH.isAbs($n)}return r=PATH.normalizeArray(r.split("/").filter(qn=>!!qn),!M).join("/"),(M?"/":"")+r||"."},relative:(e,r)=>{e=PATH_FS.resolve(e).substr(1),r=PATH_FS.resolve(r).substr(1);function M(Jn){for(var Zn=0;Zn<Jn.length&&Jn[Zn]==="";Zn++);for(var tr=Jn.length-1;tr>=0&&Jn[tr]==="";tr--);return Zn>tr?[]:Jn.slice(Zn,tr-Zn+1)}for(var Hn=M(e.split("/")),$n=M(r.split("/")),qn=Math.min(Hn.length,$n.length),Xn=qn,Yn=0;Yn<qn;Yn++)if(Hn[Yn]!==$n[Yn]){Xn=Yn;break}for(var Kn=[],Yn=Xn;Yn<Hn.length;Yn++)Kn.push("..");return Kn=Kn.concat($n.slice(Xn)),Kn.join("/")}},FS_stdin_getChar_buffer=[],lengthBytesUTF8=e=>{for(var r=0,M=0;M<e.length;++M){var Hn=e.charCodeAt(M);Hn<=127?r++:Hn<=2047?r+=2:Hn>=55296&&Hn<=57343?(r+=4,++M):r+=3}return r},stringToUTF8Array=(e,r,M,Hn)=>{if(!(Hn>0))return 0;for(var $n=M,qn=M+Hn-1,Xn=0;Xn<e.length;++Xn){var Yn=e.charCodeAt(Xn);if(Yn>=55296&&Yn<=57343){var Kn=e.charCodeAt(++Xn);Yn=65536+((Yn&1023)<<10)|Kn&1023}if(Yn<=127){if(M>=qn)break;r[M++]=Yn}else if(Yn<=2047){if(M+1>=qn)break;r[M++]=192|Yn>>6,r[M++]=128|Yn&63}else if(Yn<=65535){if(M+2>=qn)break;r[M++]=224|Yn>>12,r[M++]=128|Yn>>6&63,r[M++]=128|Yn&63}else{if(M+3>=qn)break;r[M++]=240|Yn>>18,r[M++]=128|Yn>>12&63,r[M++]=128|Yn>>6&63,r[M++]=128|Yn&63}}return r[M]=0,M-$n};function intArrayFromString(e,r,M){var Hn=lengthBytesUTF8(e)+1,$n=new Array(Hn),qn=stringToUTF8Array(e,$n,0,$n.length);return $n.length=qn,$n}var FS_stdin_getChar=()=>{if(!FS_stdin_getChar_buffer.length){var e=null;if(ENVIRONMENT_IS_NODE){var r=256,M=Buffer.alloc(r),Hn=0,$n=process.stdin.fd;try{Hn=fs.readSync($n,M,0,r)}catch(qn){if(qn.toString().includes("EOF"))Hn=0;else throw qn}Hn>0&&(e=M.slice(0,Hn).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(e=window.prompt("Input: "),e!==null&&(e+=`
`));if(!e)return null;FS_stdin_getChar_buffer=intArrayFromString(e)}return FS_stdin_getChar_buffer.shift()},TTY={ttys:[],init(){},shutdown(){},register(e,r){TTY.ttys[e]={input:[],output:[],ops:r},FS.registerDevice(e,TTY.stream_ops)},stream_ops:{open(e){var r=TTY.ttys[e.node.rdev];if(!r)throw new FS.ErrnoError(43);e.tty=r,e.seekable=!1},close(e){e.tty.ops.fsync(e.tty)},fsync(e){e.tty.ops.fsync(e.tty)},read(e,r,M,Hn,$n){if(!e.tty||!e.tty.ops.get_char)throw new FS.ErrnoError(60);for(var qn=0,Xn=0;Xn<Hn;Xn++){var Yn;try{Yn=e.tty.ops.get_char(e.tty)}catch{throw new FS.ErrnoError(29)}if(Yn===void 0&&qn===0)throw new FS.ErrnoError(6);if(Yn==null)break;qn++,r[M+Xn]=Yn}return qn&&(e.node.atime=Date.now()),qn},write(e,r,M,Hn,$n){if(!e.tty||!e.tty.ops.put_char)throw new FS.ErrnoError(60);try{for(var qn=0;qn<Hn;qn++)e.tty.ops.put_char(e.tty,r[M+qn])}catch{throw new FS.ErrnoError(29)}return Hn&&(e.node.mtime=e.node.ctime=Date.now()),qn}},default_tty_ops:{get_char(e){return FS_stdin_getChar()},put_char(e,r){r===null||r===10?(out(UTF8ArrayToString(e.output)),e.output=[]):r!=0&&e.output.push(r)},fsync(e){e.output&&e.output.length>0&&(out(UTF8ArrayToString(e.output)),e.output=[])},ioctl_tcgets(e){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(e,r,M){return 0},ioctl_tiocgwinsz(e){return[24,80]}},default_tty1_ops:{put_char(e,r){r===null||r===10?(err(UTF8ArrayToString(e.output)),e.output=[]):r!=0&&e.output.push(r)},fsync(e){e.output&&e.output.length>0&&(err(UTF8ArrayToString(e.output)),e.output=[])}}},zeroMemory=(e,r)=>{HEAPU8.fill(0,e,e+r)},mmapAlloc=e=>{e=alignMemory(e,65536);var r=_emscripten_builtin_memalign(65536,e);return r&&zeroMemory(r,e),r},MEMFS={ops_table:null,mount(e){return MEMFS.createNode(null,"/",16895,0)},createNode(e,r,M,Hn){if(FS.isBlkdev(M)||FS.isFIFO(M))throw new FS.ErrnoError(63);MEMFS.ops_table||(MEMFS.ops_table={dir:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,lookup:MEMFS.node_ops.lookup,mknod:MEMFS.node_ops.mknod,rename:MEMFS.node_ops.rename,unlink:MEMFS.node_ops.unlink,rmdir:MEMFS.node_ops.rmdir,readdir:MEMFS.node_ops.readdir,symlink:MEMFS.node_ops.symlink},stream:{llseek:MEMFS.stream_ops.llseek}},file:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:{llseek:MEMFS.stream_ops.llseek,read:MEMFS.stream_ops.read,write:MEMFS.stream_ops.write,allocate:MEMFS.stream_ops.allocate,mmap:MEMFS.stream_ops.mmap,msync:MEMFS.stream_ops.msync}},link:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,readlink:MEMFS.node_ops.readlink},stream:{}},chrdev:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:FS.chrdev_stream_ops}});var $n=FS.createNode(e,r,M,Hn);return FS.isDir($n.mode)?($n.node_ops=MEMFS.ops_table.dir.node,$n.stream_ops=MEMFS.ops_table.dir.stream,$n.contents={}):FS.isFile($n.mode)?($n.node_ops=MEMFS.ops_table.file.node,$n.stream_ops=MEMFS.ops_table.file.stream,$n.usedBytes=0,$n.contents=null):FS.isLink($n.mode)?($n.node_ops=MEMFS.ops_table.link.node,$n.stream_ops=MEMFS.ops_table.link.stream):FS.isChrdev($n.mode)&&($n.node_ops=MEMFS.ops_table.chrdev.node,$n.stream_ops=MEMFS.ops_table.chrdev.stream),$n.atime=$n.mtime=$n.ctime=Date.now(),e&&(e.contents[r]=$n,e.atime=e.mtime=e.ctime=$n.atime),$n},getFileDataAsTypedArray(e){return e.contents?e.contents.subarray?e.contents.subarray(0,e.usedBytes):new Uint8Array(e.contents):new Uint8Array(0)},expandFileStorage(e,r){var M=e.contents?e.contents.length:0;if(!(M>=r)){var Hn=1048576;r=Math.max(r,M*(M<Hn?2:1.125)>>>0),M!=0&&(r=Math.max(r,256));var $n=e.contents;e.contents=new Uint8Array(r),e.usedBytes>0&&e.contents.set($n.subarray(0,e.usedBytes),0)}},resizeFileStorage(e,r){if(e.usedBytes!=r)if(r==0)e.contents=null,e.usedBytes=0;else{var M=e.contents;e.contents=new Uint8Array(r),M&&e.contents.set(M.subarray(0,Math.min(r,e.usedBytes))),e.usedBytes=r}},node_ops:{getattr(e){var r={};return r.dev=FS.isChrdev(e.mode)?e.id:1,r.ino=e.id,r.mode=e.mode,r.nlink=1,r.uid=0,r.gid=0,r.rdev=e.rdev,FS.isDir(e.mode)?r.size=4096:FS.isFile(e.mode)?r.size=e.usedBytes:FS.isLink(e.mode)?r.size=e.link.length:r.size=0,r.atime=new Date(e.atime),r.mtime=new Date(e.mtime),r.ctime=new Date(e.ctime),r.blksize=4096,r.blocks=Math.ceil(r.size/r.blksize),r},setattr(e,r){for(let M of["mode","atime","mtime","ctime"])r[M]&&(e[M]=r[M]);r.size!==void 0&&MEMFS.resizeFileStorage(e,r.size)},lookup(e,r){throw MEMFS.doesNotExistError},mknod(e,r,M,Hn){return MEMFS.createNode(e,r,M,Hn)},rename(e,r,M){var Hn;try{Hn=FS.lookupNode(r,M)}catch{}if(Hn){if(FS.isDir(e.mode))for(var $n in Hn.contents)throw new FS.ErrnoError(55);FS.hashRemoveNode(Hn)}delete e.parent.contents[e.name],r.contents[M]=e,e.name=M,r.ctime=r.mtime=e.parent.ctime=e.parent.mtime=Date.now()},unlink(e,r){delete e.contents[r],e.ctime=e.mtime=Date.now()},rmdir(e,r){var M=FS.lookupNode(e,r);for(var Hn in M.contents)throw new FS.ErrnoError(55);delete e.contents[r],e.ctime=e.mtime=Date.now()},readdir(e){return[".","..",...Object.keys(e.contents)]},symlink(e,r,M){var Hn=MEMFS.createNode(e,r,41471,0);return Hn.link=M,Hn},readlink(e){if(!FS.isLink(e.mode))throw new FS.ErrnoError(28);return e.link}},stream_ops:{read(e,r,M,Hn,$n){var qn=e.node.contents;if($n>=e.node.usedBytes)return 0;var Xn=Math.min(e.node.usedBytes-$n,Hn);if(Xn>8&&qn.subarray)r.set(qn.subarray($n,$n+Xn),M);else for(var Yn=0;Yn<Xn;Yn++)r[M+Yn]=qn[$n+Yn];return Xn},write(e,r,M,Hn,$n,qn){if(r.buffer===HEAP8.buffer&&(qn=!1),!Hn)return 0;var Xn=e.node;if(Xn.mtime=Xn.ctime=Date.now(),r.subarray&&(!Xn.contents||Xn.contents.subarray)){if(qn)return Xn.contents=r.subarray(M,M+Hn),Xn.usedBytes=Hn,Hn;if(Xn.usedBytes===0&&$n===0)return Xn.contents=r.slice(M,M+Hn),Xn.usedBytes=Hn,Hn;if($n+Hn<=Xn.usedBytes)return Xn.contents.set(r.subarray(M,M+Hn),$n),Hn}if(MEMFS.expandFileStorage(Xn,$n+Hn),Xn.contents.subarray&&r.subarray)Xn.contents.set(r.subarray(M,M+Hn),$n);else for(var Yn=0;Yn<Hn;Yn++)Xn.contents[$n+Yn]=r[M+Yn];return Xn.usedBytes=Math.max(Xn.usedBytes,$n+Hn),Hn},llseek(e,r,M){var Hn=r;if(M===1?Hn+=e.position:M===2&&FS.isFile(e.node.mode)&&(Hn+=e.node.usedBytes),Hn<0)throw new FS.ErrnoError(28);return Hn},allocate(e,r,M){MEMFS.expandFileStorage(e.node,r+M),e.node.usedBytes=Math.max(e.node.usedBytes,r+M)},mmap(e,r,M,Hn,$n){if(!FS.isFile(e.node.mode))throw new FS.ErrnoError(43);var qn,Xn,Yn=e.node.contents;if(!($n&2)&&Yn&&Yn.buffer===HEAP8.buffer)Xn=!1,qn=Yn.byteOffset;else{if(Xn=!0,qn=mmapAlloc(r),!qn)throw new FS.ErrnoError(48);Yn&&((M>0||M+r<Yn.length)&&(Yn.subarray?Yn=Yn.subarray(M,M+r):Yn=Array.prototype.slice.call(Yn,M,M+r)),HEAP8.set(Yn,qn))}return{ptr:qn,allocated:Xn}},msync(e,r,M,Hn,$n){return MEMFS.stream_ops.write(e,r,0,Hn,M,!1),0}}},FS_createDataFile=(e,r,M,Hn,$n,qn)=>{FS.createDataFile(e,r,M,Hn,$n,qn)},FS_handledByPreloadPlugin=(e,r,M,Hn)=>{typeof Browser<"u"&&Browser.init();var $n=!1;return preloadPlugins.forEach(qn=>{$n||qn.canHandle(r)&&(qn.handle(e,r,M,Hn),$n=!0)}),$n},FS_createPreloadedFile=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn)=>{var Zn=r?PATH_FS.resolve(PATH.join2(e,r)):e;function tr(lr){function dr(_r){Jn?.(),Yn||FS_createDataFile(e,r,_r,Hn,$n,Kn),qn?.(),removeRunDependency()}FS_handledByPreloadPlugin(lr,Zn,dr,()=>{Xn?.(),removeRunDependency()})||dr(lr)}addRunDependency(),typeof M=="string"?asyncLoad(M).then(tr,Xn):tr(M)},FS_modeStringToFlags=e=>{var r={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},M=r[e];if(typeof M>"u")throw new Error(`Unknown file open mode: ${e}`);return M},FS_getMode=(e,r)=>{var M=0;return e&&(M|=365),r&&(M|=146),M},IDBFS={dbs:{},indexedDB:()=>{if(typeof indexedDB<"u")return indexedDB;var e=null;return typeof window=="object"&&(e=window.indexedDB||window.mozIndexedDB||window.webkitIndexedDB||window.msIndexedDB),e},DB_VERSION:21,DB_STORE_NAME:"FILE_DATA",queuePersist:e=>{function r(){e.idbPersistState==="again"?M():e.idbPersistState=0}function M(){e.idbPersistState="idb",IDBFS.syncfs(e,!1,r)}e.idbPersistState?e.idbPersistState==="idb"&&(e.idbPersistState="again"):e.idbPersistState=setTimeout(M,0)},mount:e=>{var r=MEMFS.mount(e);if(e?.opts?.autoPersist){r.idbPersistState=0;var M=r.node_ops;r.node_ops=Object.assign({},r.node_ops),r.node_ops.mknod=(Hn,$n,qn,Xn)=>{var Yn=M.mknod(Hn,$n,qn,Xn);return Yn.node_ops=r.node_ops,Yn.idbfs_mount=r.mount,Yn.memfs_stream_ops=Yn.stream_ops,Yn.stream_ops=Object.assign({},Yn.stream_ops),Yn.stream_ops.write=(Kn,Jn,Zn,tr,lr,dr)=>(Kn.node.isModified=!0,Yn.memfs_stream_ops.write(Kn,Jn,Zn,tr,lr,dr)),Yn.stream_ops.close=Kn=>{var Jn=Kn.node;if(Jn.isModified&&(IDBFS.queuePersist(Jn.idbfs_mount),Jn.isModified=!1),Jn.memfs_stream_ops.close)return Jn.memfs_stream_ops.close(Kn)},Yn},r.node_ops.mkdir=(...Hn)=>(IDBFS.queuePersist(r.mount),M.mkdir(...Hn)),r.node_ops.rmdir=(...Hn)=>(IDBFS.queuePersist(r.mount),M.rmdir(...Hn)),r.node_ops.symlink=(...Hn)=>(IDBFS.queuePersist(r.mount),M.symlink(...Hn)),r.node_ops.unlink=(...Hn)=>(IDBFS.queuePersist(r.mount),M.unlink(...Hn)),r.node_ops.rename=(...Hn)=>(IDBFS.queuePersist(r.mount),M.rename(...Hn))}return r},syncfs:(e,r,M)=>{IDBFS.getLocalSet(e,(Hn,$n)=>{if(Hn)return M(Hn);IDBFS.getRemoteSet(e,(qn,Xn)=>{if(qn)return M(qn);var Yn=r?Xn:$n,Kn=r?$n:Xn;IDBFS.reconcile(Yn,Kn,M)})})},quit:()=>{Object.values(IDBFS.dbs).forEach(e=>e.close()),IDBFS.dbs={}},getDB:(e,r)=>{var M=IDBFS.dbs[e];if(M)return r(null,M);var Hn;try{Hn=IDBFS.indexedDB().open(e,IDBFS.DB_VERSION)}catch($n){return r($n)}if(!Hn)return r("Unable to connect to IndexedDB");Hn.onupgradeneeded=$n=>{var qn=$n.target.result,Xn=$n.target.transaction,Yn;qn.objectStoreNames.contains(IDBFS.DB_STORE_NAME)?Yn=Xn.objectStore(IDBFS.DB_STORE_NAME):Yn=qn.createObjectStore(IDBFS.DB_STORE_NAME),Yn.indexNames.contains("timestamp")||Yn.createIndex("timestamp","timestamp",{unique:!1})},Hn.onsuccess=()=>{M=Hn.result,IDBFS.dbs[e]=M,r(null,M)},Hn.onerror=$n=>{r($n.target.error),$n.preventDefault()}},getLocalSet:(e,r)=>{var M={};function Hn(Kn){return Kn!=="."&&Kn!==".."}function $n(Kn){return Jn=>PATH.join2(Kn,Jn)}for(var qn=FS.readdir(e.mountpoint).filter(Hn).map($n(e.mountpoint));qn.length;){var Xn=qn.pop(),Yn;try{Yn=FS.stat(Xn)}catch(Kn){return r(Kn)}FS.isDir(Yn.mode)&&qn.push(...FS.readdir(Xn).filter(Hn).map($n(Xn))),M[Xn]={timestamp:Yn.mtime}}return r(null,{type:"local",entries:M})},getRemoteSet:(e,r)=>{var M={};IDBFS.getDB(e.mountpoint,(Hn,$n)=>{if(Hn)return r(Hn);try{var qn=$n.transaction([IDBFS.DB_STORE_NAME],"readonly");qn.onerror=Kn=>{r(Kn.target.error),Kn.preventDefault()};var Xn=qn.objectStore(IDBFS.DB_STORE_NAME),Yn=Xn.index("timestamp");Yn.openKeyCursor().onsuccess=Kn=>{var Jn=Kn.target.result;if(!Jn)return r(null,{type:"remote",db:$n,entries:M});M[Jn.primaryKey]={timestamp:Jn.key},Jn.continue()}}catch(Kn){return r(Kn)}})},loadLocalEntry:(e,r)=>{var M,Hn;try{var $n=FS.lookupPath(e);Hn=$n.node,M=FS.stat(e)}catch(qn){return r(qn)}return FS.isDir(M.mode)?r(null,{timestamp:M.mtime,mode:M.mode}):FS.isFile(M.mode)?(Hn.contents=MEMFS.getFileDataAsTypedArray(Hn),r(null,{timestamp:M.mtime,mode:M.mode,contents:Hn.contents})):r(new Error("node type not supported"))},storeLocalEntry:(e,r,M)=>{try{if(FS.isDir(r.mode))FS.mkdirTree(e,r.mode);else if(FS.isFile(r.mode))FS.writeFile(e,r.contents,{canOwn:!0});else return M(new Error("node type not supported"));FS.chmod(e,r.mode),FS.utime(e,r.timestamp,r.timestamp)}catch(Hn){return M(Hn)}M(null)},removeLocalEntry:(e,r)=>{try{var M=FS.stat(e);FS.isDir(M.mode)?FS.rmdir(e):FS.isFile(M.mode)&&FS.unlink(e)}catch(Hn){return r(Hn)}r(null)},loadRemoteEntry:(e,r,M)=>{var Hn=e.get(r);Hn.onsuccess=$n=>M(null,$n.target.result),Hn.onerror=$n=>{M($n.target.error),$n.preventDefault()}},storeRemoteEntry:(e,r,M,Hn)=>{try{var $n=e.put(M,r)}catch(qn){Hn(qn);return}$n.onsuccess=qn=>Hn(),$n.onerror=qn=>{Hn(qn.target.error),qn.preventDefault()}},removeRemoteEntry:(e,r,M)=>{var Hn=e.delete(r);Hn.onsuccess=$n=>M(),Hn.onerror=$n=>{M($n.target.error),$n.preventDefault()}},reconcile:(e,r,M)=>{var Hn=0,$n=[];Object.keys(e.entries).forEach(tr=>{var lr=e.entries[tr],dr=r.entries[tr];(!dr||lr.timestamp.getTime()!=dr.timestamp.getTime())&&($n.push(tr),Hn++)});var qn=[];if(Object.keys(r.entries).forEach(tr=>{e.entries[tr]||(qn.push(tr),Hn++)}),!Hn)return M(null);var Xn=!1,Yn=e.type==="remote"?e.db:r.db,Kn=Yn.transaction([IDBFS.DB_STORE_NAME],"readwrite"),Jn=Kn.objectStore(IDBFS.DB_STORE_NAME);function Zn(tr){if(tr&&!Xn)return Xn=!0,M(tr)}Kn.onerror=Kn.onabort=tr=>{Zn(tr.target.error),tr.preventDefault()},Kn.oncomplete=tr=>{Xn||M(null)},$n.sort().forEach(tr=>{r.type==="local"?IDBFS.loadRemoteEntry(Jn,tr,(lr,dr)=>{if(lr)return Zn(lr);IDBFS.storeLocalEntry(tr,dr,Zn)}):IDBFS.loadLocalEntry(tr,(lr,dr)=>{if(lr)return Zn(lr);IDBFS.storeRemoteEntry(Jn,tr,dr,Zn)})}),qn.sort().reverse().forEach(tr=>{r.type==="local"?IDBFS.removeLocalEntry(tr,Zn):IDBFS.removeRemoteEntry(Jn,tr,Zn)})}},ERRNO_CODES={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},NODEFS={isWindows:!1,staticInit(){NODEFS.isWindows=!!process.platform.match(/^win/);var e=process.binding("constants");e.fs&&(e=e.fs),NODEFS.flagsForNodeMap={1024:e.O_APPEND,64:e.O_CREAT,128:e.O_EXCL,256:e.O_NOCTTY,0:e.O_RDONLY,2:e.O_RDWR,4096:e.O_SYNC,512:e.O_TRUNC,1:e.O_WRONLY,131072:e.O_NOFOLLOW}},convertNodeCode(e){var r=e.code;return ERRNO_CODES[r]},tryFSOperation(e){try{return e()}catch(r){throw r.code?r.code==="UNKNOWN"?new FS.ErrnoError(28):new FS.ErrnoError(NODEFS.convertNodeCode(r)):r}},mount(e){return NODEFS.createNode(null,"/",NODEFS.getMode(e.opts.root),0)},createNode(e,r,M,Hn){if(!FS.isDir(M)&&!FS.isFile(M)&&!FS.isLink(M))throw new FS.ErrnoError(28);var $n=FS.createNode(e,r,M);return $n.node_ops=NODEFS.node_ops,$n.stream_ops=NODEFS.stream_ops,$n},getMode(e){return NODEFS.tryFSOperation(()=>{var r=fs.lstatSync(e).mode;return NODEFS.isWindows&&(r|=(r&292)>>2),r})},realPath(e){for(var r=[];e.parent!==e;)r.push(e.name),e=e.parent;return r.push(e.mount.opts.root),r.reverse(),PATH.join(...r)},flagsForNode(e){e&=-2097153,e&=-2049,e&=-32769,e&=-524289,e&=-65537;var r=0;for(var M in NODEFS.flagsForNodeMap)e&M&&(r|=NODEFS.flagsForNodeMap[M],e^=M);if(e)throw new FS.ErrnoError(28);return r},node_ops:{getattr(e){var r=NODEFS.realPath(e),M;return NODEFS.tryFSOperation(()=>M=fs.lstatSync(r)),NODEFS.isWindows&&(M.blksize||(M.blksize=4096),M.blocks||(M.blocks=(M.size+M.blksize-1)/M.blksize|0),M.mode|=(M.mode&292)>>2),{dev:M.dev,ino:M.ino,mode:M.mode,nlink:M.nlink,uid:M.uid,gid:M.gid,rdev:M.rdev,size:M.size,atime:M.atime,mtime:M.mtime,ctime:M.ctime,blksize:M.blksize,blocks:M.blocks}},setattr(e,r){var M=NODEFS.realPath(e);NODEFS.tryFSOperation(()=>{if(r.mode!==void 0){var Hn=r.mode;NODEFS.isWindows&&(Hn&=384),fs.chmodSync(M,Hn),e.mode=r.mode}if(r.atime||r.mtime){var $n=r.atime&&new Date(r.atime),qn=r.mtime&&new Date(r.mtime);fs.utimesSync(M,$n,qn)}r.size!==void 0&&fs.truncateSync(M,r.size)})},lookup(e,r){var M=PATH.join2(NODEFS.realPath(e),r),Hn=NODEFS.getMode(M);return NODEFS.createNode(e,r,Hn)},mknod(e,r,M,Hn){var $n=NODEFS.createNode(e,r,M,Hn),qn=NODEFS.realPath($n);return NODEFS.tryFSOperation(()=>{FS.isDir($n.mode)?fs.mkdirSync(qn,$n.mode):fs.writeFileSync(qn,"",{mode:$n.mode})}),$n},rename(e,r,M){var Hn=NODEFS.realPath(e),$n=PATH.join2(NODEFS.realPath(r),M);try{FS.unlink($n)}catch{}NODEFS.tryFSOperation(()=>fs.renameSync(Hn,$n)),e.name=M},unlink(e,r){var M=PATH.join2(NODEFS.realPath(e),r);NODEFS.tryFSOperation(()=>fs.unlinkSync(M))},rmdir(e,r){var M=PATH.join2(NODEFS.realPath(e),r);NODEFS.tryFSOperation(()=>fs.rmdirSync(M))},readdir(e){var r=NODEFS.realPath(e);return NODEFS.tryFSOperation(()=>fs.readdirSync(r))},symlink(e,r,M){var Hn=PATH.join2(NODEFS.realPath(e),r);NODEFS.tryFSOperation(()=>fs.symlinkSync(M,Hn))},readlink(e){var r=NODEFS.realPath(e);return NODEFS.tryFSOperation(()=>fs.readlinkSync(r))},statfs(e){var r=NODEFS.tryFSOperation(()=>fs.statfsSync(e));return r.frsize=r.bsize,r}},stream_ops:{open(e){var r=NODEFS.realPath(e.node);NODEFS.tryFSOperation(()=>{FS.isFile(e.node.mode)&&(e.shared.refcount=1,e.nfd=fs.openSync(r,NODEFS.flagsForNode(e.flags)))})},close(e){NODEFS.tryFSOperation(()=>{FS.isFile(e.node.mode)&&e.nfd&&--e.shared.refcount===0&&fs.closeSync(e.nfd)})},dup(e){e.shared.refcount++},read(e,r,M,Hn,$n){return Hn===0?0:NODEFS.tryFSOperation(()=>fs.readSync(e.nfd,new Int8Array(r.buffer,M,Hn),0,Hn,$n))},write(e,r,M,Hn,$n){return NODEFS.tryFSOperation(()=>fs.writeSync(e.nfd,new Int8Array(r.buffer,M,Hn),0,Hn,$n))},llseek(e,r,M){var Hn=r;if(M===1?Hn+=e.position:M===2&&FS.isFile(e.node.mode)&&NODEFS.tryFSOperation(()=>{var $n=fs.fstatSync(e.nfd);Hn+=$n.size}),Hn<0)throw new FS.ErrnoError(28);return Hn},mmap(e,r,M,Hn,$n){if(!FS.isFile(e.node.mode))throw new FS.ErrnoError(43);var qn=mmapAlloc(r);return NODEFS.stream_ops.read(e,HEAP8,qn,r,M),{ptr:qn,allocated:!0}},msync(e,r,M,Hn,$n){return NODEFS.stream_ops.write(e,r,0,Hn,M,!1),0}}},FS={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,ErrnoError:class{constructor(e){P$1(this,"name","ErrnoError"),this.errno=e}},filesystems:null,syncFSRequests:0,readFiles:{},FSStream:class{constructor(){P$1(this,"shared",{})}get object(){return this.node}set object(e){this.node=e}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(e){this.shared.flags=e}get position(){return this.shared.position}set position(e){this.shared.position=e}},FSNode:class{constructor(e,r,M,Hn){P$1(this,"node_ops",{}),P$1(this,"stream_ops",{}),P$1(this,"readMode",365),P$1(this,"writeMode",146),P$1(this,"mounted",null),e||(e=this),this.parent=e,this.mount=e.mount,this.id=FS.nextInode++,this.name=r,this.mode=M,this.rdev=Hn,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(e){e?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(e){e?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return FS.isDir(this.mode)}get isDevice(){return FS.isChrdev(this.mode)}},lookupPath(e,r={}){if(!e)return{path:"",node:null};r.follow_mount??(r.follow_mount=!0),PATH.isAbs(e)||(e=FS.cwd()+"/"+e);e:for(var M=0;M<40;M++){for(var Hn=e.split("/").filter(Jn=>!!Jn&&Jn!=="."),$n=FS.root,qn="/",Xn=0;Xn<Hn.length;Xn++){var Yn=Xn===Hn.length-1;if(Yn&&r.parent)break;if(Hn[Xn]===".."){qn=PATH.dirname(qn),$n=$n.parent;continue}qn=PATH.join2(qn,Hn[Xn]);try{$n=FS.lookupNode($n,Hn[Xn])}catch(Jn){if(Jn?.errno===44&&Yn&&r.noent_okay)return{path:qn};throw Jn}if(FS.isMountpoint($n)&&(!Yn||r.follow_mount)&&($n=$n.mounted.root),FS.isLink($n.mode)&&(!Yn||r.follow)){if(!$n.node_ops.readlink)throw new FS.ErrnoError(52);var Kn=$n.node_ops.readlink($n);PATH.isAbs(Kn)||(Kn=PATH.dirname(qn)+"/"+Kn),e=Kn+"/"+Hn.slice(Xn+1).join("/");continue e}}return{path:qn,node:$n}}throw new FS.ErrnoError(32)},getPath(e){for(var r;;){if(FS.isRoot(e)){var M=e.mount.mountpoint;return r?M[M.length-1]!=="/"?`${M}/${r}`:M+r:M}r=r?`${e.name}/${r}`:e.name,e=e.parent}},hashName(e,r){for(var M=0,Hn=0;Hn<r.length;Hn++)M=(M<<5)-M+r.charCodeAt(Hn)|0;return(e+M>>>0)%FS.nameTable.length},hashAddNode(e){var r=FS.hashName(e.parent.id,e.name);e.name_next=FS.nameTable[r],FS.nameTable[r]=e},hashRemoveNode(e){var r=FS.hashName(e.parent.id,e.name);if(FS.nameTable[r]===e)FS.nameTable[r]=e.name_next;else for(var M=FS.nameTable[r];M;){if(M.name_next===e){M.name_next=e.name_next;break}M=M.name_next}},lookupNode(e,r){var M=FS.mayLookup(e);if(M)throw new FS.ErrnoError(M);for(var Hn=FS.hashName(e.id,r),$n=FS.nameTable[Hn];$n;$n=$n.name_next){var qn=$n.name;if($n.parent.id===e.id&&qn===r)return $n}return FS.lookup(e,r)},createNode(e,r,M,Hn){var $n=new FS.FSNode(e,r,M,Hn);return FS.hashAddNode($n),$n},destroyNode(e){FS.hashRemoveNode(e)},isRoot(e){return e===e.parent},isMountpoint(e){return!!e.mounted},isFile(e){return(e&61440)===32768},isDir(e){return(e&61440)===16384},isLink(e){return(e&61440)===40960},isChrdev(e){return(e&61440)===8192},isBlkdev(e){return(e&61440)===24576},isFIFO(e){return(e&61440)===4096},isSocket(e){return(e&49152)===49152},flagsToPermissionString(e){var r=["r","w","rw"][e&3];return e&512&&(r+="w"),r},nodePermissions(e,r){return FS.ignorePermissions?0:r.includes("r")&&!(e.mode&292)||r.includes("w")&&!(e.mode&146)||r.includes("x")&&!(e.mode&73)?2:0},mayLookup(e){if(!FS.isDir(e.mode))return 54;var r=FS.nodePermissions(e,"x");return r||(e.node_ops.lookup?0:2)},mayCreate(e,r){if(!FS.isDir(e.mode))return 54;try{var M=FS.lookupNode(e,r);return 20}catch{}return FS.nodePermissions(e,"wx")},mayDelete(e,r,M){var Hn;try{Hn=FS.lookupNode(e,r)}catch(qn){return qn.errno}var $n=FS.nodePermissions(e,"wx");if($n)return $n;if(M){if(!FS.isDir(Hn.mode))return 54;if(FS.isRoot(Hn)||FS.getPath(Hn)===FS.cwd())return 10}else if(FS.isDir(Hn.mode))return 31;return 0},mayOpen(e,r){return e?FS.isLink(e.mode)?32:FS.isDir(e.mode)&&(FS.flagsToPermissionString(r)!=="r"||r&512)?31:FS.nodePermissions(e,FS.flagsToPermissionString(r)):44},MAX_OPEN_FDS:4096,nextfd(){for(var e=0;e<=FS.MAX_OPEN_FDS;e++)if(!FS.streams[e])return e;throw new FS.ErrnoError(33)},getStreamChecked(e){var r=FS.getStream(e);if(!r)throw new FS.ErrnoError(8);return r},getStream:e=>FS.streams[e],createStream(e,r=-1){return e=Object.assign(new FS.FSStream,e),r==-1&&(r=FS.nextfd()),e.fd=r,FS.streams[r]=e,e},closeStream(e){FS.streams[e]=null},dupStream(e,r=-1){var M=FS.createStream(e,r);return M.stream_ops?.dup?.(M),M},chrdev_stream_ops:{open(e){var r=FS.getDevice(e.node.rdev);e.stream_ops=r.stream_ops,e.stream_ops.open?.(e)},llseek(){throw new FS.ErrnoError(70)}},major:e=>e>>8,minor:e=>e&255,makedev:(e,r)=>e<<8|r,registerDevice(e,r){FS.devices[e]={stream_ops:r}},getDevice:e=>FS.devices[e],getMounts(e){for(var r=[],M=[e];M.length;){var Hn=M.pop();r.push(Hn),M.push(...Hn.mounts)}return r},syncfs(e,r){typeof e=="function"&&(r=e,e=!1),FS.syncFSRequests++,FS.syncFSRequests>1&&err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var M=FS.getMounts(FS.root.mount),Hn=0;function $n(Xn){return FS.syncFSRequests--,r(Xn)}function qn(Xn){if(Xn)return qn.errored?void 0:(qn.errored=!0,$n(Xn));++Hn>=M.length&&$n(null)}M.forEach(Xn=>{if(!Xn.type.syncfs)return qn(null);Xn.type.syncfs(Xn,e,qn)})},mount(e,r,M){var Hn=M==="/",$n=!M,qn;if(Hn&&FS.root)throw new FS.ErrnoError(10);if(!Hn&&!$n){var Xn=FS.lookupPath(M,{follow_mount:!1});if(M=Xn.path,qn=Xn.node,FS.isMountpoint(qn))throw new FS.ErrnoError(10);if(!FS.isDir(qn.mode))throw new FS.ErrnoError(54)}var Yn={type:e,opts:r,mountpoint:M,mounts:[]},Kn=e.mount(Yn);return Kn.mount=Yn,Yn.root=Kn,Hn?FS.root=Kn:qn&&(qn.mounted=Yn,qn.mount&&qn.mount.mounts.push(Yn)),Kn},unmount(e){var r=FS.lookupPath(e,{follow_mount:!1});if(!FS.isMountpoint(r.node))throw new FS.ErrnoError(28);var M=r.node,Hn=M.mounted,$n=FS.getMounts(Hn);Object.keys(FS.nameTable).forEach(Xn=>{for(var Yn=FS.nameTable[Xn];Yn;){var Kn=Yn.name_next;$n.includes(Yn.mount)&&FS.destroyNode(Yn),Yn=Kn}}),M.mounted=null;var qn=M.mount.mounts.indexOf(Hn);M.mount.mounts.splice(qn,1)},lookup(e,r){return e.node_ops.lookup(e,r)},mknod(e,r,M){var Hn=FS.lookupPath(e,{parent:!0}),$n=Hn.node,qn=PATH.basename(e);if(!qn||qn==="."||qn==="..")throw new FS.ErrnoError(28);var Xn=FS.mayCreate($n,qn);if(Xn)throw new FS.ErrnoError(Xn);if(!$n.node_ops.mknod)throw new FS.ErrnoError(63);return $n.node_ops.mknod($n,qn,r,M)},statfs(e){var r={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:FS.nextInode,ffree:FS.nextInode-1,fsid:42,flags:2,namelen:255},M=FS.lookupPath(e,{follow:!0}).node;return M?.node_ops.statfs&&Object.assign(r,M.node_ops.statfs(M.mount.opts.root)),r},create(e,r=438){return r&=4095,r|=32768,FS.mknod(e,r,0)},mkdir(e,r=511){return r&=1023,r|=16384,FS.mknod(e,r,0)},mkdirTree(e,r){for(var M=e.split("/"),Hn="",$n=0;$n<M.length;++$n)if(M[$n]){Hn+="/"+M[$n];try{FS.mkdir(Hn,r)}catch(qn){if(qn.errno!=20)throw qn}}},mkdev(e,r,M){return typeof M>"u"&&(M=r,r=438),r|=8192,FS.mknod(e,r,M)},symlink(e,r){if(!PATH_FS.resolve(e))throw new FS.ErrnoError(44);var M=FS.lookupPath(r,{parent:!0}),Hn=M.node;if(!Hn)throw new FS.ErrnoError(44);var $n=PATH.basename(r),qn=FS.mayCreate(Hn,$n);if(qn)throw new FS.ErrnoError(qn);if(!Hn.node_ops.symlink)throw new FS.ErrnoError(63);return Hn.node_ops.symlink(Hn,$n,e)},rename(e,r){var M=PATH.dirname(e),Hn=PATH.dirname(r),$n=PATH.basename(e),qn=PATH.basename(r),Xn,Yn,Kn;if(Xn=FS.lookupPath(e,{parent:!0}),Yn=Xn.node,Xn=FS.lookupPath(r,{parent:!0}),Kn=Xn.node,!Yn||!Kn)throw new FS.ErrnoError(44);if(Yn.mount!==Kn.mount)throw new FS.ErrnoError(75);var Jn=FS.lookupNode(Yn,$n),Zn=PATH_FS.relative(e,Hn);if(Zn.charAt(0)!==".")throw new FS.ErrnoError(28);if(Zn=PATH_FS.relative(r,M),Zn.charAt(0)!==".")throw new FS.ErrnoError(55);var tr;try{tr=FS.lookupNode(Kn,qn)}catch{}if(Jn!==tr){var lr=FS.isDir(Jn.mode),dr=FS.mayDelete(Yn,$n,lr);if(dr)throw new FS.ErrnoError(dr);if(dr=tr?FS.mayDelete(Kn,qn,lr):FS.mayCreate(Kn,qn),dr)throw new FS.ErrnoError(dr);if(!Yn.node_ops.rename)throw new FS.ErrnoError(63);if(FS.isMountpoint(Jn)||tr&&FS.isMountpoint(tr))throw new FS.ErrnoError(10);if(Kn!==Yn&&(dr=FS.nodePermissions(Yn,"w"),dr))throw new FS.ErrnoError(dr);FS.hashRemoveNode(Jn);try{Yn.node_ops.rename(Jn,Kn,qn),Jn.parent=Kn}catch(_r){throw _r}finally{FS.hashAddNode(Jn)}}},rmdir(e){var r=FS.lookupPath(e,{parent:!0}),M=r.node,Hn=PATH.basename(e),$n=FS.lookupNode(M,Hn),qn=FS.mayDelete(M,Hn,!0);if(qn)throw new FS.ErrnoError(qn);if(!M.node_ops.rmdir)throw new FS.ErrnoError(63);if(FS.isMountpoint($n))throw new FS.ErrnoError(10);M.node_ops.rmdir(M,Hn),FS.destroyNode($n)},readdir(e){var r=FS.lookupPath(e,{follow:!0}),M=r.node;if(!M.node_ops.readdir)throw new FS.ErrnoError(54);return M.node_ops.readdir(M)},unlink(e){var r=FS.lookupPath(e,{parent:!0}),M=r.node;if(!M)throw new FS.ErrnoError(44);var Hn=PATH.basename(e),$n=FS.lookupNode(M,Hn),qn=FS.mayDelete(M,Hn,!1);if(qn)throw new FS.ErrnoError(qn);if(!M.node_ops.unlink)throw new FS.ErrnoError(63);if(FS.isMountpoint($n))throw new FS.ErrnoError(10);M.node_ops.unlink(M,Hn),FS.destroyNode($n)},readlink(e){var r=FS.lookupPath(e),M=r.node;if(!M)throw new FS.ErrnoError(44);if(!M.node_ops.readlink)throw new FS.ErrnoError(28);return M.node_ops.readlink(M)},stat(e,r){var M=FS.lookupPath(e,{follow:!r}),Hn=M.node;if(!Hn)throw new FS.ErrnoError(44);if(!Hn.node_ops.getattr)throw new FS.ErrnoError(63);return Hn.node_ops.getattr(Hn)},lstat(e){return FS.stat(e,!0)},chmod(e,r,M){var Hn;if(typeof e=="string"){var $n=FS.lookupPath(e,{follow:!M});Hn=$n.node}else Hn=e;if(!Hn.node_ops.setattr)throw new FS.ErrnoError(63);Hn.node_ops.setattr(Hn,{mode:r&4095|Hn.mode&-4096,ctime:Date.now()})},lchmod(e,r){FS.chmod(e,r,!0)},fchmod(e,r){var M=FS.getStreamChecked(e);FS.chmod(M.node,r)},chown(e,r,M,Hn){var $n;if(typeof e=="string"){var qn=FS.lookupPath(e,{follow:!Hn});$n=qn.node}else $n=e;if(!$n.node_ops.setattr)throw new FS.ErrnoError(63);$n.node_ops.setattr($n,{timestamp:Date.now()})},lchown(e,r,M){FS.chown(e,r,M,!0)},fchown(e,r,M){var Hn=FS.getStreamChecked(e);FS.chown(Hn.node,r,M)},truncate(e,r){if(r<0)throw new FS.ErrnoError(28);var M;if(typeof e=="string"){var Hn=FS.lookupPath(e,{follow:!0});M=Hn.node}else M=e;if(!M.node_ops.setattr)throw new FS.ErrnoError(63);if(FS.isDir(M.mode))throw new FS.ErrnoError(31);if(!FS.isFile(M.mode))throw new FS.ErrnoError(28);var $n=FS.nodePermissions(M,"w");if($n)throw new FS.ErrnoError($n);M.node_ops.setattr(M,{size:r,timestamp:Date.now()})},ftruncate(e,r){var M=FS.getStreamChecked(e);if(!(M.flags&2097155))throw new FS.ErrnoError(28);FS.truncate(M.node,r)},utime(e,r,M){var Hn=FS.lookupPath(e,{follow:!0}),$n=Hn.node;$n.node_ops.setattr($n,{atime:r,mtime:M})},open(e,r,M=438){if(e==="")throw new FS.ErrnoError(44);r=typeof r=="string"?FS_modeStringToFlags(r):r,r&64?M=M&4095|32768:M=0;var Hn;if(typeof e=="object")Hn=e;else{var $n=FS.lookupPath(e,{follow:!(r&131072),noent_okay:!0});Hn=$n.node,e=$n.path}var qn=!1;if(r&64)if(Hn){if(r&128)throw new FS.ErrnoError(20)}else Hn=FS.mknod(e,M,0),qn=!0;if(!Hn)throw new FS.ErrnoError(44);if(FS.isChrdev(Hn.mode)&&(r&=-513),r&65536&&!FS.isDir(Hn.mode))throw new FS.ErrnoError(54);if(!qn){var Xn=FS.mayOpen(Hn,r);if(Xn)throw new FS.ErrnoError(Xn)}r&512&&!qn&&FS.truncate(Hn,0),r&=-131713;var Yn=FS.createStream({node:Hn,path:FS.getPath(Hn),flags:r,seekable:!0,position:0,stream_ops:Hn.stream_ops,ungotten:[],error:!1});return Yn.stream_ops.open&&Yn.stream_ops.open(Yn),Module.logReadFiles&&!(r&1)&&(e in FS.readFiles||(FS.readFiles[e]=1)),Yn},close(e){if(FS.isClosed(e))throw new FS.ErrnoError(8);e.getdents&&(e.getdents=null);try{e.stream_ops.close&&e.stream_ops.close(e)}catch(r){throw r}finally{FS.closeStream(e.fd)}e.fd=null},isClosed(e){return e.fd===null},llseek(e,r,M){if(FS.isClosed(e))throw new FS.ErrnoError(8);if(!e.seekable||!e.stream_ops.llseek)throw new FS.ErrnoError(70);if(M!=0&&M!=1&&M!=2)throw new FS.ErrnoError(28);return e.position=e.stream_ops.llseek(e,r,M),e.ungotten=[],e.position},read(e,r,M,Hn,$n){if(Hn<0||$n<0)throw new FS.ErrnoError(28);if(FS.isClosed(e))throw new FS.ErrnoError(8);if((e.flags&2097155)===1)throw new FS.ErrnoError(8);if(FS.isDir(e.node.mode))throw new FS.ErrnoError(31);if(!e.stream_ops.read)throw new FS.ErrnoError(28);var qn=typeof $n<"u";if(!qn)$n=e.position;else if(!e.seekable)throw new FS.ErrnoError(70);var Xn=e.stream_ops.read(e,r,M,Hn,$n);return qn||(e.position+=Xn),Xn},write(e,r,M,Hn,$n,qn){if(Hn<0||$n<0)throw new FS.ErrnoError(28);if(FS.isClosed(e))throw new FS.ErrnoError(8);if(!(e.flags&2097155))throw new FS.ErrnoError(8);if(FS.isDir(e.node.mode))throw new FS.ErrnoError(31);if(!e.stream_ops.write)throw new FS.ErrnoError(28);e.seekable&&e.flags&1024&&FS.llseek(e,0,2);var Xn=typeof $n<"u";if(!Xn)$n=e.position;else if(!e.seekable)throw new FS.ErrnoError(70);var Yn=e.stream_ops.write(e,r,M,Hn,$n,qn);return Xn||(e.position+=Yn),Yn},allocate(e,r,M){if(FS.isClosed(e))throw new FS.ErrnoError(8);if(r<0||M<=0)throw new FS.ErrnoError(28);if(!(e.flags&2097155))throw new FS.ErrnoError(8);if(!FS.isFile(e.node.mode)&&!FS.isDir(e.node.mode))throw new FS.ErrnoError(43);if(!e.stream_ops.allocate)throw new FS.ErrnoError(138);e.stream_ops.allocate(e,r,M)},mmap(e,r,M,Hn,$n){if(Hn&2&&!($n&2)&&(e.flags&2097155)!==2)throw new FS.ErrnoError(2);if((e.flags&2097155)===1)throw new FS.ErrnoError(2);if(!e.stream_ops.mmap)throw new FS.ErrnoError(43);if(!r)throw new FS.ErrnoError(28);return e.stream_ops.mmap(e,r,M,Hn,$n)},msync(e,r,M,Hn,$n){return e.stream_ops.msync?e.stream_ops.msync(e,r,M,Hn,$n):0},ioctl(e,r,M){if(!e.stream_ops.ioctl)throw new FS.ErrnoError(59);return e.stream_ops.ioctl(e,r,M)},readFile(e,r={}){if(r.flags=r.flags||0,r.encoding=r.encoding||"binary",r.encoding!=="utf8"&&r.encoding!=="binary")throw new Error(`Invalid encoding type "${r.encoding}"`);var M,Hn=FS.open(e,r.flags),$n=FS.stat(e),qn=$n.size,Xn=new Uint8Array(qn);return FS.read(Hn,Xn,0,qn,0),r.encoding==="utf8"?M=UTF8ArrayToString(Xn):r.encoding==="binary"&&(M=Xn),FS.close(Hn),M},writeFile(e,r,M={}){M.flags=M.flags||577;var Hn=FS.open(e,M.flags,M.mode);if(typeof r=="string"){var $n=new Uint8Array(lengthBytesUTF8(r)+1),qn=stringToUTF8Array(r,$n,0,$n.length);FS.write(Hn,$n,0,qn,void 0,M.canOwn)}else if(ArrayBuffer.isView(r))FS.write(Hn,r,0,r.byteLength,void 0,M.canOwn);else throw new Error("Unsupported data type");FS.close(Hn)},cwd:()=>FS.currentPath,chdir(e){var r=FS.lookupPath(e,{follow:!0});if(r.node===null)throw new FS.ErrnoError(44);if(!FS.isDir(r.node.mode))throw new FS.ErrnoError(54);var M=FS.nodePermissions(r.node,"x");if(M)throw new FS.ErrnoError(M);FS.currentPath=r.path},createDefaultDirectories(){FS.mkdir("/tmp"),FS.mkdir("/home"),FS.mkdir("/home/web_user")},createDefaultDevices(){FS.mkdir("/dev"),FS.registerDevice(FS.makedev(1,3),{read:()=>0,write:(Hn,$n,qn,Xn,Yn)=>Xn,llseek:()=>0}),FS.mkdev("/dev/null",FS.makedev(1,3)),TTY.register(FS.makedev(5,0),TTY.default_tty_ops),TTY.register(FS.makedev(6,0),TTY.default_tty1_ops),FS.mkdev("/dev/tty",FS.makedev(5,0)),FS.mkdev("/dev/tty1",FS.makedev(6,0));var e=new Uint8Array(1024),r=0,M=()=>(r===0&&(r=randomFill(e).byteLength),e[--r]);FS.createDevice("/dev","random",M),FS.createDevice("/dev","urandom",M),FS.mkdir("/dev/shm"),FS.mkdir("/dev/shm/tmp")},createSpecialDirectories(){FS.mkdir("/proc");var e=FS.mkdir("/proc/self");FS.mkdir("/proc/self/fd"),FS.mount({mount(){var r=FS.createNode(e,"fd",16895,73);return r.stream_ops={llseek:MEMFS.stream_ops.llseek},r.node_ops={lookup(M,Hn){var $n=+Hn,qn=FS.getStreamChecked($n),Xn={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>qn.path},id:$n+1};return Xn.parent=Xn,Xn},readdir(){return Array.from(FS.streams.entries()).filter(([M,Hn])=>Hn).map(([M,Hn])=>M.toString())}},r}},{},"/proc/self/fd")},createStandardStreams(e,r,M){e?FS.createDevice("/dev","stdin",e):FS.symlink("/dev/tty","/dev/stdin"),r?FS.createDevice("/dev","stdout",null,r):FS.symlink("/dev/tty","/dev/stdout"),M?FS.createDevice("/dev","stderr",null,M):FS.symlink("/dev/tty1","/dev/stderr"),FS.open("/dev/stdin",0),FS.open("/dev/stdout",1),FS.open("/dev/stderr",1)},staticInit(){FS.nameTable=new Array(4096),FS.mount(MEMFS,{},"/"),FS.createDefaultDirectories(),FS.createDefaultDevices(),FS.createSpecialDirectories(),FS.filesystems={MEMFS,IDBFS,NODEFS}},init(e,r,M){FS.initialized=!0,e??(e=Module.stdin),r??(r=Module.stdout),M??(M=Module.stderr),FS.createStandardStreams(e,r,M)},quit(){FS.initialized=!1,_fflush(0);for(var e=0;e<FS.streams.length;e++){var r=FS.streams[e];r&&FS.close(r)}},findObject(e,r){var M=FS.analyzePath(e,r);return M.exists?M.object:null},analyzePath(e,r){try{var M=FS.lookupPath(e,{follow:!r});e=M.path}catch{}var Hn={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var M=FS.lookupPath(e,{parent:!0});Hn.parentExists=!0,Hn.parentPath=M.path,Hn.parentObject=M.node,Hn.name=PATH.basename(e),M=FS.lookupPath(e,{follow:!r}),Hn.exists=!0,Hn.path=M.path,Hn.object=M.node,Hn.name=M.node.name,Hn.isRoot=M.path==="/"}catch($n){Hn.error=$n.errno}return Hn},createPath(e,r,M,Hn){e=typeof e=="string"?e:FS.getPath(e);for(var $n=r.split("/").reverse();$n.length;){var qn=$n.pop();if(qn){var Xn=PATH.join2(e,qn);try{FS.mkdir(Xn)}catch{}e=Xn}}return Xn},createFile(e,r,M,Hn,$n){var qn=PATH.join2(typeof e=="string"?e:FS.getPath(e),r),Xn=FS_getMode(Hn,$n);return FS.create(qn,Xn)},createDataFile(e,r,M,Hn,$n,qn){var Xn=r;e&&(e=typeof e=="string"?e:FS.getPath(e),Xn=r?PATH.join2(e,r):e);var Yn=FS_getMode(Hn,$n),Kn=FS.create(Xn,Yn);if(M){if(typeof M=="string"){for(var Jn=new Array(M.length),Zn=0,tr=M.length;Zn<tr;++Zn)Jn[Zn]=M.charCodeAt(Zn);M=Jn}FS.chmod(Kn,Yn|146);var lr=FS.open(Kn,577);FS.write(lr,M,0,M.length,0,qn),FS.close(lr),FS.chmod(Kn,Yn)}},createDevice(e,r,M,Hn){var $n,qn=PATH.join2(typeof e=="string"?e:FS.getPath(e),r),Xn=FS_getMode(!!M,!!Hn);($n=FS.createDevice).major??($n.major=64);var Yn=FS.makedev(FS.createDevice.major++,0);return FS.registerDevice(Yn,{open(Kn){Kn.seekable=!1},close(Kn){Hn?.buffer?.length&&Hn(10)},read(Kn,Jn,Zn,tr,lr){for(var dr=0,_r=0;_r<tr;_r++){var br;try{br=M()}catch{throw new FS.ErrnoError(29)}if(br===void 0&&dr===0)throw new FS.ErrnoError(6);if(br==null)break;dr++,Jn[Zn+_r]=br}return dr&&(Kn.node.atime=Date.now()),dr},write(Kn,Jn,Zn,tr,lr){for(var dr=0;dr<tr;dr++)try{Hn(Jn[Zn+dr])}catch{throw new FS.ErrnoError(29)}return tr&&(Kn.node.mtime=Kn.node.ctime=Date.now()),dr}}),FS.mkdev(qn,Xn,Yn)},forceLoadFile(e){if(e.isDevice||e.isFolder||e.link||e.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{e.contents=readBinary(e.url),e.usedBytes=e.contents.length}catch{throw new FS.ErrnoError(29)}},createLazyFile(e,r,M,Hn,$n){class qn{constructor(){P$1(this,"lengthKnown",!1),P$1(this,"chunks",[])}get(dr){if(!(dr>this.length-1||dr<0)){var _r=dr%this.chunkSize,br=dr/this.chunkSize|0;return this.getter(br)[_r]}}setDataGetter(dr){this.getter=dr}cacheLength(){var dr=new XMLHttpRequest;if(dr.open("HEAD",M,!1),dr.send(null),!(dr.status>=200&&dr.status<300||dr.status===304))throw new Error("Couldn't load "+M+". Status: "+dr.status);var _r=Number(dr.getResponseHeader("Content-length")),br,Sr=(br=dr.getResponseHeader("Accept-Ranges"))&&br==="bytes",hr=(br=dr.getResponseHeader("Content-Encoding"))&&br==="gzip",rr=1024*1024;Sr||(rr=_r);var ir=(yr,Ar)=>{if(yr>Ar)throw new Error("invalid range ("+yr+", "+Ar+") or no bytes requested!");if(Ar>_r-1)throw new Error("only "+_r+" bytes available! programmer error!");var Or=new XMLHttpRequest;if(Or.open("GET",M,!1),_r!==rr&&Or.setRequestHeader("Range","bytes="+yr+"-"+Ar),Or.responseType="arraybuffer",Or.overrideMimeType&&Or.overrideMimeType("text/plain; charset=x-user-defined"),Or.send(null),!(Or.status>=200&&Or.status<300||Or.status===304))throw new Error("Couldn't load "+M+". Status: "+Or.status);return Or.response!==void 0?new Uint8Array(Or.response||[]):intArrayFromString(Or.responseText||"")},fr=this;fr.setDataGetter(yr=>{var Ar=yr*rr,Or=(yr+1)*rr-1;if(Or=Math.min(Or,_r-1),typeof fr.chunks[yr]>"u"&&(fr.chunks[yr]=ir(Ar,Or)),typeof fr.chunks[yr]>"u")throw new Error("doXHR failed!");return fr.chunks[yr]}),(hr||!_r)&&(rr=_r=1,_r=this.getter(0).length,rr=_r,out("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=_r,this._chunkSize=rr,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!ENVIRONMENT_IS_WORKER)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var Xn=new qn,Yn={isDevice:!1,contents:Xn}}else var Yn={isDevice:!1,url:M};var Kn=FS.createFile(e,r,Yn,Hn,$n);Yn.contents?Kn.contents=Yn.contents:Yn.url&&(Kn.contents=null,Kn.url=Yn.url),Object.defineProperties(Kn,{usedBytes:{get:function(){return this.contents.length}}});var Jn={},Zn=Object.keys(Kn.stream_ops);Zn.forEach(lr=>{var dr=Kn.stream_ops[lr];Jn[lr]=(..._r)=>(FS.forceLoadFile(Kn),dr(..._r))});function tr(lr,dr,_r,br,Sr){var hr=lr.node.contents;if(Sr>=hr.length)return 0;var rr=Math.min(hr.length-Sr,br);if(hr.slice)for(var ir=0;ir<rr;ir++)dr[_r+ir]=hr[Sr+ir];else for(var ir=0;ir<rr;ir++)dr[_r+ir]=hr.get(Sr+ir);return rr}return Jn.read=(lr,dr,_r,br,Sr)=>(FS.forceLoadFile(Kn),tr(lr,dr,_r,br,Sr)),Jn.mmap=(lr,dr,_r,br,Sr)=>{FS.forceLoadFile(Kn);var hr=mmapAlloc(dr);if(!hr)throw new FS.ErrnoError(48);return tr(lr,HEAP8,hr,dr,_r),{ptr:hr,allocated:!0}},Kn.stream_ops=Jn,Kn}},SYSCALLS={DEFAULT_POLLMASK:5,calculateAt(e,r,M){if(PATH.isAbs(r))return r;var Hn;if(e===-100)Hn=FS.cwd();else{var $n=SYSCALLS.getStreamFromFD(e);Hn=$n.path}if(r.length==0){if(!M)throw new FS.ErrnoError(44);return Hn}return Hn+"/"+r},doStat(e,r,M){var Hn=e(r);HEAP32[M>>2]=Hn.dev,HEAP32[M+4>>2]=Hn.mode,HEAPU32[M+8>>2]=Hn.nlink,HEAP32[M+12>>2]=Hn.uid,HEAP32[M+16>>2]=Hn.gid,HEAP32[M+20>>2]=Hn.rdev,HEAP64[M+24>>3]=BigInt(Hn.size),HEAP32[M+32>>2]=4096,HEAP32[M+36>>2]=Hn.blocks;var $n=Hn.atime.getTime(),qn=Hn.mtime.getTime(),Xn=Hn.ctime.getTime();return HEAP64[M+40>>3]=BigInt(Math.floor($n/1e3)),HEAPU32[M+48>>2]=$n%1e3*1e3*1e3,HEAP64[M+56>>3]=BigInt(Math.floor(qn/1e3)),HEAPU32[M+64>>2]=qn%1e3*1e3*1e3,HEAP64[M+72>>3]=BigInt(Math.floor(Xn/1e3)),HEAPU32[M+80>>2]=Xn%1e3*1e3*1e3,HEAP64[M+88>>3]=BigInt(Hn.ino),0},doMsync(e,r,M,Hn,$n){if(!FS.isFile(r.node.mode))throw new FS.ErrnoError(43);if(Hn&2)return 0;var qn=HEAPU8.slice(e,e+M);FS.msync(r,qn,$n,M,Hn)},getStreamFromFD(e){var r=FS.getStreamChecked(e);return r},varargs:void 0,getStr(e){var r=UTF8ToString(e);return r}},___syscall__newselect=function(e,r,M,Hn,$n){try{for(var qn=0,Xn=r?HEAP32[r>>2]:0,Yn=r?HEAP32[r+4>>2]:0,Kn=M?HEAP32[M>>2]:0,Jn=M?HEAP32[M+4>>2]:0,Zn=Hn?HEAP32[Hn>>2]:0,tr=Hn?HEAP32[Hn+4>>2]:0,lr=0,dr=0,_r=0,br=0,Sr=0,hr=0,rr=(r?HEAP32[r>>2]:0)|(M?HEAP32[M>>2]:0)|(Hn?HEAP32[Hn>>2]:0),ir=(r?HEAP32[r+4>>2]:0)|(M?HEAP32[M+4>>2]:0)|(Hn?HEAP32[Hn+4>>2]:0),fr=(Fr,Ur,Dr,$r)=>Fr<32?Ur&$r:Dr&$r,yr=0;yr<e;yr++){var Ar=1<<yr%32;if(fr(yr,rr,ir,Ar)){var Or=SYSCALLS.getStreamFromFD(yr),Ir=SYSCALLS.DEFAULT_POLLMASK;if(Or.stream_ops.poll){var Mr=-1;if($n){var kr=r?HEAP32[$n>>2]:0,Pr=r?HEAP32[$n+4>>2]:0;Mr=(kr+Pr/1e6)*1e3}Ir=Or.stream_ops.poll(Or,Mr)}Ir&1&&fr(yr,Xn,Yn,Ar)&&(yr<32?lr=lr|Ar:dr=dr|Ar,qn++),Ir&4&&fr(yr,Kn,Jn,Ar)&&(yr<32?_r=_r|Ar:br=br|Ar,qn++),Ir&2&&fr(yr,Zn,tr,Ar)&&(yr<32?Sr=Sr|Ar:hr=hr|Ar,qn++)}}return r&&(HEAP32[r>>2]=lr,HEAP32[r+4>>2]=dr),M&&(HEAP32[M>>2]=_r,HEAP32[M+4>>2]=br),Hn&&(HEAP32[Hn>>2]=Sr,HEAP32[Hn+4>>2]=hr),qn}catch(Fr){if(typeof FS>"u"||Fr.name!=="ErrnoError")throw Fr;return-Fr.errno}};___syscall__newselect.sig="iipppp";var SOCKFS={websocketArgs:{},callbacks:{},on(e,r){SOCKFS.callbacks[e]=r},emit(e,r){SOCKFS.callbacks[e]?.(r)},mount(e){return SOCKFS.websocketArgs=Module.websocket||{},(Module.websocket??(Module.websocket={})).on=SOCKFS.on,FS.createNode(null,"/",16895,0)},createSocket(e,r,M){r&=-526337;var Hn=r==1;if(Hn&&M&&M!=6)throw new FS.ErrnoError(66);var $n={family:e,type:r,protocol:M,server:null,error:null,peers:{},pending:[],recv_queue:[],sock_ops:SOCKFS.websocket_sock_ops},qn=SOCKFS.nextname(),Xn=FS.createNode(SOCKFS.root,qn,49152,0);Xn.sock=$n;var Yn=FS.createStream({path:qn,node:Xn,flags:2,seekable:!1,stream_ops:SOCKFS.stream_ops});return $n.stream=Yn,$n},getSocket(e){var r=FS.getStream(e);return!r||!FS.isSocket(r.node.mode)?null:r.node.sock},stream_ops:{poll(e){var r=e.node.sock;return r.sock_ops.poll(r)},ioctl(e,r,M){var Hn=e.node.sock;return Hn.sock_ops.ioctl(Hn,r,M)},read(e,r,M,Hn,$n){var qn=e.node.sock,Xn=qn.sock_ops.recvmsg(qn,Hn);return Xn?(r.set(Xn.buffer,M),Xn.buffer.length):0},write(e,r,M,Hn,$n){var qn=e.node.sock;return qn.sock_ops.sendmsg(qn,r,M,Hn)},close(e){var r=e.node.sock;r.sock_ops.close(r)}},nextname(){return SOCKFS.nextname.current||(SOCKFS.nextname.current=0),`socket[${SOCKFS.nextname.current++}]`},websocket_sock_ops:{createPeer(e,r,M){var Hn;if(typeof r=="object"&&(Hn=r,r=null,M=null),Hn)if(Hn._socket)r=Hn._socket.remoteAddress,M=Hn._socket.remotePort;else{var $n=/ws[s]?:\/\/([^:]+):(\d+)/.exec(Hn.url);if(!$n)throw new Error("WebSocket URL must be in the format ws(s)://address:port");r=$n[1],M=parseInt($n[2],10)}else try{var qn="ws:#".replace("#","//"),Xn="binary",Yn=void 0;if(SOCKFS.websocketArgs.url&&(qn=SOCKFS.websocketArgs.url),SOCKFS.websocketArgs.subprotocol?Xn=SOCKFS.websocketArgs.subprotocol:SOCKFS.websocketArgs.subprotocol===null&&(Xn="null"),qn==="ws://"||qn==="wss://"){var Kn=r.split("/");qn=qn+Kn[0]+":"+M+"/"+Kn.slice(1).join("/")}Xn!=="null"&&(Xn=Xn.replace(/^ +| +$/g,"").split(/ *, */),Yn=Xn);var Jn;ENVIRONMENT_IS_NODE?Jn=require("ws"):Jn=WebSocket,Hn=new Jn(qn,Yn),Hn.binaryType="arraybuffer"}catch{throw new FS.ErrnoError(23)}var Zn={addr:r,port:M,socket:Hn,msg_send_queue:[]};return SOCKFS.websocket_sock_ops.addPeer(e,Zn),SOCKFS.websocket_sock_ops.handlePeerEvents(e,Zn),e.type===2&&typeof e.sport<"u"&&Zn.msg_send_queue.push(new Uint8Array([255,255,255,255,112,111,114,116,(e.sport&65280)>>8,e.sport&255])),Zn},getPeer(e,r,M){return e.peers[r+":"+M]},addPeer(e,r){e.peers[r.addr+":"+r.port]=r},removePeer(e,r){delete e.peers[r.addr+":"+r.port]},handlePeerEvents(e,r){var M=!0,Hn=function(){e.connecting=!1,SOCKFS.emit("open",e.stream.fd);try{for(var qn=r.msg_send_queue.shift();qn;)r.socket.send(qn),qn=r.msg_send_queue.shift()}catch{r.socket.close()}};function $n(qn){if(typeof qn=="string"){var Xn=new TextEncoder;qn=Xn.encode(qn)}else{if(assert(qn.byteLength!==void 0),qn.byteLength==0)return;qn=new Uint8Array(qn)}var Yn=M;if(M=!1,Yn&&qn.length===10&&qn[0]===255&&qn[1]===255&&qn[2]===255&&qn[3]===255&&qn[4]===112&&qn[5]===111&&qn[6]===114&&qn[7]===116){var Kn=qn[8]<<8|qn[9];SOCKFS.websocket_sock_ops.removePeer(e,r),r.port=Kn,SOCKFS.websocket_sock_ops.addPeer(e,r);return}e.recv_queue.push({addr:r.addr,port:r.port,data:qn}),SOCKFS.emit("message",e.stream.fd)}ENVIRONMENT_IS_NODE?(r.socket.on("open",Hn),r.socket.on("message",function(qn,Xn){Xn&&$n(new Uint8Array(qn).buffer)}),r.socket.on("close",function(){SOCKFS.emit("close",e.stream.fd)}),r.socket.on("error",function(qn){e.error=14,SOCKFS.emit("error",[e.stream.fd,e.error,"ECONNREFUSED: Connection refused"])})):(r.socket.onopen=Hn,r.socket.onclose=function(){SOCKFS.emit("close",e.stream.fd)},r.socket.onmessage=function(qn){$n(qn.data)},r.socket.onerror=function(qn){e.error=14,SOCKFS.emit("error",[e.stream.fd,e.error,"ECONNREFUSED: Connection refused"])})},poll(e){if(e.type===1&&e.server)return e.pending.length?65:0;var r=0,M=e.type===1?SOCKFS.websocket_sock_ops.getPeer(e,e.daddr,e.dport):null;return(e.recv_queue.length||!M||M&&M.socket.readyState===M.socket.CLOSING||M&&M.socket.readyState===M.socket.CLOSED)&&(r|=65),(!M||M&&M.socket.readyState===M.socket.OPEN)&&(r|=4),(M&&M.socket.readyState===M.socket.CLOSING||M&&M.socket.readyState===M.socket.CLOSED)&&(e.connecting?r|=4:r|=16),r},ioctl(e,r,M){if(r===21531){var Hn=0;return e.recv_queue.length&&(Hn=e.recv_queue[0].data.length),HEAP32[M>>2]=Hn,0}else return 28},close(e){if(e.server){try{e.server.close()}catch{}e.server=null}for(var r=Object.keys(e.peers),M=0;M<r.length;M++){var Hn=e.peers[r[M]];try{Hn.socket.close()}catch{}SOCKFS.websocket_sock_ops.removePeer(e,Hn)}return 0},bind(e,r,M){if(typeof e.saddr<"u"||typeof e.sport<"u")throw new FS.ErrnoError(28);if(e.saddr=r,e.sport=M,e.type===2){e.server&&(e.server.close(),e.server=null);try{e.sock_ops.listen(e,0)}catch(Hn){if(Hn.name!=="ErrnoError"||Hn.errno!==138)throw Hn}}},connect(e,r,M){if(e.server)throw new FS.ErrnoError(138);if(typeof e.daddr<"u"&&typeof e.dport<"u"){var Hn=SOCKFS.websocket_sock_ops.getPeer(e,e.daddr,e.dport);if(Hn)throw Hn.socket.readyState===Hn.socket.CONNECTING?new FS.ErrnoError(7):new FS.ErrnoError(30)}var $n=SOCKFS.websocket_sock_ops.createPeer(e,r,M);e.daddr=$n.addr,e.dport=$n.port,e.connecting=!0},listen(e,r){if(!ENVIRONMENT_IS_NODE)throw new FS.ErrnoError(138);if(e.server)throw new FS.ErrnoError(28);var M=require("ws").Server,Hn=e.saddr;e.server=new M({host:Hn,port:e.sport}),SOCKFS.emit("listen",e.stream.fd),e.server.on("connection",function($n){if(e.type===1){var qn=SOCKFS.createSocket(e.family,e.type,e.protocol),Xn=SOCKFS.websocket_sock_ops.createPeer(qn,$n);qn.daddr=Xn.addr,qn.dport=Xn.port,e.pending.push(qn),SOCKFS.emit("connection",qn.stream.fd)}else SOCKFS.websocket_sock_ops.createPeer(e,$n),SOCKFS.emit("connection",e.stream.fd)}),e.server.on("close",function(){SOCKFS.emit("close",e.stream.fd),e.server=null}),e.server.on("error",function($n){e.error=23,SOCKFS.emit("error",[e.stream.fd,e.error,"EHOSTUNREACH: Host is unreachable"])})},accept(e){if(!e.server||!e.pending.length)throw new FS.ErrnoError(28);var r=e.pending.shift();return r.stream.flags=e.stream.flags,r},getname(e,r){var M,Hn;if(r){if(e.daddr===void 0||e.dport===void 0)throw new FS.ErrnoError(53);M=e.daddr,Hn=e.dport}else M=e.saddr||0,Hn=e.sport||0;return{addr:M,port:Hn}},sendmsg(e,r,M,Hn,$n,qn){if(e.type===2){if(($n===void 0||qn===void 0)&&($n=e.daddr,qn=e.dport),$n===void 0||qn===void 0)throw new FS.ErrnoError(17)}else $n=e.daddr,qn=e.dport;var Xn=SOCKFS.websocket_sock_ops.getPeer(e,$n,qn);if(e.type===1&&(!Xn||Xn.socket.readyState===Xn.socket.CLOSING||Xn.socket.readyState===Xn.socket.CLOSED))throw new FS.ErrnoError(53);ArrayBuffer.isView(r)&&(M+=r.byteOffset,r=r.buffer);var Yn=r.slice(M,M+Hn);if(!Xn||Xn.socket.readyState!==Xn.socket.OPEN)return e.type===2&&(!Xn||Xn.socket.readyState===Xn.socket.CLOSING||Xn.socket.readyState===Xn.socket.CLOSED)&&(Xn=SOCKFS.websocket_sock_ops.createPeer(e,$n,qn)),Xn.msg_send_queue.push(Yn),Hn;try{return Xn.socket.send(Yn),Hn}catch{throw new FS.ErrnoError(28)}},recvmsg(e,r){if(e.type===1&&e.server)throw new FS.ErrnoError(53);var M=e.recv_queue.shift();if(!M){if(e.type===1){var Hn=SOCKFS.websocket_sock_ops.getPeer(e,e.daddr,e.dport);if(!Hn)throw new FS.ErrnoError(53);if(Hn.socket.readyState===Hn.socket.CLOSING||Hn.socket.readyState===Hn.socket.CLOSED)return null;throw new FS.ErrnoError(6)}throw new FS.ErrnoError(6)}var $n=M.data.byteLength||M.data.length,qn=M.data.byteOffset||0,Xn=M.data.buffer||M.data,Yn=Math.min(r,$n),Kn={buffer:new Uint8Array(Xn,qn,Yn),addr:M.addr,port:M.port};if(e.type===1&&Yn<$n){var Jn=$n-Yn;M.data=new Uint8Array(Xn,qn+Yn,Jn),e.recv_queue.unshift(M)}return Kn}}},getSocketFromFD=e=>{var r=SOCKFS.getSocket(e);if(!r)throw new FS.ErrnoError(8);return r},inetNtop4=e=>(e&255)+"."+(e>>8&255)+"."+(e>>16&255)+"."+(e>>24&255),inetNtop6=e=>{var r="",M=0,Hn=0,$n=0,qn=0,Xn=0,Yn=0,Kn=[e[0]&65535,e[0]>>16,e[1]&65535,e[1]>>16,e[2]&65535,e[2]>>16,e[3]&65535,e[3]>>16],Jn=!0,Zn="";for(Yn=0;Yn<5;Yn++)if(Kn[Yn]!==0){Jn=!1;break}if(Jn){if(Zn=inetNtop4(Kn[6]|Kn[7]<<16),Kn[5]===-1)return r="::ffff:",r+=Zn,r;if(Kn[5]===0)return r="::",Zn==="0.0.0.0"&&(Zn=""),Zn==="0.0.0.1"&&(Zn="1"),r+=Zn,r}for(M=0;M<8;M++)Kn[M]===0&&(M-$n>1&&(Xn=0),$n=M,Xn++),Xn>Hn&&(Hn=Xn,qn=M-Hn+1);for(M=0;M<8;M++){if(Hn>1&&Kn[M]===0&&M>=qn&&M<qn+Hn){M===qn&&(r+=":",qn===0&&(r+=":"));continue}r+=Number(_ntohs(Kn[M]&65535)).toString(16),r+=M<7?":":""}return r},readSockaddr=(e,r)=>{var M=HEAP16[e>>1],Hn=_ntohs(HEAPU16[e+2>>1]),$n;switch(M){case 2:if(r!==16)return{errno:28};$n=HEAP32[e+4>>2],$n=inetNtop4($n);break;case 10:if(r!==28)return{errno:28};$n=[HEAP32[e+8>>2],HEAP32[e+12>>2],HEAP32[e+16>>2],HEAP32[e+20>>2]],$n=inetNtop6($n);break;default:return{errno:5}}return{family:M,addr:$n,port:Hn}},inetPton4=e=>{for(var r=e.split("."),M=0;M<4;M++){var Hn=Number(r[M]);if(isNaN(Hn))return null;r[M]=Hn}return(r[0]|r[1]<<8|r[2]<<16|r[3]<<24)>>>0},jstoi_q=e=>parseInt(e),inetPton6=e=>{var r,M,Hn,$n,qn=/^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i,Xn=[];if(!qn.test(e))return null;if(e==="::")return[0,0,0,0,0,0,0,0];for(e.startsWith("::")?e=e.replace("::","Z:"):e=e.replace("::",":Z:"),e.indexOf(".")>0?(e=e.replace(new RegExp("[.]","g"),":"),r=e.split(":"),r[r.length-4]=jstoi_q(r[r.length-4])+jstoi_q(r[r.length-3])*256,r[r.length-3]=jstoi_q(r[r.length-2])+jstoi_q(r[r.length-1])*256,r=r.slice(0,r.length-2)):r=e.split(":"),Hn=0,$n=0,M=0;M<r.length;M++)if(typeof r[M]=="string")if(r[M]==="Z"){for($n=0;$n<8-r.length+1;$n++)Xn[M+$n]=0;Hn=$n-1}else Xn[M+Hn]=_htons(parseInt(r[M],16));else Xn[M+Hn]=r[M];return[Xn[1]<<16|Xn[0],Xn[3]<<16|Xn[2],Xn[5]<<16|Xn[4],Xn[7]<<16|Xn[6]]},DNS={address_map:{id:1,addrs:{},names:{}},lookup_name(e){var r=inetPton4(e);if(r!==null||(r=inetPton6(e),r!==null))return e;var M;if(DNS.address_map.addrs[e])M=DNS.address_map.addrs[e];else{var Hn=DNS.address_map.id++;assert(Hn<65535,"exceeded max address mappings of 65535"),M="172.29."+(Hn&255)+"."+(Hn&65280),DNS.address_map.names[M]=e,DNS.address_map.addrs[e]=M}return M},lookup_addr(e){return DNS.address_map.names[e]?DNS.address_map.names[e]:null}},getSocketAddress=(e,r)=>{var M=readSockaddr(e,r);if(M.errno)throw new FS.ErrnoError(M.errno);return M.addr=DNS.lookup_addr(M.addr)||M.addr,M};function ___syscall_bind(e,r,M,Hn,$n,qn){try{var Xn=getSocketFromFD(e),Yn=getSocketAddress(r,M);return Xn.sock_ops.bind(Xn,Yn.addr,Yn.port),0}catch(Kn){if(typeof FS>"u"||Kn.name!=="ErrnoError")throw Kn;return-Kn.errno}}___syscall_bind.sig="iippiii";function ___syscall_chdir(e){try{return e=SYSCALLS.getStr(e),FS.chdir(e),0}catch(r){if(typeof FS>"u"||r.name!=="ErrnoError")throw r;return-r.errno}}___syscall_chdir.sig="ip";function ___syscall_chmod(e,r){try{return e=SYSCALLS.getStr(e),FS.chmod(e,r),0}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}___syscall_chmod.sig="ipi";function ___syscall_dup(e){try{var r=SYSCALLS.getStreamFromFD(e);return FS.dupStream(r).fd}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}___syscall_dup.sig="ii";function ___syscall_dup3(e,r,M){try{var Hn=SYSCALLS.getStreamFromFD(e);if(Hn.fd===r)return-28;if(r<0||r>=FS.MAX_OPEN_FDS)return-8;var $n=FS.getStream(r);return $n&&FS.close($n),FS.dupStream(Hn,r).fd}catch(qn){if(typeof FS>"u"||qn.name!=="ErrnoError")throw qn;return-qn.errno}}___syscall_dup3.sig="iiii";function ___syscall_faccessat(e,r,M,Hn){try{if(r=SYSCALLS.getStr(r),r=SYSCALLS.calculateAt(e,r),M&-8)return-28;var $n=FS.lookupPath(r,{follow:!0}),qn=$n.node;if(!qn)return-44;var Xn="";return M&4&&(Xn+="r"),M&2&&(Xn+="w"),M&1&&(Xn+="x"),Xn&&FS.nodePermissions(qn,Xn)?-2:0}catch(Yn){if(typeof FS>"u"||Yn.name!=="ErrnoError")throw Yn;return-Yn.errno}}___syscall_faccessat.sig="iipii";var ___syscall_fadvise64=(e,r,M,Hn)=>0;___syscall_fadvise64.sig="iijji";var INT53_MAX=9007199254740992,INT53_MIN=-9007199254740992,bigintToI53Checked=e=>e<INT53_MIN||e>INT53_MAX?NaN:Number(e);function ___syscall_fallocate(e,r,M,Hn){M=bigintToI53Checked(M),Hn=bigintToI53Checked(Hn);try{if(isNaN(M))return 61;var $n=SYSCALLS.getStreamFromFD(e);return FS.allocate($n,M,Hn),0}catch(qn){if(typeof FS>"u"||qn.name!=="ErrnoError")throw qn;return-qn.errno}}___syscall_fallocate.sig="iiijj";var syscallGetVarargI=()=>{var e=HEAP32[+SYSCALLS.varargs>>2];return SYSCALLS.varargs+=4,e},syscallGetVarargP=syscallGetVarargI;function ___syscall_fcntl64(e,r,M){SYSCALLS.varargs=M;try{var Hn=SYSCALLS.getStreamFromFD(e);switch(r){case 0:{var $n=syscallGetVarargI();if($n<0)return-28;for(;FS.streams[$n];)$n++;var qn;return qn=FS.dupStream(Hn,$n),qn.fd}case 1:case 2:return 0;case 3:return Hn.flags;case 4:{var $n=syscallGetVarargI();return Hn.flags|=$n,0}case 12:{var $n=syscallGetVarargP(),Xn=0;return HEAP16[$n+Xn>>1]=2,0}case 13:case 14:return 0}return-28}catch(Yn){if(typeof FS>"u"||Yn.name!=="ErrnoError")throw Yn;return-Yn.errno}}___syscall_fcntl64.sig="iiip";function ___syscall_fdatasync(e){try{var r=SYSCALLS.getStreamFromFD(e);return 0}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}___syscall_fdatasync.sig="ii";function ___syscall_fstat64(e,r){try{var M=SYSCALLS.getStreamFromFD(e);return SYSCALLS.doStat(FS.stat,M.path,r)}catch(Hn){if(typeof FS>"u"||Hn.name!=="ErrnoError")throw Hn;return-Hn.errno}}___syscall_fstat64.sig="iip";function ___syscall_ftruncate64(e,r){r=bigintToI53Checked(r);try{return isNaN(r)?61:(FS.ftruncate(e,r),0)}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}___syscall_ftruncate64.sig="iij";var stringToUTF8=(e,r,M)=>stringToUTF8Array(e,HEAPU8,r,M);function ___syscall_getcwd(e,r){try{if(r===0)return-28;var M=FS.cwd(),Hn=lengthBytesUTF8(M)+1;return r<Hn?-68:(stringToUTF8(M,e,r),Hn)}catch($n){if(typeof FS>"u"||$n.name!=="ErrnoError")throw $n;return-$n.errno}}___syscall_getcwd.sig="ipp";function ___syscall_getdents64(e,r,M){try{var Hn=SYSCALLS.getStreamFromFD(e);Hn.getdents||(Hn.getdents=FS.readdir(Hn.path));for(var $n=280,qn=0,Xn=FS.llseek(Hn,0,1),Yn=Math.floor(Xn/$n),Kn=Math.min(Hn.getdents.length,Yn+Math.floor(M/$n)),Jn=Yn;Jn<Kn;Jn++){var Zn,tr,lr=Hn.getdents[Jn];if(lr===".")Zn=Hn.node.id,tr=4;else if(lr===".."){var dr=FS.lookupPath(Hn.path,{parent:!0});Zn=dr.node.id,tr=4}else{var _r;try{_r=FS.lookupNode(Hn.node,lr)}catch(br){if(br?.errno===28)continue;throw br}Zn=_r.id,tr=FS.isChrdev(_r.mode)?2:FS.isDir(_r.mode)?4:FS.isLink(_r.mode)?10:8}HEAP64[r+qn>>3]=BigInt(Zn),HEAP64[r+qn+8>>3]=BigInt((Jn+1)*$n),HEAP16[r+qn+16>>1]=280,HEAP8[r+qn+18]=tr,stringToUTF8(lr,r+qn+19,256),qn+=$n}return FS.llseek(Hn,Jn*$n,0),qn}catch(br){if(typeof FS>"u"||br.name!=="ErrnoError")throw br;return-br.errno}}___syscall_getdents64.sig="iipp";function ___syscall_ioctl(e,r,M){SYSCALLS.varargs=M;try{var Hn=SYSCALLS.getStreamFromFD(e);switch(r){case 21509:return Hn.tty?0:-59;case 21505:{if(!Hn.tty)return-59;if(Hn.tty.ops.ioctl_tcgets){var $n=Hn.tty.ops.ioctl_tcgets(Hn),qn=syscallGetVarargP();HEAP32[qn>>2]=$n.c_iflag||0,HEAP32[qn+4>>2]=$n.c_oflag||0,HEAP32[qn+8>>2]=$n.c_cflag||0,HEAP32[qn+12>>2]=$n.c_lflag||0;for(var Xn=0;Xn<32;Xn++)HEAP8[qn+Xn+17]=$n.c_cc[Xn]||0;return 0}return 0}case 21510:case 21511:case 21512:return Hn.tty?0:-59;case 21506:case 21507:case 21508:{if(!Hn.tty)return-59;if(Hn.tty.ops.ioctl_tcsets){for(var qn=syscallGetVarargP(),Yn=HEAP32[qn>>2],Kn=HEAP32[qn+4>>2],Jn=HEAP32[qn+8>>2],Zn=HEAP32[qn+12>>2],tr=[],Xn=0;Xn<32;Xn++)tr.push(HEAP8[qn+Xn+17]);return Hn.tty.ops.ioctl_tcsets(Hn.tty,r,{c_iflag:Yn,c_oflag:Kn,c_cflag:Jn,c_lflag:Zn,c_cc:tr})}return 0}case 21519:{if(!Hn.tty)return-59;var qn=syscallGetVarargP();return HEAP32[qn>>2]=0,0}case 21520:return Hn.tty?-28:-59;case 21531:{var qn=syscallGetVarargP();return FS.ioctl(Hn,r,qn)}case 21523:{if(!Hn.tty)return-59;if(Hn.tty.ops.ioctl_tiocgwinsz){var lr=Hn.tty.ops.ioctl_tiocgwinsz(Hn.tty),qn=syscallGetVarargP();HEAP16[qn>>1]=lr[0],HEAP16[qn+2>>1]=lr[1]}return 0}case 21524:return Hn.tty?0:-59;case 21515:return Hn.tty?0:-59;default:return-28}}catch(dr){if(typeof FS>"u"||dr.name!=="ErrnoError")throw dr;return-dr.errno}}___syscall_ioctl.sig="iiip";function ___syscall_lstat64(e,r){try{return e=SYSCALLS.getStr(e),SYSCALLS.doStat(FS.lstat,e,r)}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}___syscall_lstat64.sig="ipp";function ___syscall_mkdirat(e,r,M){try{return r=SYSCALLS.getStr(r),r=SYSCALLS.calculateAt(e,r),FS.mkdir(r,M,0),0}catch(Hn){if(typeof FS>"u"||Hn.name!=="ErrnoError")throw Hn;return-Hn.errno}}___syscall_mkdirat.sig="iipi";function ___syscall_newfstatat(e,r,M,Hn){try{r=SYSCALLS.getStr(r);var $n=Hn&256,qn=Hn&4096;return Hn=Hn&-6401,r=SYSCALLS.calculateAt(e,r,qn),SYSCALLS.doStat($n?FS.lstat:FS.stat,r,M)}catch(Xn){if(typeof FS>"u"||Xn.name!=="ErrnoError")throw Xn;return-Xn.errno}}___syscall_newfstatat.sig="iippi";function ___syscall_openat(e,r,M,Hn){SYSCALLS.varargs=Hn;try{r=SYSCALLS.getStr(r),r=SYSCALLS.calculateAt(e,r);var $n=Hn?syscallGetVarargI():0;return FS.open(r,M,$n).fd}catch(qn){if(typeof FS>"u"||qn.name!=="ErrnoError")throw qn;return-qn.errno}}___syscall_openat.sig="iipip";var PIPEFS={BUCKET_BUFFER_SIZE:8192,mount(e){return FS.createNode(null,"/",16895,0)},createPipe(){var e={buckets:[],refcnt:2};e.buckets.push({buffer:new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE),offset:0,roffset:0});var r=PIPEFS.nextname(),M=PIPEFS.nextname(),Hn=FS.createNode(PIPEFS.root,r,4096,0),$n=FS.createNode(PIPEFS.root,M,4096,0);Hn.pipe=e,$n.pipe=e;var qn=FS.createStream({path:r,node:Hn,flags:0,seekable:!1,stream_ops:PIPEFS.stream_ops});Hn.stream=qn;var Xn=FS.createStream({path:M,node:$n,flags:1,seekable:!1,stream_ops:PIPEFS.stream_ops});return $n.stream=Xn,{readable_fd:qn.fd,writable_fd:Xn.fd}},stream_ops:{poll(e){var r=e.node.pipe;if((e.flags&2097155)===1)return 260;if(r.buckets.length>0)for(var M=0;M<r.buckets.length;M++){var Hn=r.buckets[M];if(Hn.offset-Hn.roffset>0)return 65}return 0},ioctl(e,r,M){return 28},fsync(e){return 28},read(e,r,M,Hn,$n){for(var qn=e.node.pipe,Xn=0,Yn=0;Yn<qn.buckets.length;Yn++){var Kn=qn.buckets[Yn];Xn+=Kn.offset-Kn.roffset}var Jn=r.subarray(M,M+Hn);if(Hn<=0)return 0;if(Xn==0)throw new FS.ErrnoError(6);for(var Zn=Math.min(Xn,Hn),tr=Zn,lr=0,Yn=0;Yn<qn.buckets.length;Yn++){var dr=qn.buckets[Yn],_r=dr.offset-dr.roffset;if(Zn<=_r){var br=dr.buffer.subarray(dr.roffset,dr.offset);Zn<_r?(br=br.subarray(0,Zn),dr.roffset+=Zn):lr++,Jn.set(br);break}else{var br=dr.buffer.subarray(dr.roffset,dr.offset);Jn.set(br),Jn=Jn.subarray(br.byteLength),Zn-=br.byteLength,lr++}}return lr&&lr==qn.buckets.length&&(lr--,qn.buckets[lr].offset=0,qn.buckets[lr].roffset=0),qn.buckets.splice(0,lr),tr},write(e,r,M,Hn,$n){var qn=e.node.pipe,Xn=r.subarray(M,M+Hn),Yn=Xn.byteLength;if(Yn<=0)return 0;var Kn=null;qn.buckets.length==0?(Kn={buffer:new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE),offset:0,roffset:0},qn.buckets.push(Kn)):Kn=qn.buckets[qn.buckets.length-1],assert(Kn.offset<=PIPEFS.BUCKET_BUFFER_SIZE);var Jn=PIPEFS.BUCKET_BUFFER_SIZE-Kn.offset;if(Jn>=Yn)return Kn.buffer.set(Xn,Kn.offset),Kn.offset+=Yn,Yn;Jn>0&&(Kn.buffer.set(Xn.subarray(0,Jn),Kn.offset),Kn.offset+=Jn,Xn=Xn.subarray(Jn,Xn.byteLength));for(var Zn=Xn.byteLength/PIPEFS.BUCKET_BUFFER_SIZE|0,tr=Xn.byteLength%PIPEFS.BUCKET_BUFFER_SIZE,lr=0;lr<Zn;lr++){var dr={buffer:new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE),offset:PIPEFS.BUCKET_BUFFER_SIZE,roffset:0};qn.buckets.push(dr),dr.buffer.set(Xn.subarray(0,PIPEFS.BUCKET_BUFFER_SIZE)),Xn=Xn.subarray(PIPEFS.BUCKET_BUFFER_SIZE,Xn.byteLength)}if(tr>0){var dr={buffer:new Uint8Array(PIPEFS.BUCKET_BUFFER_SIZE),offset:Xn.byteLength,roffset:0};qn.buckets.push(dr),dr.buffer.set(Xn)}return Yn},close(e){var r=e.node.pipe;r.refcnt--,r.refcnt===0&&(r.buckets=null)}},nextname(){return PIPEFS.nextname.current||(PIPEFS.nextname.current=0),"pipe["+PIPEFS.nextname.current+++"]"}};function ___syscall_pipe(e){try{if(e==0)throw new FS.ErrnoError(21);var r=PIPEFS.createPipe();return HEAP32[e>>2]=r.readable_fd,HEAP32[e+4>>2]=r.writable_fd,0}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}___syscall_pipe.sig="ip";function ___syscall_readlinkat(e,r,M,Hn){try{if(r=SYSCALLS.getStr(r),r=SYSCALLS.calculateAt(e,r),Hn<=0)return-28;var $n=FS.readlink(r),qn=Math.min(Hn,lengthBytesUTF8($n)),Xn=HEAP8[M+qn];return stringToUTF8($n,M,Hn+1),HEAP8[M+qn]=Xn,qn}catch(Yn){if(typeof FS>"u"||Yn.name!=="ErrnoError")throw Yn;return-Yn.errno}}___syscall_readlinkat.sig="iippp";var writeSockaddr=(e,r,M,Hn,$n)=>{switch(r){case 2:M=inetPton4(M),zeroMemory(e,16),$n&&(HEAP32[$n>>2]=16),HEAP16[e>>1]=r,HEAP32[e+4>>2]=M,HEAP16[e+2>>1]=_htons(Hn);break;case 10:M=inetPton6(M),zeroMemory(e,28),$n&&(HEAP32[$n>>2]=28),HEAP32[e>>2]=r,HEAP32[e+8>>2]=M[0],HEAP32[e+12>>2]=M[1],HEAP32[e+16>>2]=M[2],HEAP32[e+20>>2]=M[3],HEAP16[e+2>>1]=_htons(Hn);break;default:return 5}return 0};function ___syscall_recvfrom(e,r,M,Hn,$n,qn){try{var Xn=getSocketFromFD(e),Yn=Xn.sock_ops.recvmsg(Xn,M);if(!Yn)return 0;if($n)var Kn=writeSockaddr($n,Xn.family,DNS.lookup_name(Yn.addr),Yn.port,qn);return HEAPU8.set(Yn.buffer,r),Yn.buffer.byteLength}catch(Jn){if(typeof FS>"u"||Jn.name!=="ErrnoError")throw Jn;return-Jn.errno}}___syscall_recvfrom.sig="iippipp";function ___syscall_renameat(e,r,M,Hn){try{return r=SYSCALLS.getStr(r),Hn=SYSCALLS.getStr(Hn),r=SYSCALLS.calculateAt(e,r),Hn=SYSCALLS.calculateAt(M,Hn),FS.rename(r,Hn),0}catch($n){if(typeof FS>"u"||$n.name!=="ErrnoError")throw $n;return-$n.errno}}___syscall_renameat.sig="iipip";function ___syscall_rmdir(e){try{return e=SYSCALLS.getStr(e),FS.rmdir(e),0}catch(r){if(typeof FS>"u"||r.name!=="ErrnoError")throw r;return-r.errno}}___syscall_rmdir.sig="ip";function ___syscall_sendto(e,r,M,Hn,$n,qn){try{var Xn=getSocketFromFD(e);if(!$n)return FS.write(Xn.stream,HEAP8,r,M);var Yn=getSocketAddress($n,qn);return Xn.sock_ops.sendmsg(Xn,HEAP8,r,M,Yn.addr,Yn.port)}catch(Kn){if(typeof FS>"u"||Kn.name!=="ErrnoError")throw Kn;return-Kn.errno}}___syscall_sendto.sig="iippipp";function ___syscall_socket(e,r,M){try{var Hn=SOCKFS.createSocket(e,r,M);return Hn.stream.fd}catch($n){if(typeof FS>"u"||$n.name!=="ErrnoError")throw $n;return-$n.errno}}___syscall_socket.sig="iiiiiii";function ___syscall_stat64(e,r){try{return e=SYSCALLS.getStr(e),SYSCALLS.doStat(FS.stat,e,r)}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}___syscall_stat64.sig="ipp";function ___syscall_symlinkat(e,r,M){try{return e=SYSCALLS.getStr(e),M=SYSCALLS.getStr(M),M=SYSCALLS.calculateAt(r,M),FS.symlink(e,M),0}catch(Hn){if(typeof FS>"u"||Hn.name!=="ErrnoError")throw Hn;return-Hn.errno}}___syscall_symlinkat.sig="ipip";function ___syscall_truncate64(e,r){r=bigintToI53Checked(r);try{return isNaN(r)?61:(e=SYSCALLS.getStr(e),FS.truncate(e,r),0)}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}___syscall_truncate64.sig="ipj";function ___syscall_unlinkat(e,r,M){try{return r=SYSCALLS.getStr(r),r=SYSCALLS.calculateAt(e,r),M===0?FS.unlink(r):M===512?FS.rmdir(r):abort("Invalid flags passed to unlinkat"),0}catch(Hn){if(typeof FS>"u"||Hn.name!=="ErrnoError")throw Hn;return-Hn.errno}}___syscall_unlinkat.sig="iipi";var ___table_base=new WebAssembly.Global({value:"i32",mutable:!1},1);Module.___table_base=___table_base;var __abort_js=()=>abort("");__abort_js.sig="v";var ENV={},stackAlloc=e=>__emscripten_stack_alloc(e),stringToUTF8OnStack=e=>{var r=lengthBytesUTF8(e)+1,M=stackAlloc(r);return stringToUTF8(e,M,r),M},dlSetError=e=>{var r=stackSave(),M=stringToUTF8OnStack(e);___dl_seterr(M,0),stackRestore(r)},dlopenInternal=(e,r)=>{var M=UTF8ToString(e+36),Hn=HEAP32[e+4>>2];M=PATH.normalize(M);var $n=!!(Hn&256),qn=$n?null:{},Xn={global:$n,nodelete:!!(Hn&4096),loadAsync:r.loadAsync};try{return loadDynamicLibrary(M,Xn,qn,e)}catch(Yn){return dlSetError(`Could not load dynamic lib: ${M}
${Yn}`),0}},__dlopen_js=e=>dlopenInternal(e,{loadAsync:!1});__dlopen_js.sig="pp";var __dlsym_js=(e,r,M)=>{r=UTF8ToString(r);var Hn,$n,qn=LDSO.loadedLibsByHandle[e];if(!qn.exports.hasOwnProperty(r)||qn.exports[r].stub)return dlSetError(`Tried to lookup unknown symbol "${r}" in dynamic lib: ${qn.name}`),0;if($n=Object.keys(qn.exports).indexOf(r),Hn=qn.exports[r],typeof Hn=="function"){var Xn=getFunctionAddress(Hn);Xn?Hn=Xn:(Hn=addFunction(Hn,Hn.sig),HEAPU32[M>>2]=$n)}return Hn};__dlsym_js.sig="pppp";var __emscripten_memcpy_js=(e,r,M)=>HEAPU8.copyWithin(e,r,r+M);__emscripten_memcpy_js.sig="vppp";var runtimeKeepaliveCounter=0,__emscripten_runtime_keepalive_clear=()=>{noExitRuntime=!1,runtimeKeepaliveCounter=0};__emscripten_runtime_keepalive_clear.sig="v";var __emscripten_system=e=>{if(ENVIRONMENT_IS_NODE){if(!e)return 1;var r=UTF8ToString(e);if(!r.length)return 0;var M=require("child_process"),Hn=M.spawnSync(r,[],{shell:!0,stdio:"inherit"}),$n=(Xn,Yn)=>Xn<<8|Yn;if(Hn.status===null){var qn=Xn=>{switch(Xn){case"SIGHUP":return 1;case"SIGQUIT":return 3;case"SIGFPE":return 8;case"SIGKILL":return 9;case"SIGALRM":return 14;case"SIGTERM":return 15;default:return 2}};return $n(0,qn(Hn.signal))}return $n(Hn.status,0)}return e?-52:0};__emscripten_system.sig="ip";var __emscripten_throw_longjmp=()=>{throw 1/0};__emscripten_throw_longjmp.sig="v";function __gmtime_js(e,r){e=bigintToI53Checked(e);var M=new Date(e*1e3);HEAP32[r>>2]=M.getUTCSeconds(),HEAP32[r+4>>2]=M.getUTCMinutes(),HEAP32[r+8>>2]=M.getUTCHours(),HEAP32[r+12>>2]=M.getUTCDate(),HEAP32[r+16>>2]=M.getUTCMonth(),HEAP32[r+20>>2]=M.getUTCFullYear()-1900,HEAP32[r+24>>2]=M.getUTCDay();var Hn=Date.UTC(M.getUTCFullYear(),0,1,0,0,0,0),$n=(M.getTime()-Hn)/(1e3*60*60*24)|0;HEAP32[r+28>>2]=$n}__gmtime_js.sig="vjp";var isLeapYear=e=>e%4===0&&(e%100!==0||e%400===0),MONTH_DAYS_LEAP_CUMULATIVE=[0,31,60,91,121,152,182,213,244,274,305,335],MONTH_DAYS_REGULAR_CUMULATIVE=[0,31,59,90,120,151,181,212,243,273,304,334],ydayFromDate=e=>{var r=isLeapYear(e.getFullYear()),M=r?MONTH_DAYS_LEAP_CUMULATIVE:MONTH_DAYS_REGULAR_CUMULATIVE,Hn=M[e.getMonth()]+e.getDate()-1;return Hn};function __localtime_js(e,r){e=bigintToI53Checked(e);var M=new Date(e*1e3);HEAP32[r>>2]=M.getSeconds(),HEAP32[r+4>>2]=M.getMinutes(),HEAP32[r+8>>2]=M.getHours(),HEAP32[r+12>>2]=M.getDate(),HEAP32[r+16>>2]=M.getMonth(),HEAP32[r+20>>2]=M.getFullYear()-1900,HEAP32[r+24>>2]=M.getDay();var Hn=ydayFromDate(M)|0;HEAP32[r+28>>2]=Hn,HEAP32[r+36>>2]=-(M.getTimezoneOffset()*60);var $n=new Date(M.getFullYear(),0,1),qn=new Date(M.getFullYear(),6,1).getTimezoneOffset(),Xn=$n.getTimezoneOffset(),Yn=(qn!=Xn&&M.getTimezoneOffset()==Math.min(Xn,qn))|0;HEAP32[r+32>>2]=Yn}__localtime_js.sig="vjp";function __mmap_js(e,r,M,Hn,$n,qn,Xn){$n=bigintToI53Checked($n);try{if(isNaN($n))return 61;var Yn=SYSCALLS.getStreamFromFD(Hn),Kn=FS.mmap(Yn,e,$n,r,M),Jn=Kn.ptr;return HEAP32[qn>>2]=Kn.allocated,HEAPU32[Xn>>2]=Jn,0}catch(Zn){if(typeof FS>"u"||Zn.name!=="ErrnoError")throw Zn;return-Zn.errno}}__mmap_js.sig="ipiiijpp";function __munmap_js(e,r,M,Hn,$n,qn){qn=bigintToI53Checked(qn);try{var Xn=SYSCALLS.getStreamFromFD($n);M&2&&SYSCALLS.doMsync(e,Xn,r,Hn,qn)}catch(Yn){if(typeof FS>"u"||Yn.name!=="ErrnoError")throw Yn;return-Yn.errno}}__munmap_js.sig="ippiiij";var timers={},handleException=e=>{if(e instanceof ExitStatus||e=="unwind")return EXITSTATUS;quit_(1,e)},keepRuntimeAlive=()=>noExitRuntime||runtimeKeepaliveCounter>0,_proc_exit=e=>{EXITSTATUS=e,keepRuntimeAlive()||(Module.onExit?.(e),ABORT=!0),quit_(e,new ExitStatus(e))};_proc_exit.sig="vi";var exitJS=(e,r)=>{EXITSTATUS=e,_proc_exit(e)},_exit=exitJS;_exit.sig="vi";var maybeExit=()=>{if(!keepRuntimeAlive())try{_exit(EXITSTATUS)}catch(e){handleException(e)}},callUserCallback=e=>{if(!ABORT)try{e(),maybeExit()}catch(r){handleException(r)}},_emscripten_get_now=()=>performance.now();_emscripten_get_now.sig="d";var __setitimer_js=(e,r)=>{if(timers[e]&&(clearTimeout(timers[e].id),delete timers[e]),!r)return 0;var M=setTimeout(()=>{delete timers[e],callUserCallback(()=>__emscripten_timeout(e,_emscripten_get_now()))},r);return timers[e]={id:M,timeout_ms:r},0};__setitimer_js.sig="iid";var __tzset_js=(e,r,M,Hn)=>{var $n=new Date().getFullYear(),qn=new Date($n,0,1),Xn=new Date($n,6,1),Yn=qn.getTimezoneOffset(),Kn=Xn.getTimezoneOffset(),Jn=Math.max(Yn,Kn);HEAPU32[e>>2]=Jn*60,HEAP32[r>>2]=+(Yn!=Kn);var Zn=dr=>{var _r=dr>=0?"-":"+",br=Math.abs(dr),Sr=String(Math.floor(br/60)).padStart(2,"0"),hr=String(br%60).padStart(2,"0");return`UTC${_r}${Sr}${hr}`},tr=Zn(Yn),lr=Zn(Kn);Kn<Yn?(stringToUTF8(tr,M,17),stringToUTF8(lr,Hn,17)):(stringToUTF8(tr,Hn,17),stringToUTF8(lr,M,17))};__tzset_js.sig="vpppp";var _emscripten_date_now=()=>Date.now();_emscripten_date_now.sig="d";var checkWasiClock=e=>e>=0&&e<=3;function _clock_time_get(e,r,M){if(!checkWasiClock(e))return 28;var Hn;e===0?Hn=_emscripten_date_now():Hn=_emscripten_get_now();var $n=Math.round(Hn*1e3*1e3);return HEAP64[M>>3]=BigInt($n),0}_clock_time_get.sig="iijp";var readEmAsmArgsArray=[],readEmAsmArgs=(e,r)=>{readEmAsmArgsArray.length=0;for(var M;M=HEAPU8[e++];){var Hn=M!=105;Hn&=M!=112,r+=Hn&&r%8?4:0,readEmAsmArgsArray.push(M==112?HEAPU32[r>>2]:M==106?HEAP64[r>>3]:M==105?HEAP32[r>>2]:HEAPF64[r>>3]),r+=Hn?8:4}return readEmAsmArgsArray},runEmAsmFunction=(e,r,M)=>{var Hn=readEmAsmArgs(r,M);return ASM_CONSTS[e](...Hn)},_emscripten_asm_const_int=(e,r,M)=>runEmAsmFunction(e,r,M);_emscripten_asm_const_int.sig="ippp";var _emscripten_force_exit=e=>{__emscripten_runtime_keepalive_clear(),_exit(e)};_emscripten_force_exit.sig="vi";var getHeapMax=()=>2147483648,growMemory=e=>{var r=wasmMemory.buffer,M=(e-r.byteLength+65535)/65536|0;try{return wasmMemory.grow(M),updateMemoryViews(),1}catch{}},_emscripten_resize_heap=e=>{var r=HEAPU8.length;e>>>=0;var M=getHeapMax();if(e>M)return!1;for(var Hn=1;Hn<=4;Hn*=2){var $n=r*(1+.2/Hn);$n=Math.min($n,e+100663296);var qn=Math.min(M,alignMemory(Math.max(e,$n),65536)),Xn=growMemory(qn);if(Xn)return!0}return!1};_emscripten_resize_heap.sig="ip";var getExecutableName=()=>thisProgram||"./this.program",getEnvStrings=()=>{if(!getEnvStrings.strings){var e=(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",r={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:e,_:getExecutableName()};for(var M in ENV)ENV[M]===void 0?delete r[M]:r[M]=ENV[M];var Hn=[];for(var M in r)Hn.push(`${M}=${r[M]}`);getEnvStrings.strings=Hn}return getEnvStrings.strings},stringToAscii=(e,r)=>{for(var M=0;M<e.length;++M)HEAP8[r++]=e.charCodeAt(M);HEAP8[r]=0},_environ_get=(e,r)=>{var M=0;return getEnvStrings().forEach((Hn,$n)=>{var qn=r+M;HEAPU32[e+$n*4>>2]=qn,stringToAscii(Hn,qn),M+=Hn.length+1}),0};_environ_get.sig="ipp";var _environ_sizes_get=(e,r)=>{var M=getEnvStrings();HEAPU32[e>>2]=M.length;var Hn=0;return M.forEach($n=>Hn+=$n.length+1),HEAPU32[r>>2]=Hn,0};_environ_sizes_get.sig="ipp";function _fd_close(e){try{var r=SYSCALLS.getStreamFromFD(e);return FS.close(r),0}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return M.errno}}_fd_close.sig="ii";function _fd_fdstat_get(e,r){try{var M=0,Hn=0,$n=0,qn=SYSCALLS.getStreamFromFD(e),Xn=qn.tty?2:FS.isDir(qn.mode)?3:FS.isLink(qn.mode)?7:4;return HEAP8[r]=Xn,HEAP16[r+2>>1]=$n,HEAP64[r+8>>3]=BigInt(M),HEAP64[r+16>>3]=BigInt(Hn),0}catch(Yn){if(typeof FS>"u"||Yn.name!=="ErrnoError")throw Yn;return Yn.errno}}_fd_fdstat_get.sig="iip";var doReadv=(e,r,M,Hn)=>{for(var $n=0,qn=0;qn<M;qn++){var Xn=HEAPU32[r>>2],Yn=HEAPU32[r+4>>2];r+=8;var Kn=FS.read(e,HEAP8,Xn,Yn,Hn);if(Kn<0)return-1;if($n+=Kn,Kn<Yn)break;typeof Hn<"u"&&(Hn+=Kn)}return $n};function _fd_pread(e,r,M,Hn,$n){Hn=bigintToI53Checked(Hn);try{if(isNaN(Hn))return 61;var qn=SYSCALLS.getStreamFromFD(e),Xn=doReadv(qn,r,M,Hn);return HEAPU32[$n>>2]=Xn,0}catch(Yn){if(typeof FS>"u"||Yn.name!=="ErrnoError")throw Yn;return Yn.errno}}_fd_pread.sig="iippjp";var doWritev=(e,r,M,Hn)=>{for(var $n=0,qn=0;qn<M;qn++){var Xn=HEAPU32[r>>2],Yn=HEAPU32[r+4>>2];r+=8;var Kn=FS.write(e,HEAP8,Xn,Yn,Hn);if(Kn<0)return-1;if($n+=Kn,Kn<Yn)break;typeof Hn<"u"&&(Hn+=Kn)}return $n};function _fd_pwrite(e,r,M,Hn,$n){Hn=bigintToI53Checked(Hn);try{if(isNaN(Hn))return 61;var qn=SYSCALLS.getStreamFromFD(e),Xn=doWritev(qn,r,M,Hn);return HEAPU32[$n>>2]=Xn,0}catch(Yn){if(typeof FS>"u"||Yn.name!=="ErrnoError")throw Yn;return Yn.errno}}_fd_pwrite.sig="iippjp";function _fd_read(e,r,M,Hn){try{var $n=SYSCALLS.getStreamFromFD(e),qn=doReadv($n,r,M);return HEAPU32[Hn>>2]=qn,0}catch(Xn){if(typeof FS>"u"||Xn.name!=="ErrnoError")throw Xn;return Xn.errno}}_fd_read.sig="iippp";function _fd_seek(e,r,M,Hn){r=bigintToI53Checked(r);try{if(isNaN(r))return 61;var $n=SYSCALLS.getStreamFromFD(e);return FS.llseek($n,r,M),HEAP64[Hn>>3]=BigInt($n.position),$n.getdents&&r===0&&M===0&&($n.getdents=null),0}catch(qn){if(typeof FS>"u"||qn.name!=="ErrnoError")throw qn;return qn.errno}}_fd_seek.sig="iijip";function _fd_sync(e){try{var r=SYSCALLS.getStreamFromFD(e);return r.stream_ops?.fsync?r.stream_ops.fsync(r):0}catch(M){if(typeof FS>"u"||M.name!=="ErrnoError")throw M;return M.errno}}_fd_sync.sig="ii";function _fd_write(e,r,M,Hn){try{var $n=SYSCALLS.getStreamFromFD(e),qn=doWritev($n,r,M);return HEAPU32[Hn>>2]=qn,0}catch(Xn){if(typeof FS>"u"||Xn.name!=="ErrnoError")throw Xn;return Xn.errno}}_fd_write.sig="iippp";var _getaddrinfo=(e,r,M,Hn)=>{var $n=0,qn=0,Xn=0,Yn=0,Kn=0,Jn=0,Zn;function tr(lr,dr,_r,br,Sr,hr){var rr,ir,fr,yr;return ir=lr===10?28:16,Sr=lr===10?inetNtop6(Sr):inetNtop4(Sr),rr=_malloc(ir),yr=writeSockaddr(rr,lr,Sr,hr),assert(!yr),fr=_malloc(32),HEAP32[fr+4>>2]=lr,HEAP32[fr+8>>2]=dr,HEAP32[fr+12>>2]=_r,HEAPU32[fr+24>>2]=br,HEAPU32[fr+20>>2]=rr,lr===10?HEAP32[fr+16>>2]=28:HEAP32[fr+16>>2]=16,HEAP32[fr+28>>2]=0,fr}if(M&&(Xn=HEAP32[M>>2],Yn=HEAP32[M+4>>2],Kn=HEAP32[M+8>>2],Jn=HEAP32[M+12>>2]),Kn&&!Jn&&(Jn=Kn===2?17:6),!Kn&&Jn&&(Kn=Jn===17?2:1),Jn===0&&(Jn=6),Kn===0&&(Kn=1),!e&&!r)return-2;if(Xn&-1088||M!==0&&HEAP32[M>>2]&2&&!e)return-1;if(Xn&32)return-2;if(Kn!==0&&Kn!==1&&Kn!==2)return-7;if(Yn!==0&&Yn!==2&&Yn!==10)return-6;if(r&&(r=UTF8ToString(r),qn=parseInt(r,10),isNaN(qn)))return Xn&1024?-2:-8;if(!e)return Yn===0&&(Yn=2),Xn&1||(Yn===2?$n=_htonl(2130706433):$n=[0,0,0,_htonl(1)]),Zn=tr(Yn,Kn,Jn,null,$n,qn),HEAPU32[Hn>>2]=Zn,0;if(e=UTF8ToString(e),$n=inetPton4(e),$n!==null)if(Yn===0||Yn===2)Yn=2;else if(Yn===10&&Xn&8)$n=[0,0,_htonl(65535),$n],Yn=10;else return-2;else if($n=inetPton6(e),$n!==null)if(Yn===0||Yn===10)Yn=10;else return-2;return $n!=null?(Zn=tr(Yn,Kn,Jn,e,$n,qn),HEAPU32[Hn>>2]=Zn,0):Xn&4?-2:(e=DNS.lookup_name(e),$n=inetPton4(e),Yn===0?Yn=2:Yn===10&&($n=[0,0,_htonl(65535),$n]),Zn=tr(Yn,Kn,Jn,null,$n,qn),HEAPU32[Hn>>2]=Zn,0)};_getaddrinfo.sig="ipppp";var _getnameinfo=(e,r,M,Hn,$n,qn,Xn)=>{var Yn=readSockaddr(e,r);if(Yn.errno)return-6;var Kn=Yn.port,Jn=Yn.addr,Zn=!1;if(M&&Hn){var tr;if(Xn&1||!(tr=DNS.lookup_addr(Jn))){if(Xn&8)return-2}else Jn=tr;var lr=stringToUTF8(Jn,M,Hn);lr+1>=Hn&&(Zn=!0)}if($n&&qn){Kn=""+Kn;var lr=stringToUTF8(Kn,$n,qn);lr+1>=qn&&(Zn=!0)}return Zn?-12:0};_getnameinfo.sig="ipipipii";var stringToNewUTF8=e=>{var r=lengthBytesUTF8(e)+1,M=_malloc(r);return M&&stringToUTF8(e,M,r),M},removeFunction=e=>{functionsInTableMap.delete(getWasmTableEntry(e)),setWasmTableEntry(e,null),freeTableIndexes.push(e)},FS_createPath=FS.createPath,FS_unlink=e=>FS.unlink(e),FS_createLazyFile=FS.createLazyFile,FS_createDevice=FS.createDevice,setTempRet0=e=>__emscripten_tempret_set(e),_setTempRet0=setTempRet0;Module._setTempRet0=_setTempRet0;var getTempRet0=e=>__emscripten_tempret_get(),_getTempRet0=getTempRet0;Module._getTempRet0=_getTempRet0,registerWasmPlugin(),FS.createPreloadedFile=FS_createPreloadedFile,FS.staticInit(),Module.FS_createPath=FS.createPath,Module.FS_createDataFile=FS.createDataFile,Module.FS_createPreloadedFile=FS.createPreloadedFile,Module.FS_unlink=FS.unlink,Module.FS_createLazyFile=FS.createLazyFile,Module.FS_createDevice=FS.createDevice,MEMFS.doesNotExistError=new FS.ErrnoError(44),MEMFS.doesNotExistError.stack="<generic error, no stack>",ENVIRONMENT_IS_NODE&&NODEFS.staticInit();var wasmImports={__assert_fail:___assert_fail,__call_sighandler:___call_sighandler,__heap_base:___heap_base,__indirect_function_table:wasmTable,__memory_base:___memory_base,__stack_pointer:___stack_pointer,__syscall__newselect:___syscall__newselect,__syscall_bind:___syscall_bind,__syscall_chdir:___syscall_chdir,__syscall_chmod:___syscall_chmod,__syscall_dup:___syscall_dup,__syscall_dup3:___syscall_dup3,__syscall_faccessat:___syscall_faccessat,__syscall_fadvise64:___syscall_fadvise64,__syscall_fallocate:___syscall_fallocate,__syscall_fcntl64:___syscall_fcntl64,__syscall_fdatasync:___syscall_fdatasync,__syscall_fstat64:___syscall_fstat64,__syscall_ftruncate64:___syscall_ftruncate64,__syscall_getcwd:___syscall_getcwd,__syscall_getdents64:___syscall_getdents64,__syscall_ioctl:___syscall_ioctl,__syscall_lstat64:___syscall_lstat64,__syscall_mkdirat:___syscall_mkdirat,__syscall_newfstatat:___syscall_newfstatat,__syscall_openat:___syscall_openat,__syscall_pipe:___syscall_pipe,__syscall_readlinkat:___syscall_readlinkat,__syscall_recvfrom:___syscall_recvfrom,__syscall_renameat:___syscall_renameat,__syscall_rmdir:___syscall_rmdir,__syscall_sendto:___syscall_sendto,__syscall_socket:___syscall_socket,__syscall_stat64:___syscall_stat64,__syscall_symlinkat:___syscall_symlinkat,__syscall_truncate64:___syscall_truncate64,__syscall_unlinkat:___syscall_unlinkat,__table_base:___table_base,_abort_js:__abort_js,_dlopen_js:__dlopen_js,_dlsym_js:__dlsym_js,_emscripten_memcpy_js:__emscripten_memcpy_js,_emscripten_runtime_keepalive_clear:__emscripten_runtime_keepalive_clear,_emscripten_system:__emscripten_system,_emscripten_throw_longjmp:__emscripten_throw_longjmp,_gmtime_js:__gmtime_js,_localtime_js:__localtime_js,_mmap_js:__mmap_js,_munmap_js:__munmap_js,_setitimer_js:__setitimer_js,_tzset_js:__tzset_js,clock_time_get:_clock_time_get,emscripten_asm_const_int:_emscripten_asm_const_int,emscripten_date_now:_emscripten_date_now,emscripten_force_exit:_emscripten_force_exit,emscripten_get_now:_emscripten_get_now,emscripten_resize_heap:_emscripten_resize_heap,environ_get:_environ_get,environ_sizes_get:_environ_sizes_get,exit:_exit,fd_close:_fd_close,fd_fdstat_get:_fd_fdstat_get,fd_pread:_fd_pread,fd_pwrite:_fd_pwrite,fd_read:_fd_read,fd_seek:_fd_seek,fd_sync:_fd_sync,fd_write:_fd_write,getTempRet0:_getTempRet0,getaddrinfo:_getaddrinfo,getnameinfo:_getnameinfo,invoke_di,invoke_i,invoke_id,invoke_ii,invoke_iii,invoke_iiii,invoke_iiiii,invoke_iiiiii,invoke_iiiiiii,invoke_iiiiiiii,invoke_iiiiiiiii,invoke_iiiiiiiiii,invoke_iiiiiiiiiii,invoke_iiiiiiiiiiiiii,invoke_iiiiiiiiiiiiiiiiii,invoke_iiiiiji,invoke_iiiij,invoke_iiiijii,invoke_iiij,invoke_iiji,invoke_ij,invoke_ijiiiii,invoke_ijiiiiii,invoke_j,invoke_ji,invoke_jii,invoke_jiiii,invoke_jiiiiii,invoke_jiiiiiiiii,invoke_v,invoke_vi,invoke_vid,invoke_vii,invoke_viii,invoke_viiii,invoke_viiiii,invoke_viiiiii,invoke_viiiiiii,invoke_viiiiiiii,invoke_viiiiiiiii,invoke_viiiiiiiiiiii,invoke_viiiji,invoke_viij,invoke_viiji,invoke_viijii,invoke_viijiiii,invoke_vij,invoke_viji,invoke_vijiji,invoke_vj,invoke_vji,memory:wasmMemory,proc_exit:_proc_exit,setTempRet0:_setTempRet0},wasmExports;createWasm(),Module._fopen=(e,r)=>(Module._fopen=wasmExports.fopen)(e,r);var _fflush=Module._fflush=e=>(_fflush=Module._fflush=wasmExports.fflush)(e);Module.___errno_location=()=>(Module.___errno_location=wasmExports.__errno_location)(),Module._ProcessInterrupts=()=>(Module._ProcessInterrupts=wasmExports.ProcessInterrupts)(),Module._errstart_cold=(e,r)=>(Module._errstart_cold=wasmExports.errstart_cold)(e,r),Module._errcode=e=>(Module._errcode=wasmExports.errcode)(e),Module._errmsg=(e,r)=>(Module._errmsg=wasmExports.errmsg)(e,r),Module._errfinish=(e,r,M)=>(Module._errfinish=wasmExports.errfinish)(e,r,M),Module._puts=e=>(Module._puts=wasmExports.puts)(e),Module._errstart=(e,r)=>(Module._errstart=wasmExports.errstart)(e,r),Module._errmsg_internal=(e,r)=>(Module._errmsg_internal=wasmExports.errmsg_internal)(e,r),Module._errdetail=(e,r)=>(Module._errdetail=wasmExports.errdetail)(e,r),Module._errhint=(e,r)=>(Module._errhint=wasmExports.errhint)(e,r),Module._pg_parse_query=e=>(Module._pg_parse_query=wasmExports.pg_parse_query)(e),Module._gettimeofday=(e,r)=>(Module._gettimeofday=wasmExports.gettimeofday)(e,r),Module._raw_parser=(e,r)=>(Module._raw_parser=wasmExports.raw_parser)(e,r),Module._initStringInfo=e=>(Module._initStringInfo=wasmExports.initStringInfo)(e),Module._appendStringInfoString=(e,r)=>(Module._appendStringInfoString=wasmExports.appendStringInfoString)(e,r),Module._appendStringInfo=(e,r,M)=>(Module._appendStringInfo=wasmExports.appendStringInfo)(e,r,M),Module._errdetail_internal=(e,r)=>(Module._errdetail_internal=wasmExports.errdetail_internal)(e,r),Module._pfree=e=>(Module._pfree=wasmExports.pfree)(e),Module._list_make1_impl=(e,r)=>(Module._list_make1_impl=wasmExports.list_make1_impl)(e,r),Module._QueryRewrite=e=>(Module._QueryRewrite=wasmExports.QueryRewrite)(e),Module._pg_plan_query=(e,r,M,Hn)=>(Module._pg_plan_query=wasmExports.pg_plan_query)(e,r,M,Hn),Module._palloc0=e=>(Module._palloc0=wasmExports.palloc0)(e),Module._lappend=(e,r)=>(Module._lappend=wasmExports.lappend)(e,r),Module._GetCurrentTimestamp=()=>(Module._GetCurrentTimestamp=wasmExports.GetCurrentTimestamp)(),Module._pg_prng_double=e=>(Module._pg_prng_double=wasmExports.pg_prng_double)(e),Module._pg_snprintf=(e,r,M,Hn)=>(Module._pg_snprintf=wasmExports.pg_snprintf)(e,r,M,Hn),Module._die=e=>(Module._die=wasmExports.die)(e),Module._check_stack_depth=()=>(Module._check_stack_depth=wasmExports.check_stack_depth)(),Module._pre_format_elog_string=(e,r)=>(Module._pre_format_elog_string=wasmExports.pre_format_elog_string)(e,r),Module._format_elog_string=(e,r)=>(Module._format_elog_string=wasmExports.format_elog_string)(e,r),Module._pstrdup=e=>(Module._pstrdup=wasmExports.pstrdup)(e),Module._SplitIdentifierString=(e,r,M)=>(Module._SplitIdentifierString=wasmExports.SplitIdentifierString)(e,r,M),Module._list_free=e=>(Module._list_free=wasmExports.list_free)(e),Module._pg_strcasecmp=(e,r)=>(Module._pg_strcasecmp=wasmExports.pg_strcasecmp)(e,r),Module._guc_malloc=(e,r)=>(Module._guc_malloc=wasmExports.guc_malloc)(e,r),Module._SetConfigOption=(e,r,M,Hn)=>(Module._SetConfigOption=wasmExports.SetConfigOption)(e,r,M,Hn),Module._pg_sprintf=(e,r,M)=>(Module._pg_sprintf=wasmExports.pg_sprintf)(e,r,M),Module._strcmp=(e,r)=>(Module._strcmp=wasmExports.strcmp)(e,r),Module._strdup=e=>(Module._strdup=wasmExports.strdup)(e),Module._atoi=e=>(Module._atoi=wasmExports.atoi)(e),Module._strlcpy=(e,r,M)=>(Module._strlcpy=wasmExports.strlcpy)(e,r,M),Module._pgl_shutdown=()=>(Module._pgl_shutdown=wasmExports.pgl_shutdown)(),Module._pgl_closed=()=>(Module._pgl_closed=wasmExports.pgl_closed)(),Module._MemoryContextReset=e=>(Module._MemoryContextReset=wasmExports.MemoryContextReset)(e),Module._resetStringInfo=e=>(Module._resetStringInfo=wasmExports.resetStringInfo)(e),Module._getc=e=>(Module._getc=wasmExports.getc)(e),Module._appendStringInfoChar=(e,r)=>(Module._appendStringInfoChar=wasmExports.appendStringInfoChar)(e,r),Module._strlen=e=>(Module._strlen=wasmExports.strlen)(e),Module._strncmp=(e,r,M)=>(Module._strncmp=wasmExports.strncmp)(e,r,M),Module._pg_fprintf=(e,r,M)=>(Module._pg_fprintf=wasmExports.pg_fprintf)(e,r,M),Module._pgstat_report_activity=(e,r)=>(Module._pgstat_report_activity=wasmExports.pgstat_report_activity)(e,r),Module._errhidestmt=e=>(Module._errhidestmt=wasmExports.errhidestmt)(e),Module._GetTransactionSnapshot=()=>(Module._GetTransactionSnapshot=wasmExports.GetTransactionSnapshot)(),Module._PushActiveSnapshot=e=>(Module._PushActiveSnapshot=wasmExports.PushActiveSnapshot)(e),Module._AllocSetContextCreateInternal=(e,r,M,Hn,$n)=>(Module._AllocSetContextCreateInternal=wasmExports.AllocSetContextCreateInternal)(e,r,M,Hn,$n),Module._PopActiveSnapshot=()=>(Module._PopActiveSnapshot=wasmExports.PopActiveSnapshot)(),Module._CreateDestReceiver=e=>(Module._CreateDestReceiver=wasmExports.CreateDestReceiver)(e),Module._CommitTransactionCommand=()=>(Module._CommitTransactionCommand=wasmExports.CommitTransactionCommand)(),Module._CommandCounterIncrement=()=>(Module._CommandCounterIncrement=wasmExports.CommandCounterIncrement)(),Module._MemoryContextDelete=e=>(Module._MemoryContextDelete=wasmExports.MemoryContextDelete)(e),Module._StartTransactionCommand=()=>(Module._StartTransactionCommand=wasmExports.StartTransactionCommand)(),Module.___wasm_setjmp_test=(e,r)=>(Module.___wasm_setjmp_test=wasmExports.__wasm_setjmp_test)(e,r),Module._pg_printf=(e,r)=>(Module._pg_printf=wasmExports.pg_printf)(e,r),Module.___wasm_setjmp=(e,r,M)=>(Module.___wasm_setjmp=wasmExports.__wasm_setjmp)(e,r,M),Module._FlushErrorState=()=>(Module._FlushErrorState=wasmExports.FlushErrorState)(),Module._emscripten_longjmp=(e,r)=>(Module._emscripten_longjmp=wasmExports.emscripten_longjmp)(e,r),Module._enlargeStringInfo=(e,r)=>(Module._enlargeStringInfo=wasmExports.enlargeStringInfo)(e,r),Module._strtoint=(e,r,M)=>(Module._strtoint=wasmExports.strtoint)(e,r,M);var _malloc=Module._malloc=e=>(_malloc=Module._malloc=wasmExports.malloc)(e);Module._realloc=(e,r)=>(Module._realloc=wasmExports.realloc)(e,r),Module._getenv=e=>(Module._getenv=wasmExports.getenv)(e),Module._strspn=(e,r)=>(Module._strspn=wasmExports.strspn)(e,r),Module._memcpy=(e,r,M)=>(Module._memcpy=wasmExports.memcpy)(e,r,M),Module._fileno=e=>(Module._fileno=wasmExports.fileno)(e),Module._strchr=(e,r)=>(Module._strchr=wasmExports.strchr)(e,r),Module._free=e=>(Module._free=wasmExports.free)(e),Module._pg_vsnprintf=(e,r,M,Hn)=>(Module._pg_vsnprintf=wasmExports.pg_vsnprintf)(e,r,M,Hn),Module._strcpy=(e,r)=>(Module._strcpy=wasmExports.strcpy)(e,r),Module._psprintf=(e,r)=>(Module._psprintf=wasmExports.psprintf)(e,r),Module._stat=(e,r)=>(Module._stat=wasmExports.stat)(e,r),Module._fwrite=(e,r,M,Hn)=>(Module._fwrite=wasmExports.fwrite)(e,r,M,Hn),Module._strftime=(e,r,M,Hn)=>(Module._strftime=wasmExports.strftime)(e,r,M,Hn),Module._strstr=(e,r)=>(Module._strstr=wasmExports.strstr)(e,r),Module._atexit=e=>(Module._atexit=wasmExports.atexit)(e),Module._strtol=(e,r,M)=>(Module._strtol=wasmExports.strtol)(e,r,M),Module._ferror=e=>(Module._ferror=wasmExports.ferror)(e),Module._clear_error=()=>(Module._clear_error=wasmExports.clear_error)(),Module._interactive_one=(e,r)=>(Module._interactive_one=wasmExports.interactive_one)(e,r),Module._pq_getmsgint=(e,r)=>(Module._pq_getmsgint=wasmExports.pq_getmsgint)(e,r),Module._palloc=e=>(Module._palloc=wasmExports.palloc)(e),Module._makeParamList=e=>(Module._makeParamList=wasmExports.makeParamList)(e),Module._getTypeInputInfo=(e,r,M)=>(Module._getTypeInputInfo=wasmExports.getTypeInputInfo)(e,r,M),Module._pnstrdup=(e,r)=>(Module._pnstrdup=wasmExports.pnstrdup)(e,r),Module._MemoryContextSetParent=(e,r)=>(Module._MemoryContextSetParent=wasmExports.MemoryContextSetParent)(e,r),Module._pgl_backend=()=>(Module._pgl_backend=wasmExports.pgl_backend)(),Module._pgl_initdb=()=>(Module._pgl_initdb=wasmExports.pgl_initdb)(),Module._main=(e,r)=>(Module._main=wasmExports.__main_argc_argv)(e,r),Module._appendStringInfoStringQuoted=(e,r,M)=>(Module._appendStringInfoStringQuoted=wasmExports.appendStringInfoStringQuoted)(e,r,M),Module._set_errcontext_domain=e=>(Module._set_errcontext_domain=wasmExports.set_errcontext_domain)(e),Module._errcontext_msg=(e,r)=>(Module._errcontext_msg=wasmExports.errcontext_msg)(e,r),Module._pg_is_ascii=e=>(Module._pg_is_ascii=wasmExports.pg_is_ascii)(e),Module._memchr=(e,r,M)=>(Module._memchr=wasmExports.memchr)(e,r,M),Module._pg_strncasecmp=(e,r,M)=>(Module._pg_strncasecmp=wasmExports.pg_strncasecmp)(e,r,M),Module._strrchr=(e,r)=>(Module._strrchr=wasmExports.strrchr)(e,r),Module._xsltFreeStylesheet=e=>(Module._xsltFreeStylesheet=wasmExports.xsltFreeStylesheet)(e),Module._xsltParseStylesheetDoc=e=>(Module._xsltParseStylesheetDoc=wasmExports.xsltParseStylesheetDoc)(e),Module._xsltSaveResultToString=(e,r,M,Hn)=>(Module._xsltSaveResultToString=wasmExports.xsltSaveResultToString)(e,r,M,Hn),Module._xsltCleanupGlobals=()=>(Module._xsltCleanupGlobals=wasmExports.xsltCleanupGlobals)(),Module._xsltNewTransformContext=(e,r)=>(Module._xsltNewTransformContext=wasmExports.xsltNewTransformContext)(e,r),Module._xsltFreeTransformContext=e=>(Module._xsltFreeTransformContext=wasmExports.xsltFreeTransformContext)(e),Module._xsltApplyStylesheetUser=(e,r,M,Hn,$n,qn)=>(Module._xsltApplyStylesheetUser=wasmExports.xsltApplyStylesheetUser)(e,r,M,Hn,$n,qn),Module._xsltNewSecurityPrefs=()=>(Module._xsltNewSecurityPrefs=wasmExports.xsltNewSecurityPrefs)(),Module._xsltFreeSecurityPrefs=e=>(Module._xsltFreeSecurityPrefs=wasmExports.xsltFreeSecurityPrefs)(e),Module._xsltSetSecurityPrefs=(e,r,M)=>(Module._xsltSetSecurityPrefs=wasmExports.xsltSetSecurityPrefs)(e,r,M),Module._xsltSetCtxtSecurityPrefs=(e,r)=>(Module._xsltSetCtxtSecurityPrefs=wasmExports.xsltSetCtxtSecurityPrefs)(e,r),Module._xsltSecurityForbid=(e,r,M)=>(Module._xsltSecurityForbid=wasmExports.xsltSecurityForbid)(e,r,M),Module._replace_percent_placeholders=(e,r,M,Hn)=>(Module._replace_percent_placeholders=wasmExports.replace_percent_placeholders)(e,r,M,Hn),Module._memset=(e,r,M)=>(Module._memset=wasmExports.memset)(e,r,M),Module._MemoryContextAllocZero=(e,r)=>(Module._MemoryContextAllocZero=wasmExports.MemoryContextAllocZero)(e,r),Module._MemoryContextAllocExtended=(e,r,M)=>(Module._MemoryContextAllocExtended=wasmExports.MemoryContextAllocExtended)(e,r,M),Module._hash_bytes=(e,r)=>(Module._hash_bytes=wasmExports.hash_bytes)(e,r),Module._memcmp=(e,r,M)=>(Module._memcmp=wasmExports.memcmp)(e,r,M),Module._repalloc=(e,r)=>(Module._repalloc=wasmExports.repalloc)(e,r),Module._pg_qsort=(e,r,M,Hn)=>(Module._pg_qsort=wasmExports.pg_qsort)(e,r,M,Hn),Module._OpenTransientFile=(e,r)=>(Module._OpenTransientFile=wasmExports.OpenTransientFile)(e,r),Module._errcode_for_file_access=()=>(Module._errcode_for_file_access=wasmExports.errcode_for_file_access)(),Module._read=(e,r,M)=>(Module._read=wasmExports.read)(e,r,M),Module._CloseTransientFile=e=>(Module._CloseTransientFile=wasmExports.CloseTransientFile)(e),Module._time=e=>(Module._time=wasmExports.time)(e),Module._close=e=>(Module._close=wasmExports.close)(e),Module.___multi3=(e,r,M,Hn,$n)=>(Module.___multi3=wasmExports.__multi3)(e,r,M,Hn,$n),Module._isalnum=e=>(Module._isalnum=wasmExports.isalnum)(e),Module._realpath=(e,r)=>(Module._realpath=wasmExports.realpath)(e,r),Module._wait_result_to_str=e=>(Module._wait_result_to_str=wasmExports.wait_result_to_str)(e),Module._float_to_shortest_decimal_bufn=(e,r)=>(Module._float_to_shortest_decimal_bufn=wasmExports.float_to_shortest_decimal_bufn)(e,r),Module._float_to_shortest_decimal_buf=(e,r)=>(Module._float_to_shortest_decimal_buf=wasmExports.float_to_shortest_decimal_buf)(e,r),Module._memmove=(e,r,M)=>(Module._memmove=wasmExports.memmove)(e,r,M),Module._pwrite=(e,r,M,Hn)=>(Module._pwrite=wasmExports.pwrite)(e,r,M,Hn),Module._hash_bytes_extended=(e,r,M)=>(Module._hash_bytes_extended=wasmExports.hash_bytes_extended)(e,r,M),Module._tag_hash=(e,r)=>(Module._tag_hash=wasmExports.tag_hash)(e,r);var _calloc=(e,r)=>(_calloc=wasmExports.calloc)(e,r);Module._IsValidJsonNumber=(e,r)=>(Module._IsValidJsonNumber=wasmExports.IsValidJsonNumber)(e,r),Module._appendBinaryStringInfo=(e,r,M)=>(Module._appendBinaryStringInfo=wasmExports.appendBinaryStringInfo)(e,r,M),Module._makeStringInfo=()=>(Module._makeStringInfo=wasmExports.makeStringInfo)(),Module._GetDatabaseEncodingName=()=>(Module._GetDatabaseEncodingName=wasmExports.GetDatabaseEncodingName)(),Module._ScanKeywordLookup=(e,r)=>(Module._ScanKeywordLookup=wasmExports.ScanKeywordLookup)(e,r),Module._strtoul=(e,r,M)=>(Module._strtoul=wasmExports.strtoul)(e,r,M),Module._sscanf=(e,r,M)=>(Module._sscanf=wasmExports.sscanf)(e,r,M),Module._strtoll=(e,r,M)=>(Module._strtoll=wasmExports.strtoll)(e,r,M),Module._strtoull=(e,r,M)=>(Module._strtoull=wasmExports.strtoull)(e,r,M),Module._pg_prng_uint64=e=>(Module._pg_prng_uint64=wasmExports.pg_prng_uint64)(e),Module._pg_prng_uint32=e=>(Module._pg_prng_uint32=wasmExports.pg_prng_uint32)(e),Module._log=e=>(Module._log=wasmExports.log)(e),Module._sin=e=>(Module._sin=wasmExports.sin)(e),Module._readdir=e=>(Module._readdir=wasmExports.readdir)(e),Module._forkname_to_number=e=>(Module._forkname_to_number=wasmExports.forkname_to_number)(e),Module._unlink=e=>(Module._unlink=wasmExports.unlink)(e),Module._pg_utf_mblen_private=e=>(Module._pg_utf_mblen_private=wasmExports.pg_utf_mblen_private)(e),Module._bsearch=(e,r,M,Hn,$n)=>(Module._bsearch=wasmExports.bsearch)(e,r,M,Hn,$n),Module._palloc_extended=(e,r)=>(Module._palloc_extended=wasmExports.palloc_extended)(e,r),Module._appendStringInfoSpaces=(e,r)=>(Module._appendStringInfoSpaces=wasmExports.appendStringInfoSpaces)(e,r),Module._geteuid=()=>(Module._geteuid=wasmExports.geteuid)(),Module._fcntl=(e,r,M)=>(Module._fcntl=wasmExports.fcntl)(e,r,M),Module._pg_popcount_optimized=(e,r)=>(Module._pg_popcount_optimized=wasmExports.pg_popcount_optimized)(e,r),Module._pg_strong_random=(e,r)=>(Module._pg_strong_random=wasmExports.pg_strong_random)(e,r),Module._open=(e,r,M)=>(Module._open=wasmExports.open)(e,r,M),Module._pg_usleep=e=>(Module._pg_usleep=wasmExports.pg_usleep)(e),Module._nanosleep=(e,r)=>(Module._nanosleep=wasmExports.nanosleep)(e,r),Module._pg_toupper=e=>(Module._pg_toupper=wasmExports.pg_toupper)(e),Module._pg_tolower=e=>(Module._pg_tolower=wasmExports.pg_tolower)(e),Module._getpid=()=>(Module._getpid=wasmExports.getpid)(),Module._qsort_arg=(e,r,M,Hn,$n)=>(Module._qsort_arg=wasmExports.qsort_arg)(e,r,M,Hn,$n),Module._strerror=e=>(Module._strerror=wasmExports.strerror)(e),Module._RelationGetNumberOfBlocksInFork=(e,r)=>(Module._RelationGetNumberOfBlocksInFork=wasmExports.RelationGetNumberOfBlocksInFork)(e,r),Module._ExtendBufferedRel=(e,r,M,Hn)=>(Module._ExtendBufferedRel=wasmExports.ExtendBufferedRel)(e,r,M,Hn),Module._MarkBufferDirty=e=>(Module._MarkBufferDirty=wasmExports.MarkBufferDirty)(e),Module._XLogBeginInsert=()=>(Module._XLogBeginInsert=wasmExports.XLogBeginInsert)(),Module._XLogRegisterData=(e,r)=>(Module._XLogRegisterData=wasmExports.XLogRegisterData)(e,r),Module._XLogInsert=(e,r)=>(Module._XLogInsert=wasmExports.XLogInsert)(e,r),Module._UnlockReleaseBuffer=e=>(Module._UnlockReleaseBuffer=wasmExports.UnlockReleaseBuffer)(e),Module._brin_build_desc=e=>(Module._brin_build_desc=wasmExports.brin_build_desc)(e),Module._EnterParallelMode=()=>(Module._EnterParallelMode=wasmExports.EnterParallelMode)(),Module._CreateParallelContext=(e,r,M)=>(Module._CreateParallelContext=wasmExports.CreateParallelContext)(e,r,M),Module._RegisterSnapshot=e=>(Module._RegisterSnapshot=wasmExports.RegisterSnapshot)(e),Module._table_parallelscan_estimate=(e,r)=>(Module._table_parallelscan_estimate=wasmExports.table_parallelscan_estimate)(e,r),Module._add_size=(e,r)=>(Module._add_size=wasmExports.add_size)(e,r),Module._tuplesort_estimate_shared=e=>(Module._tuplesort_estimate_shared=wasmExports.tuplesort_estimate_shared)(e),Module._InitializeParallelDSM=e=>(Module._InitializeParallelDSM=wasmExports.InitializeParallelDSM)(e),Module._UnregisterSnapshot=e=>(Module._UnregisterSnapshot=wasmExports.UnregisterSnapshot)(e),Module._DestroyParallelContext=e=>(Module._DestroyParallelContext=wasmExports.DestroyParallelContext)(e),Module._ExitParallelMode=()=>(Module._ExitParallelMode=wasmExports.ExitParallelMode)(),Module._shm_toc_allocate=(e,r)=>(Module._shm_toc_allocate=wasmExports.shm_toc_allocate)(e,r),Module._ConditionVariableInit=e=>(Module._ConditionVariableInit=wasmExports.ConditionVariableInit)(e),Module._s_init_lock_sema=(e,r)=>(Module._s_init_lock_sema=wasmExports.s_init_lock_sema)(e,r),Module._table_parallelscan_initialize=(e,r,M)=>(Module._table_parallelscan_initialize=wasmExports.table_parallelscan_initialize)(e,r,M),Module._tuplesort_initialize_shared=(e,r,M)=>(Module._tuplesort_initialize_shared=wasmExports.tuplesort_initialize_shared)(e,r,M),Module._shm_toc_insert=(e,r,M)=>(Module._shm_toc_insert=wasmExports.shm_toc_insert)(e,r,M),Module._LaunchParallelWorkers=e=>(Module._LaunchParallelWorkers=wasmExports.LaunchParallelWorkers)(e),Module._WaitForParallelWorkersToAttach=e=>(Module._WaitForParallelWorkersToAttach=wasmExports.WaitForParallelWorkersToAttach)(e),Module._tas_sema=e=>(Module._tas_sema=wasmExports.tas_sema)(e),Module._s_lock=(e,r,M,Hn)=>(Module._s_lock=wasmExports.s_lock)(e,r,M,Hn),Module._s_unlock_sema=e=>(Module._s_unlock_sema=wasmExports.s_unlock_sema)(e),Module._ConditionVariableSleep=(e,r)=>(Module._ConditionVariableSleep=wasmExports.ConditionVariableSleep)(e,r),Module._ConditionVariableCancelSleep=()=>(Module._ConditionVariableCancelSleep=wasmExports.ConditionVariableCancelSleep)(),Module._tuplesort_performsort=e=>(Module._tuplesort_performsort=wasmExports.tuplesort_performsort)(e),Module._tuplesort_end=e=>(Module._tuplesort_end=wasmExports.tuplesort_end)(e),Module._brin_deform_tuple=(e,r,M)=>(Module._brin_deform_tuple=wasmExports.brin_deform_tuple)(e,r,M),Module._log_newpage_buffer=(e,r)=>(Module._log_newpage_buffer=wasmExports.log_newpage_buffer)(e,r),Module._LockBuffer=(e,r)=>(Module._LockBuffer=wasmExports.LockBuffer)(e,r),Module._ReleaseBuffer=e=>(Module._ReleaseBuffer=wasmExports.ReleaseBuffer)(e),Module._IndexGetRelation=(e,r)=>(Module._IndexGetRelation=wasmExports.IndexGetRelation)(e,r),Module._table_open=(e,r)=>(Module._table_open=wasmExports.table_open)(e,r),Module._ReadBufferExtended=(e,r,M,Hn,$n)=>(Module._ReadBufferExtended=wasmExports.ReadBufferExtended)(e,r,M,Hn,$n),Module._table_close=(e,r)=>(Module._table_close=wasmExports.table_close)(e,r),Module._build_reloptions=(e,r,M,Hn,$n,qn)=>(Module._build_reloptions=wasmExports.build_reloptions)(e,r,M,Hn,$n,qn),Module._RelationGetIndexScan=(e,r,M)=>(Module._RelationGetIndexScan=wasmExports.RelationGetIndexScan)(e,r,M),Module._pgstat_assoc_relation=e=>(Module._pgstat_assoc_relation=wasmExports.pgstat_assoc_relation)(e),Module._index_getprocinfo=(e,r,M)=>(Module._index_getprocinfo=wasmExports.index_getprocinfo)(e,r,M),Module._fmgr_info_copy=(e,r,M)=>(Module._fmgr_info_copy=wasmExports.fmgr_info_copy)(e,r,M),Module._FunctionCall4Coll=(e,r,M,Hn,$n,qn)=>(Module._FunctionCall4Coll=wasmExports.FunctionCall4Coll)(e,r,M,Hn,$n,qn),Module._FunctionCall1Coll=(e,r,M)=>(Module._FunctionCall1Coll=wasmExports.FunctionCall1Coll)(e,r,M),Module._brin_free_desc=e=>(Module._brin_free_desc=wasmExports.brin_free_desc)(e),Module._WaitForParallelWorkersToFinish=e=>(Module._WaitForParallelWorkersToFinish=wasmExports.WaitForParallelWorkersToFinish)(e),Module._PageGetFreeSpace=e=>(Module._PageGetFreeSpace=wasmExports.PageGetFreeSpace)(e),Module._BufferGetBlockNumber=e=>(Module._BufferGetBlockNumber=wasmExports.BufferGetBlockNumber)(e),Module._BuildIndexInfo=e=>(Module._BuildIndexInfo=wasmExports.BuildIndexInfo)(e),Module._Int64GetDatum=e=>(Module._Int64GetDatum=wasmExports.Int64GetDatum)(e),Module._DirectFunctionCall2Coll=(e,r,M,Hn)=>(Module._DirectFunctionCall2Coll=wasmExports.DirectFunctionCall2Coll)(e,r,M,Hn),Module._RecoveryInProgress=()=>(Module._RecoveryInProgress=wasmExports.RecoveryInProgress)(),Module._GetUserIdAndSecContext=(e,r)=>(Module._GetUserIdAndSecContext=wasmExports.GetUserIdAndSecContext)(e,r),Module._SetUserIdAndSecContext=(e,r)=>(Module._SetUserIdAndSecContext=wasmExports.SetUserIdAndSecContext)(e,r),Module._NewGUCNestLevel=()=>(Module._NewGUCNestLevel=wasmExports.NewGUCNestLevel)(),Module._RestrictSearchPath=()=>(Module._RestrictSearchPath=wasmExports.RestrictSearchPath)(),Module._index_open=(e,r)=>(Module._index_open=wasmExports.index_open)(e,r),Module._object_ownercheck=(e,r,M)=>(Module._object_ownercheck=wasmExports.object_ownercheck)(e,r,M),Module._aclcheck_error=(e,r,M)=>(Module._aclcheck_error=wasmExports.aclcheck_error)(e,r,M),Module._AtEOXact_GUC=(e,r)=>(Module._AtEOXact_GUC=wasmExports.AtEOXact_GUC)(e,r),Module._relation_close=(e,r)=>(Module._relation_close=wasmExports.relation_close)(e,r),Module._GetUserId=()=>(Module._GetUserId=wasmExports.GetUserId)(),Module._ReadBuffer=(e,r)=>(Module._ReadBuffer=wasmExports.ReadBuffer)(e,r),Module._shm_toc_lookup=(e,r,M)=>(Module._shm_toc_lookup=wasmExports.shm_toc_lookup)(e,r,M),Module._tuplesort_attach_shared=(e,r)=>(Module._tuplesort_attach_shared=wasmExports.tuplesort_attach_shared)(e,r),Module._index_close=(e,r)=>(Module._index_close=wasmExports.index_close)(e,r),Module._table_beginscan_parallel=(e,r)=>(Module._table_beginscan_parallel=wasmExports.table_beginscan_parallel)(e,r),Module._ConditionVariableSignal=e=>(Module._ConditionVariableSignal=wasmExports.ConditionVariableSignal)(e),Module._datumCopy=(e,r,M)=>(Module._datumCopy=wasmExports.datumCopy)(e,r,M),Module._lookup_type_cache=(e,r)=>(Module._lookup_type_cache=wasmExports.lookup_type_cache)(e,r),Module._get_fn_opclass_options=e=>(Module._get_fn_opclass_options=wasmExports.get_fn_opclass_options)(e),Module._pg_detoast_datum=e=>(Module._pg_detoast_datum=wasmExports.pg_detoast_datum)(e),Module._index_getprocid=(e,r,M)=>(Module._index_getprocid=wasmExports.index_getprocid)(e,r,M),Module._init_local_reloptions=(e,r)=>(Module._init_local_reloptions=wasmExports.init_local_reloptions)(e,r),Module._FunctionCall2Coll=(e,r,M,Hn)=>(Module._FunctionCall2Coll=wasmExports.FunctionCall2Coll)(e,r,M,Hn),Module._SysCacheGetAttrNotNull=(e,r,M)=>(Module._SysCacheGetAttrNotNull=wasmExports.SysCacheGetAttrNotNull)(e,r,M),Module._ReleaseSysCache=e=>(Module._ReleaseSysCache=wasmExports.ReleaseSysCache)(e),Module._fmgr_info_cxt=(e,r,M)=>(Module._fmgr_info_cxt=wasmExports.fmgr_info_cxt)(e,r,M),Module._Float8GetDatum=e=>(Module._Float8GetDatum=wasmExports.Float8GetDatum)(e),Module._numeric_float8=e=>(Module._numeric_float8=wasmExports.numeric_float8)(e),Module._numeric_sub=e=>(Module._numeric_sub=wasmExports.numeric_sub)(e),Module._DirectFunctionCall1Coll=(e,r,M)=>(Module._DirectFunctionCall1Coll=wasmExports.DirectFunctionCall1Coll)(e,r,M),Module._pg_detoast_datum_packed=e=>(Module._pg_detoast_datum_packed=wasmExports.pg_detoast_datum_packed)(e),Module._add_local_int_reloption=(e,r,M,Hn,$n,qn,Xn)=>(Module._add_local_int_reloption=wasmExports.add_local_int_reloption)(e,r,M,Hn,$n,qn,Xn),Module._getTypeOutputInfo=(e,r,M)=>(Module._getTypeOutputInfo=wasmExports.getTypeOutputInfo)(e,r,M),Module._fmgr_info=(e,r)=>(Module._fmgr_info=wasmExports.fmgr_info)(e,r),Module._OutputFunctionCall=(e,r)=>(Module._OutputFunctionCall=wasmExports.OutputFunctionCall)(e,r),Module._cstring_to_text_with_len=(e,r)=>(Module._cstring_to_text_with_len=wasmExports.cstring_to_text_with_len)(e,r),Module._accumArrayResult=(e,r,M,Hn,$n)=>(Module._accumArrayResult=wasmExports.accumArrayResult)(e,r,M,Hn,$n),Module._makeArrayResult=(e,r)=>(Module._makeArrayResult=wasmExports.makeArrayResult)(e,r),Module._OidOutputFunctionCall=(e,r)=>(Module._OidOutputFunctionCall=wasmExports.OidOutputFunctionCall)(e,r),Module._cstring_to_text=e=>(Module._cstring_to_text=wasmExports.cstring_to_text)(e),Module._PageGetExactFreeSpace=e=>(Module._PageGetExactFreeSpace=wasmExports.PageGetExactFreeSpace)(e),Module._PageIndexTupleOverwrite=(e,r,M,Hn)=>(Module._PageIndexTupleOverwrite=wasmExports.PageIndexTupleOverwrite)(e,r,M,Hn),Module._PageInit=(e,r,M)=>(Module._PageInit=wasmExports.PageInit)(e,r,M),Module._PageAddItemExtended=(e,r,M,Hn,$n)=>(Module._PageAddItemExtended=wasmExports.PageAddItemExtended)(e,r,M,Hn,$n),Module._LockRelationForExtension=(e,r)=>(Module._LockRelationForExtension=wasmExports.LockRelationForExtension)(e,r),Module._UnlockRelationForExtension=(e,r)=>(Module._UnlockRelationForExtension=wasmExports.UnlockRelationForExtension)(e,r),Module._smgropen=(e,r)=>(Module._smgropen=wasmExports.smgropen)(e,r),Module._smgrpin=e=>(Module._smgrpin=wasmExports.smgrpin)(e),Module._ItemPointerEquals=(e,r)=>(Module._ItemPointerEquals=wasmExports.ItemPointerEquals)(e,r),Module._detoast_external_attr=e=>(Module._detoast_external_attr=wasmExports.detoast_external_attr)(e),Module._CreateTemplateTupleDesc=e=>(Module._CreateTemplateTupleDesc=wasmExports.CreateTemplateTupleDesc)(e),Module._TupleDescInitEntry=(e,r,M,Hn,$n,qn)=>(Module._TupleDescInitEntry=wasmExports.TupleDescInitEntry)(e,r,M,Hn,$n,qn),Module._SearchSysCache1=(e,r)=>(Module._SearchSysCache1=wasmExports.SearchSysCache1)(e,r),Module._SearchSysCacheList=(e,r,M,Hn,$n)=>(Module._SearchSysCacheList=wasmExports.SearchSysCacheList)(e,r,M,Hn,$n),Module._check_amproc_signature=(e,r,M,Hn,$n,qn)=>(Module._check_amproc_signature=wasmExports.check_amproc_signature)(e,r,M,Hn,$n,qn),Module._check_amoptsproc_signature=e=>(Module._check_amoptsproc_signature=wasmExports.check_amoptsproc_signature)(e),Module._format_procedure=e=>(Module._format_procedure=wasmExports.format_procedure)(e),Module._format_operator=e=>(Module._format_operator=wasmExports.format_operator)(e),Module._check_amop_signature=(e,r,M,Hn)=>(Module._check_amop_signature=wasmExports.check_amop_signature)(e,r,M,Hn),Module._identify_opfamily_groups=(e,r)=>(Module._identify_opfamily_groups=wasmExports.identify_opfamily_groups)(e,r),Module._format_type_be=e=>(Module._format_type_be=wasmExports.format_type_be)(e),Module._ReleaseCatCacheList=e=>(Module._ReleaseCatCacheList=wasmExports.ReleaseCatCacheList)(e),Module._format_type_with_typemod=(e,r)=>(Module._format_type_with_typemod=wasmExports.format_type_with_typemod)(e,r),Module._DatumGetEOHP=e=>(Module._DatumGetEOHP=wasmExports.DatumGetEOHP)(e),Module._EOH_get_flat_size=e=>(Module._EOH_get_flat_size=wasmExports.EOH_get_flat_size)(e),Module._EOH_flatten_into=(e,r,M)=>(Module._EOH_flatten_into=wasmExports.EOH_flatten_into)(e,r,M),Module._getmissingattr=(e,r,M)=>(Module._getmissingattr=wasmExports.getmissingattr)(e,r,M),Module._hash_create=(e,r,M,Hn)=>(Module._hash_create=wasmExports.hash_create)(e,r,M,Hn),Module._hash_search=(e,r,M,Hn)=>(Module._hash_search=wasmExports.hash_search)(e,r,M,Hn),Module._nocachegetattr=(e,r,M)=>(Module._nocachegetattr=wasmExports.nocachegetattr)(e,r,M),Module._heap_getsysattr=(e,r,M,Hn)=>(Module._heap_getsysattr=wasmExports.heap_getsysattr)(e,r,M,Hn),Module._heap_form_tuple=(e,r,M)=>(Module._heap_form_tuple=wasmExports.heap_form_tuple)(e,r,M),Module._heap_modify_tuple=(e,r,M,Hn,$n)=>(Module._heap_modify_tuple=wasmExports.heap_modify_tuple)(e,r,M,Hn,$n),Module._heap_deform_tuple=(e,r,M,Hn)=>(Module._heap_deform_tuple=wasmExports.heap_deform_tuple)(e,r,M,Hn),Module._heap_modify_tuple_by_cols=(e,r,M,Hn,$n,qn)=>(Module._heap_modify_tuple_by_cols=wasmExports.heap_modify_tuple_by_cols)(e,r,M,Hn,$n,qn),Module._heap_freetuple=e=>(Module._heap_freetuple=wasmExports.heap_freetuple)(e),Module._index_form_tuple=(e,r,M)=>(Module._index_form_tuple=wasmExports.index_form_tuple)(e,r,M),Module._nocache_index_getattr=(e,r,M)=>(Module._nocache_index_getattr=wasmExports.nocache_index_getattr)(e,r,M),Module._index_deform_tuple=(e,r,M,Hn)=>(Module._index_deform_tuple=wasmExports.index_deform_tuple)(e,r,M,Hn),Module._slot_getsomeattrs_int=(e,r)=>(Module._slot_getsomeattrs_int=wasmExports.slot_getsomeattrs_int)(e,r),Module._pg_lltoa=(e,r)=>(Module._pg_lltoa=wasmExports.pg_lltoa)(e,r),Module._pg_ltoa=(e,r)=>(Module._pg_ltoa=wasmExports.pg_ltoa)(e,r),Module._relation_open=(e,r)=>(Module._relation_open=wasmExports.relation_open)(e,r),Module._LockRelationOid=(e,r)=>(Module._LockRelationOid=wasmExports.LockRelationOid)(e,r),Module._try_relation_open=(e,r)=>(Module._try_relation_open=wasmExports.try_relation_open)(e,r),Module._relation_openrv=(e,r)=>(Module._relation_openrv=wasmExports.relation_openrv)(e,r),Module._AcceptInvalidationMessages=()=>(Module._AcceptInvalidationMessages=wasmExports.AcceptInvalidationMessages)(),Module._RangeVarGetRelidExtended=(e,r,M,Hn,$n)=>(Module._RangeVarGetRelidExtended=wasmExports.RangeVarGetRelidExtended)(e,r,M,Hn,$n),Module._add_reloption_kind=()=>(Module._add_reloption_kind=wasmExports.add_reloption_kind)(),Module._register_reloptions_validator=(e,r)=>(Module._register_reloptions_validator=wasmExports.register_reloptions_validator)(e,r),Module._add_int_reloption=(e,r,M,Hn,$n,qn,Xn)=>(Module._add_int_reloption=wasmExports.add_int_reloption)(e,r,M,Hn,$n,qn,Xn),Module._MemoryContextStrdup=(e,r)=>(Module._MemoryContextStrdup=wasmExports.MemoryContextStrdup)(e,r),Module._transformRelOptions=(e,r,M,Hn,$n,qn)=>(Module._transformRelOptions=wasmExports.transformRelOptions)(e,r,M,Hn,$n,qn),Module._deconstruct_array_builtin=(e,r,M,Hn,$n)=>(Module._deconstruct_array_builtin=wasmExports.deconstruct_array_builtin)(e,r,M,Hn,$n),Module._defGetString=e=>(Module._defGetString=wasmExports.defGetString)(e),Module._defGetBoolean=e=>(Module._defGetBoolean=wasmExports.defGetBoolean)(e),Module._untransformRelOptions=e=>(Module._untransformRelOptions=wasmExports.untransformRelOptions)(e),Module._text_to_cstring=e=>(Module._text_to_cstring=wasmExports.text_to_cstring)(e),Module._makeString=e=>(Module._makeString=wasmExports.makeString)(e),Module._makeDefElem=(e,r,M)=>(Module._makeDefElem=wasmExports.makeDefElem)(e,r,M),Module._heap_reloptions=(e,r,M)=>(Module._heap_reloptions=wasmExports.heap_reloptions)(e,r,M),Module._MemoryContextAlloc=(e,r)=>(Module._MemoryContextAlloc=wasmExports.MemoryContextAlloc)(e,r),Module._parse_bool=(e,r)=>(Module._parse_bool=wasmExports.parse_bool)(e,r),Module._parse_int=(e,r,M,Hn)=>(Module._parse_int=wasmExports.parse_int)(e,r,M,Hn),Module._parse_real=(e,r,M,Hn)=>(Module._parse_real=wasmExports.parse_real)(e,r,M,Hn),Module._ScanKeyInit=(e,r,M,Hn,$n)=>(Module._ScanKeyInit=wasmExports.ScanKeyInit)(e,r,M,Hn,$n),Module._dsm_segment_handle=e=>(Module._dsm_segment_handle=wasmExports.dsm_segment_handle)(e),Module._dsm_create=(e,r)=>(Module._dsm_create=wasmExports.dsm_create)(e,r),Module._dsm_segment_address=e=>(Module._dsm_segment_address=wasmExports.dsm_segment_address)(e),Module._dsm_attach=e=>(Module._dsm_attach=wasmExports.dsm_attach)(e),Module._dsm_detach=e=>(Module._dsm_detach=wasmExports.dsm_detach)(e),Module._ShmemInitStruct=(e,r,M)=>(Module._ShmemInitStruct=wasmExports.ShmemInitStruct)(e,r,M),Module._LWLockAcquire=(e,r)=>(Module._LWLockAcquire=wasmExports.LWLockAcquire)(e,r),Module._LWLockRelease=e=>(Module._LWLockRelease=wasmExports.LWLockRelease)(e),Module._LWLockInitialize=(e,r)=>(Module._LWLockInitialize=wasmExports.LWLockInitialize)(e,r),Module._MemoryContextMemAllocated=(e,r)=>(Module._MemoryContextMemAllocated=wasmExports.MemoryContextMemAllocated)(e,r),Module._GetCurrentCommandId=e=>(Module._GetCurrentCommandId=wasmExports.GetCurrentCommandId)(e),Module._toast_open_indexes=(e,r,M,Hn)=>(Module._toast_open_indexes=wasmExports.toast_open_indexes)(e,r,M,Hn),Module._heap_insert=(e,r,M,Hn,$n)=>(Module._heap_insert=wasmExports.heap_insert)(e,r,M,Hn,$n),Module._RelationGetIndexList=e=>(Module._RelationGetIndexList=wasmExports.RelationGetIndexList)(e),Module._systable_beginscan=(e,r,M,Hn,$n,qn)=>(Module._systable_beginscan=wasmExports.systable_beginscan)(e,r,M,Hn,$n,qn),Module._systable_getnext=e=>(Module._systable_getnext=wasmExports.systable_getnext)(e),Module._systable_endscan=e=>(Module._systable_endscan=wasmExports.systable_endscan)(e),Module._toast_close_indexes=(e,r,M)=>(Module._toast_close_indexes=wasmExports.toast_close_indexes)(e,r,M),Module._systable_beginscan_ordered=(e,r,M,Hn,$n)=>(Module._systable_beginscan_ordered=wasmExports.systable_beginscan_ordered)(e,r,M,Hn,$n),Module._systable_getnext_ordered=(e,r)=>(Module._systable_getnext_ordered=wasmExports.systable_getnext_ordered)(e,r),Module._systable_endscan_ordered=e=>(Module._systable_endscan_ordered=wasmExports.systable_endscan_ordered)(e),Module._init_toast_snapshot=e=>(Module._init_toast_snapshot=wasmExports.init_toast_snapshot)(e),Module._convert_tuples_by_position=(e,r,M)=>(Module._convert_tuples_by_position=wasmExports.convert_tuples_by_position)(e,r,M),Module._execute_attr_map_tuple=(e,r)=>(Module._execute_attr_map_tuple=wasmExports.execute_attr_map_tuple)(e,r),Module._ExecStoreVirtualTuple=e=>(Module._ExecStoreVirtualTuple=wasmExports.ExecStoreVirtualTuple)(e),Module._bms_is_member=(e,r)=>(Module._bms_is_member=wasmExports.bms_is_member)(e,r),Module._bms_add_member=(e,r)=>(Module._bms_add_member=wasmExports.bms_add_member)(e,r),Module._CreateTupleDescCopy=e=>(Module._CreateTupleDescCopy=wasmExports.CreateTupleDescCopy)(e),Module._ResourceOwnerEnlarge=e=>(Module._ResourceOwnerEnlarge=wasmExports.ResourceOwnerEnlarge)(e),Module._ResourceOwnerRemember=(e,r,M)=>(Module._ResourceOwnerRemember=wasmExports.ResourceOwnerRemember)(e,r,M),Module._DecrTupleDescRefCount=e=>(Module._DecrTupleDescRefCount=wasmExports.DecrTupleDescRefCount)(e),Module._ResourceOwnerForget=(e,r,M)=>(Module._ResourceOwnerForget=wasmExports.ResourceOwnerForget)(e,r,M),Module._datumIsEqual=(e,r,M,Hn)=>(Module._datumIsEqual=wasmExports.datumIsEqual)(e,r,M,Hn),Module._namestrcpy=(e,r)=>(Module._namestrcpy=wasmExports.namestrcpy)(e,r),Module._TupleDescInitEntryCollation=(e,r,M)=>(Module._TupleDescInitEntryCollation=wasmExports.TupleDescInitEntryCollation)(e,r,M),Module._stringToNode=e=>(Module._stringToNode=wasmExports.stringToNode)(e),Module._pg_detoast_datum_copy=e=>(Module._pg_detoast_datum_copy=wasmExports.pg_detoast_datum_copy)(e),Module._get_typlenbyvalalign=(e,r,M,Hn)=>(Module._get_typlenbyvalalign=wasmExports.get_typlenbyvalalign)(e,r,M,Hn),Module._deconstruct_array=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._deconstruct_array=wasmExports.deconstruct_array)(e,r,M,Hn,$n,qn,Xn,Yn),Module._tbm_add_tuples=(e,r,M,Hn)=>(Module._tbm_add_tuples=wasmExports.tbm_add_tuples)(e,r,M,Hn),Module._ginPostingListDecode=(e,r)=>(Module._ginPostingListDecode=wasmExports.ginPostingListDecode)(e,r),Module._ItemPointerCompare=(e,r)=>(Module._ItemPointerCompare=wasmExports.ItemPointerCompare)(e,r),Module._LockPage=(e,r,M)=>(Module._LockPage=wasmExports.LockPage)(e,r,M),Module._UnlockPage=(e,r,M)=>(Module._UnlockPage=wasmExports.UnlockPage)(e,r,M),Module._vacuum_delay_point=()=>(Module._vacuum_delay_point=wasmExports.vacuum_delay_point)(),Module._RecordFreeIndexPage=(e,r)=>(Module._RecordFreeIndexPage=wasmExports.RecordFreeIndexPage)(e,r),Module._IndexFreeSpaceMapVacuum=e=>(Module._IndexFreeSpaceMapVacuum=wasmExports.IndexFreeSpaceMapVacuum)(e),Module._log_newpage_range=(e,r,M,Hn,$n)=>(Module._log_newpage_range=wasmExports.log_newpage_range)(e,r,M,Hn,$n),Module._GetFreeIndexPage=e=>(Module._GetFreeIndexPage=wasmExports.GetFreeIndexPage)(e),Module._ConditionalLockBuffer=e=>(Module._ConditionalLockBuffer=wasmExports.ConditionalLockBuffer)(e),Module._LockBufferForCleanup=e=>(Module._LockBufferForCleanup=wasmExports.LockBufferForCleanup)(e),Module._gistcheckpage=(e,r)=>(Module._gistcheckpage=wasmExports.gistcheckpage)(e,r),Module._PageIndexMultiDelete=(e,r,M)=>(Module._PageIndexMultiDelete=wasmExports.PageIndexMultiDelete)(e,r,M),Module._lcons=(e,r)=>(Module._lcons=wasmExports.lcons)(e,r),Module._pow=(e,r)=>(Module._pow=wasmExports.pow)(e,r),Module._smgrnblocks=(e,r)=>(Module._smgrnblocks=wasmExports.smgrnblocks)(e,r),Module._list_free_deep=e=>(Module._list_free_deep=wasmExports.list_free_deep)(e),Module._pairingheap_remove_first=e=>(Module._pairingheap_remove_first=wasmExports.pairingheap_remove_first)(e),Module._pairingheap_add=(e,r)=>(Module._pairingheap_add=wasmExports.pairingheap_add)(e,r),Module._float_overflow_error=()=>(Module._float_overflow_error=wasmExports.float_overflow_error)(),Module._float_underflow_error=()=>(Module._float_underflow_error=wasmExports.float_underflow_error)(),Module._DirectFunctionCall5Coll=(e,r,M,Hn,$n,qn,Xn)=>(Module._DirectFunctionCall5Coll=wasmExports.DirectFunctionCall5Coll)(e,r,M,Hn,$n,qn,Xn),Module._pairingheap_allocate=(e,r)=>(Module._pairingheap_allocate=wasmExports.pairingheap_allocate)(e,r),Module._GenerationContextCreate=(e,r,M,Hn,$n)=>(Module._GenerationContextCreate=wasmExports.GenerationContextCreate)(e,r,M,Hn,$n),Module._pgstat_progress_update_param=(e,r)=>(Module._pgstat_progress_update_param=wasmExports.pgstat_progress_update_param)(e,r),Module.__hash_getbuf=(e,r,M,Hn)=>(Module.__hash_getbuf=wasmExports._hash_getbuf)(e,r,M,Hn),Module.__hash_relbuf=(e,r)=>(Module.__hash_relbuf=wasmExports._hash_relbuf)(e,r),Module.__hash_get_indextuple_hashkey=e=>(Module.__hash_get_indextuple_hashkey=wasmExports._hash_get_indextuple_hashkey)(e),Module.__hash_getbuf_with_strategy=(e,r,M,Hn,$n)=>(Module.__hash_getbuf_with_strategy=wasmExports._hash_getbuf_with_strategy)(e,r,M,Hn,$n),Module._hashcharextended=e=>(Module._hashcharextended=wasmExports.hashcharextended)(e),Module._hashint8=e=>(Module._hashint8=wasmExports.hashint8)(e),Module._hashint8extended=e=>(Module._hashint8extended=wasmExports.hashint8extended)(e),Module._hashfloat8=e=>(Module._hashfloat8=wasmExports.hashfloat8)(e),Module._hashfloat8extended=e=>(Module._hashfloat8extended=wasmExports.hashfloat8extended)(e),Module.__hash_ovflblkno_to_bitno=(e,r)=>(Module.__hash_ovflblkno_to_bitno=wasmExports._hash_ovflblkno_to_bitno)(e,r),Module._hash_destroy=e=>(Module._hash_destroy=wasmExports.hash_destroy)(e),Module._OidFunctionCall1Coll=(e,r,M)=>(Module._OidFunctionCall1Coll=wasmExports.OidFunctionCall1Coll)(e,r,M),Module._list_member_oid=(e,r)=>(Module._list_member_oid=wasmExports.list_member_oid)(e,r),Module._HeapTupleSatisfiesVisibility=(e,r,M)=>(Module._HeapTupleSatisfiesVisibility=wasmExports.HeapTupleSatisfiesVisibility)(e,r,M),Module._read_stream_begin_relation=(e,r,M,Hn,$n,qn,Xn)=>(Module._read_stream_begin_relation=wasmExports.read_stream_begin_relation)(e,r,M,Hn,$n,qn,Xn),Module._GetAccessStrategy=e=>(Module._GetAccessStrategy=wasmExports.GetAccessStrategy)(e),Module._FreeAccessStrategy=e=>(Module._FreeAccessStrategy=wasmExports.FreeAccessStrategy)(e),Module._read_stream_end=e=>(Module._read_stream_end=wasmExports.read_stream_end)(e),Module._heap_getnext=(e,r)=>(Module._heap_getnext=wasmExports.heap_getnext)(e,r),Module._HeapTupleSatisfiesVacuum=(e,r,M)=>(Module._HeapTupleSatisfiesVacuum=wasmExports.HeapTupleSatisfiesVacuum)(e,r,M),Module._GetMultiXactIdMembers=(e,r,M,Hn)=>(Module._GetMultiXactIdMembers=wasmExports.GetMultiXactIdMembers)(e,r,M,Hn),Module._TransactionIdPrecedes=(e,r)=>(Module._TransactionIdPrecedes=wasmExports.TransactionIdPrecedes)(e,r),Module._HeapTupleGetUpdateXid=e=>(Module._HeapTupleGetUpdateXid=wasmExports.HeapTupleGetUpdateXid)(e),Module._GetBulkInsertState=()=>(Module._GetBulkInsertState=wasmExports.GetBulkInsertState)(),Module._FreeBulkInsertState=e=>(Module._FreeBulkInsertState=wasmExports.FreeBulkInsertState)(e),Module._visibilitymap_clear=(e,r,M,Hn)=>(Module._visibilitymap_clear=wasmExports.visibilitymap_clear)(e,r,M,Hn),Module._pgstat_count_heap_insert=(e,r)=>(Module._pgstat_count_heap_insert=wasmExports.pgstat_count_heap_insert)(e,r),Module._heap_multi_insert=(e,r,M,Hn,$n,qn)=>(Module._heap_multi_insert=wasmExports.heap_multi_insert)(e,r,M,Hn,$n,qn),Module._ExecFetchSlotHeapTuple=(e,r,M)=>(Module._ExecFetchSlotHeapTuple=wasmExports.ExecFetchSlotHeapTuple)(e,r,M),Module._PageGetHeapFreeSpace=e=>(Module._PageGetHeapFreeSpace=wasmExports.PageGetHeapFreeSpace)(e),Module._heap_delete=(e,r,M,Hn,$n,qn,Xn)=>(Module._heap_delete=wasmExports.heap_delete)(e,r,M,Hn,$n,qn,Xn),Module._visibilitymap_pin=(e,r,M)=>(Module._visibilitymap_pin=wasmExports.visibilitymap_pin)(e,r,M),Module._HeapTupleSatisfiesUpdate=(e,r,M)=>(Module._HeapTupleSatisfiesUpdate=wasmExports.HeapTupleSatisfiesUpdate)(e,r,M),Module._TransactionIdIsCurrentTransactionId=e=>(Module._TransactionIdIsCurrentTransactionId=wasmExports.TransactionIdIsCurrentTransactionId)(e),Module._TransactionIdDidCommit=e=>(Module._TransactionIdDidCommit=wasmExports.TransactionIdDidCommit)(e),Module._TransactionIdIsInProgress=e=>(Module._TransactionIdIsInProgress=wasmExports.TransactionIdIsInProgress)(e),Module._bms_free=e=>(Module._bms_free=wasmExports.bms_free)(e),Module._bms_add_members=(e,r)=>(Module._bms_add_members=wasmExports.bms_add_members)(e,r),Module._bms_next_member=(e,r)=>(Module._bms_next_member=wasmExports.bms_next_member)(e,r),Module._bms_overlap=(e,r)=>(Module._bms_overlap=wasmExports.bms_overlap)(e,r),Module._heap_lock_tuple=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._heap_lock_tuple=wasmExports.heap_lock_tuple)(e,r,M,Hn,$n,qn,Xn,Yn),Module._MultiXactIdPrecedes=(e,r)=>(Module._MultiXactIdPrecedes=wasmExports.MultiXactIdPrecedes)(e,r),Module._heap_tuple_needs_eventual_freeze=e=>(Module._heap_tuple_needs_eventual_freeze=wasmExports.heap_tuple_needs_eventual_freeze)(e),Module._PrefetchBuffer=(e,r,M,Hn)=>(Module._PrefetchBuffer=wasmExports.PrefetchBuffer)(e,r,M,Hn),Module._XLogRecGetBlockTagExtended=(e,r,M,Hn,$n,qn)=>(Module._XLogRecGetBlockTagExtended=wasmExports.XLogRecGetBlockTagExtended)(e,r,M,Hn,$n,qn),Module._read_stream_next_buffer=(e,r)=>(Module._read_stream_next_buffer=wasmExports.read_stream_next_buffer)(e,r),Module._smgrexists=(e,r)=>(Module._smgrexists=wasmExports.smgrexists)(e,r),Module._table_slot_create=(e,r)=>(Module._table_slot_create=wasmExports.table_slot_create)(e,r),Module._ExecDropSingleTupleTableSlot=e=>(Module._ExecDropSingleTupleTableSlot=wasmExports.ExecDropSingleTupleTableSlot)(e),Module._CreateExecutorState=()=>(Module._CreateExecutorState=wasmExports.CreateExecutorState)(),Module._MakePerTupleExprContext=e=>(Module._MakePerTupleExprContext=wasmExports.MakePerTupleExprContext)(e),Module._ExecPrepareQual=(e,r)=>(Module._ExecPrepareQual=wasmExports.ExecPrepareQual)(e,r),Module._GetOldestNonRemovableTransactionId=e=>(Module._GetOldestNonRemovableTransactionId=wasmExports.GetOldestNonRemovableTransactionId)(e),Module._FreeExecutorState=e=>(Module._FreeExecutorState=wasmExports.FreeExecutorState)(e),Module._MakeSingleTupleTableSlot=(e,r)=>(Module._MakeSingleTupleTableSlot=wasmExports.MakeSingleTupleTableSlot)(e,r),Module._tuplesort_getdatum=(e,r,M,Hn,$n,qn)=>(Module._tuplesort_getdatum=wasmExports.tuplesort_getdatum)(e,r,M,Hn,$n,qn),Module._ExecStoreHeapTuple=(e,r,M)=>(Module._ExecStoreHeapTuple=wasmExports.ExecStoreHeapTuple)(e,r,M),Module._visibilitymap_get_status=(e,r,M)=>(Module._visibilitymap_get_status=wasmExports.visibilitymap_get_status)(e,r,M),Module._ExecStoreAllNullTuple=e=>(Module._ExecStoreAllNullTuple=wasmExports.ExecStoreAllNullTuple)(e),Module._XidInMVCCSnapshot=(e,r)=>(Module._XidInMVCCSnapshot=wasmExports.XidInMVCCSnapshot)(e,r),Module._hash_seq_init=(e,r)=>(Module._hash_seq_init=wasmExports.hash_seq_init)(e,r),Module._hash_seq_search=e=>(Module._hash_seq_search=wasmExports.hash_seq_search)(e),Module._ftruncate=(e,r)=>(Module._ftruncate=wasmExports.ftruncate)(e,r),Module._fd_fsync_fname=(e,r)=>(Module._fd_fsync_fname=wasmExports.fd_fsync_fname)(e,r),Module._get_namespace_name=e=>(Module._get_namespace_name=wasmExports.get_namespace_name)(e),Module._GetRecordedFreeSpace=(e,r)=>(Module._GetRecordedFreeSpace=wasmExports.GetRecordedFreeSpace)(e,r),Module._vac_estimate_reltuples=(e,r,M,Hn)=>(Module._vac_estimate_reltuples=wasmExports.vac_estimate_reltuples)(e,r,M,Hn),Module._WaitLatch=(e,r,M,Hn)=>(Module._WaitLatch=wasmExports.WaitLatch)(e,r,M,Hn),Module._ResetLatch=e=>(Module._ResetLatch=wasmExports.ResetLatch)(e),Module._clock_gettime=(e,r)=>(Module._clock_gettime=wasmExports.clock_gettime)(e,r),Module._WalUsageAccumDiff=(e,r,M)=>(Module._WalUsageAccumDiff=wasmExports.WalUsageAccumDiff)(e,r,M),Module._BufferUsageAccumDiff=(e,r,M)=>(Module._BufferUsageAccumDiff=wasmExports.BufferUsageAccumDiff)(e,r,M),Module._visibilitymap_prepare_truncate=(e,r)=>(Module._visibilitymap_prepare_truncate=wasmExports.visibilitymap_prepare_truncate)(e,r),Module._check_enable_rls=(e,r,M)=>(Module._check_enable_rls=wasmExports.check_enable_rls)(e,r,M),Module._pg_class_aclcheck=(e,r,M)=>(Module._pg_class_aclcheck=wasmExports.pg_class_aclcheck)(e,r,M),Module._btboolcmp=e=>(Module._btboolcmp=wasmExports.btboolcmp)(e),Module._btint2cmp=e=>(Module._btint2cmp=wasmExports.btint2cmp)(e),Module._btint4cmp=e=>(Module._btint4cmp=wasmExports.btint4cmp)(e),Module._btint8cmp=e=>(Module._btint8cmp=wasmExports.btint8cmp)(e),Module._btoidcmp=e=>(Module._btoidcmp=wasmExports.btoidcmp)(e),Module._btcharcmp=e=>(Module._btcharcmp=wasmExports.btcharcmp)(e),Module.__bt_form_posting=(e,r,M)=>(Module.__bt_form_posting=wasmExports._bt_form_posting)(e,r,M),Module.__bt_mkscankey=(e,r)=>(Module.__bt_mkscankey=wasmExports._bt_mkscankey)(e,r),Module.__bt_checkpage=(e,r)=>(Module.__bt_checkpage=wasmExports._bt_checkpage)(e,r),Module.__bt_compare=(e,r,M,Hn)=>(Module.__bt_compare=wasmExports._bt_compare)(e,r,M,Hn),Module.__bt_relbuf=(e,r)=>(Module.__bt_relbuf=wasmExports._bt_relbuf)(e,r),Module.__bt_search=(e,r,M,Hn,$n)=>(Module.__bt_search=wasmExports._bt_search)(e,r,M,Hn,$n),Module.__bt_binsrch_insert=(e,r)=>(Module.__bt_binsrch_insert=wasmExports._bt_binsrch_insert)(e,r),Module.__bt_freestack=e=>(Module.__bt_freestack=wasmExports._bt_freestack)(e),Module.__bt_metaversion=(e,r,M)=>(Module.__bt_metaversion=wasmExports._bt_metaversion)(e,r,M),Module.__bt_allequalimage=(e,r)=>(Module.__bt_allequalimage=wasmExports._bt_allequalimage)(e,r),Module._before_shmem_exit=(e,r)=>(Module._before_shmem_exit=wasmExports.before_shmem_exit)(e,r),Module._cancel_before_shmem_exit=(e,r)=>(Module._cancel_before_shmem_exit=wasmExports.cancel_before_shmem_exit)(e,r),Module._pg_re_throw=()=>(Module._pg_re_throw=wasmExports.pg_re_throw)(),Module._get_opfamily_member=(e,r,M,Hn)=>(Module._get_opfamily_member=wasmExports.get_opfamily_member)(e,r,M,Hn),Module._datum_image_eq=(e,r,M,Hn)=>(Module._datum_image_eq=wasmExports.datum_image_eq)(e,r,M,Hn),Module.__bt_check_natts=(e,r,M,Hn)=>(Module.__bt_check_natts=wasmExports._bt_check_natts)(e,r,M,Hn),Module._strncpy=(e,r,M)=>(Module._strncpy=wasmExports.strncpy)(e,r,M),Module._timestamptz_to_str=e=>(Module._timestamptz_to_str=wasmExports.timestamptz_to_str)(e),Module._XLogRecGetBlockRefInfo=(e,r,M,Hn,$n)=>(Module._XLogRecGetBlockRefInfo=wasmExports.XLogRecGetBlockRefInfo)(e,r,M,Hn,$n),Module._varstr_cmp=(e,r,M,Hn,$n)=>(Module._varstr_cmp=wasmExports.varstr_cmp)(e,r,M,Hn,$n),Module._getBaseType=e=>(Module._getBaseType=wasmExports.getBaseType)(e),Module._exprType=e=>(Module._exprType=wasmExports.exprType)(e),Module._GetActiveSnapshot=()=>(Module._GetActiveSnapshot=wasmExports.GetActiveSnapshot)(),Module._errdetail_relkind_not_supported=e=>(Module._errdetail_relkind_not_supported=wasmExports.errdetail_relkind_not_supported)(e),Module._table_openrv=(e,r)=>(Module._table_openrv=wasmExports.table_openrv)(e,r),Module._table_slot_callbacks=e=>(Module._table_slot_callbacks=wasmExports.table_slot_callbacks)(e),Module._clamp_row_est=e=>(Module._clamp_row_est=wasmExports.clamp_row_est)(e),Module._estimate_expression_value=(e,r)=>(Module._estimate_expression_value=wasmExports.estimate_expression_value)(e,r),Module._XLogFlush=e=>(Module._XLogFlush=wasmExports.XLogFlush)(e),Module._get_call_result_type=(e,r,M)=>(Module._get_call_result_type=wasmExports.get_call_result_type)(e,r,M),Module._HeapTupleHeaderGetDatum=e=>(Module._HeapTupleHeaderGetDatum=wasmExports.HeapTupleHeaderGetDatum)(e),Module._GenericXLogStart=e=>(Module._GenericXLogStart=wasmExports.GenericXLogStart)(e),Module._GenericXLogRegisterBuffer=(e,r,M)=>(Module._GenericXLogRegisterBuffer=wasmExports.GenericXLogRegisterBuffer)(e,r,M),Module._GenericXLogFinish=e=>(Module._GenericXLogFinish=wasmExports.GenericXLogFinish)(e),Module._GenericXLogAbort=e=>(Module._GenericXLogAbort=wasmExports.GenericXLogAbort)(e),Module._errmsg_plural=(e,r,M,Hn)=>(Module._errmsg_plural=wasmExports.errmsg_plural)(e,r,M,Hn),Module._ReadNextMultiXactId=()=>(Module._ReadNextMultiXactId=wasmExports.ReadNextMultiXactId)(),Module._ReadMultiXactIdRange=(e,r)=>(Module._ReadMultiXactIdRange=wasmExports.ReadMultiXactIdRange)(e,r),Module._MultiXactIdPrecedesOrEquals=(e,r)=>(Module._MultiXactIdPrecedesOrEquals=wasmExports.MultiXactIdPrecedesOrEquals)(e,r),Module._init_MultiFuncCall=e=>(Module._init_MultiFuncCall=wasmExports.init_MultiFuncCall)(e),Module._TupleDescGetAttInMetadata=e=>(Module._TupleDescGetAttInMetadata=wasmExports.TupleDescGetAttInMetadata)(e),Module._per_MultiFuncCall=e=>(Module._per_MultiFuncCall=wasmExports.per_MultiFuncCall)(e),Module._BuildTupleFromCStrings=(e,r)=>(Module._BuildTupleFromCStrings=wasmExports.BuildTupleFromCStrings)(e,r),Module._end_MultiFuncCall=(e,r)=>(Module._end_MultiFuncCall=wasmExports.end_MultiFuncCall)(e,r),Module._GetCurrentSubTransactionId=()=>(Module._GetCurrentSubTransactionId=wasmExports.GetCurrentSubTransactionId)(),Module._WaitForBackgroundWorkerShutdown=e=>(Module._WaitForBackgroundWorkerShutdown=wasmExports.WaitForBackgroundWorkerShutdown)(e),Module._RegisterDynamicBackgroundWorker=(e,r)=>(Module._RegisterDynamicBackgroundWorker=wasmExports.RegisterDynamicBackgroundWorker)(e,r),Module._pq_getmsgint64=e=>(Module._pq_getmsgint64=wasmExports.pq_getmsgint64)(e),Module._BackgroundWorkerUnblockSignals=()=>(Module._BackgroundWorkerUnblockSignals=wasmExports.BackgroundWorkerUnblockSignals)(),Module._BackgroundWorkerInitializeConnectionByOid=(e,r,M)=>(Module._BackgroundWorkerInitializeConnectionByOid=wasmExports.BackgroundWorkerInitializeConnectionByOid)(e,r,M),Module._GetDatabaseEncoding=()=>(Module._GetDatabaseEncoding=wasmExports.GetDatabaseEncoding)(),Module._RmgrNotFound=e=>(Module._RmgrNotFound=wasmExports.RmgrNotFound)(e),Module._InitMaterializedSRF=(e,r)=>(Module._InitMaterializedSRF=wasmExports.InitMaterializedSRF)(e,r),Module._tuplestore_putvalues=(e,r,M,Hn)=>(Module._tuplestore_putvalues=wasmExports.tuplestore_putvalues)(e,r,M,Hn),Module._AllocateFile=(e,r)=>(Module._AllocateFile=wasmExports.AllocateFile)(e,r),Module._FreeFile=e=>(Module._FreeFile=wasmExports.FreeFile)(e),Module._fd_durable_rename=(e,r,M)=>(Module._fd_durable_rename=wasmExports.fd_durable_rename)(e,r,M),Module._BlessTupleDesc=e=>(Module._BlessTupleDesc=wasmExports.BlessTupleDesc)(e),Module._fstat=(e,r)=>(Module._fstat=wasmExports.fstat)(e,r),Module._superuser_arg=e=>(Module._superuser_arg=wasmExports.superuser_arg)(e),Module._wal_segment_close=e=>(Module._wal_segment_close=wasmExports.wal_segment_close)(e),Module._wal_segment_open=(e,r,M)=>(Module._wal_segment_open=wasmExports.wal_segment_open)(e,r,M),Module._XLogReaderAllocate=(e,r,M,Hn)=>(Module._XLogReaderAllocate=wasmExports.XLogReaderAllocate)(e,r,M,Hn),Module._XLogReadRecord=(e,r)=>(Module._XLogReadRecord=wasmExports.XLogReadRecord)(e,r),Module._XLogReaderFree=e=>(Module._XLogReaderFree=wasmExports.XLogReaderFree)(e),Module._GetTopFullTransactionId=()=>(Module._GetTopFullTransactionId=wasmExports.GetTopFullTransactionId)(),Module._GetCurrentTransactionNestLevel=()=>(Module._GetCurrentTransactionNestLevel=wasmExports.GetCurrentTransactionNestLevel)(),Module._ResourceOwnerCreate=(e,r)=>(Module._ResourceOwnerCreate=wasmExports.ResourceOwnerCreate)(e,r),Module._RegisterXactCallback=(e,r)=>(Module._RegisterXactCallback=wasmExports.RegisterXactCallback)(e,r),Module._RegisterSubXactCallback=(e,r)=>(Module._RegisterSubXactCallback=wasmExports.RegisterSubXactCallback)(e,r),Module._BeginInternalSubTransaction=e=>(Module._BeginInternalSubTransaction=wasmExports.BeginInternalSubTransaction)(e),Module._ReleaseCurrentSubTransaction=()=>(Module._ReleaseCurrentSubTransaction=wasmExports.ReleaseCurrentSubTransaction)(),Module._ResourceOwnerDelete=e=>(Module._ResourceOwnerDelete=wasmExports.ResourceOwnerDelete)(e),Module._RollbackAndReleaseCurrentSubTransaction=()=>(Module._RollbackAndReleaseCurrentSubTransaction=wasmExports.RollbackAndReleaseCurrentSubTransaction)(),Module._ReleaseExternalFD=()=>(Module._ReleaseExternalFD=wasmExports.ReleaseExternalFD)(),Module._GetFlushRecPtr=e=>(Module._GetFlushRecPtr=wasmExports.GetFlushRecPtr)(e),Module._GetXLogReplayRecPtr=e=>(Module._GetXLogReplayRecPtr=wasmExports.GetXLogReplayRecPtr)(e),Module._TimestampDifferenceMilliseconds=(e,r)=>(Module._TimestampDifferenceMilliseconds=wasmExports.TimestampDifferenceMilliseconds)(e,r),Module._numeric_in=e=>(Module._numeric_in=wasmExports.numeric_in)(e),Module._DirectFunctionCall3Coll=(e,r,M,Hn,$n)=>(Module._DirectFunctionCall3Coll=wasmExports.DirectFunctionCall3Coll)(e,r,M,Hn,$n),Module._XLogFindNextRecord=(e,r)=>(Module._XLogFindNextRecord=wasmExports.XLogFindNextRecord)(e,r),Module._RestoreBlockImage=(e,r,M)=>(Module._RestoreBlockImage=wasmExports.RestoreBlockImage)(e,r,M),Module._timestamptz_in=e=>(Module._timestamptz_in=wasmExports.timestamptz_in)(e),Module._fscanf=(e,r,M)=>(Module._fscanf=wasmExports.fscanf)(e,r,M),Module._XLogRecStoreStats=(e,r)=>(Module._XLogRecStoreStats=wasmExports.XLogRecStoreStats)(e,r),Module._hash_get_num_entries=e=>(Module._hash_get_num_entries=wasmExports.hash_get_num_entries)(e),Module._read_local_xlog_page_no_wait=(e,r,M,Hn,$n)=>(Module._read_local_xlog_page_no_wait=wasmExports.read_local_xlog_page_no_wait)(e,r,M,Hn,$n),Module._escape_json=(e,r)=>(Module._escape_json=wasmExports.escape_json)(e,r),Module._list_sort=(e,r)=>(Module._list_sort=wasmExports.list_sort)(e,r),Module._getegid=()=>(Module._getegid=wasmExports.getegid)(),Module._pg_checksum_page=(e,r)=>(Module._pg_checksum_page=wasmExports.pg_checksum_page)(e,r),Module._bbsink_forward_end_archive=e=>(Module._bbsink_forward_end_archive=wasmExports.bbsink_forward_end_archive)(e),Module._bbsink_forward_begin_manifest=e=>(Module._bbsink_forward_begin_manifest=wasmExports.bbsink_forward_begin_manifest)(e),Module._bbsink_forward_end_manifest=e=>(Module._bbsink_forward_end_manifest=wasmExports.bbsink_forward_end_manifest)(e),Module._bbsink_forward_end_backup=(e,r,M)=>(Module._bbsink_forward_end_backup=wasmExports.bbsink_forward_end_backup)(e,r,M),Module._bbsink_forward_cleanup=e=>(Module._bbsink_forward_cleanup=wasmExports.bbsink_forward_cleanup)(e),Module._list_concat=(e,r)=>(Module._list_concat=wasmExports.list_concat)(e,r),Module._bbsink_forward_begin_backup=e=>(Module._bbsink_forward_begin_backup=wasmExports.bbsink_forward_begin_backup)(e),Module._bbsink_forward_archive_contents=(e,r)=>(Module._bbsink_forward_archive_contents=wasmExports.bbsink_forward_archive_contents)(e,r),Module._bbsink_forward_begin_archive=(e,r)=>(Module._bbsink_forward_begin_archive=wasmExports.bbsink_forward_begin_archive)(e,r),Module._bbsink_forward_manifest_contents=(e,r)=>(Module._bbsink_forward_manifest_contents=wasmExports.bbsink_forward_manifest_contents)(e,r),Module._has_privs_of_role=(e,r)=>(Module._has_privs_of_role=wasmExports.has_privs_of_role)(e,r),Module._BaseBackupAddTarget=(e,r,M)=>(Module._BaseBackupAddTarget=wasmExports.BaseBackupAddTarget)(e,r,M),Module._list_copy=e=>(Module._list_copy=wasmExports.list_copy)(e),Module._tuplestore_puttuple=(e,r)=>(Module._tuplestore_puttuple=wasmExports.tuplestore_puttuple)(e,r),Module._makeRangeVar=(e,r,M)=>(Module._makeRangeVar=wasmExports.makeRangeVar)(e,r,M),Module._DefineIndex=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr)=>(Module._DefineIndex=wasmExports.DefineIndex)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr),Module._fread=(e,r,M,Hn)=>(Module._fread=wasmExports.fread)(e,r,M,Hn),Module._clearerr=e=>(Module._clearerr=wasmExports.clearerr)(e),Module._copyObjectImpl=e=>(Module._copyObjectImpl=wasmExports.copyObjectImpl)(e),Module._lappend_oid=(e,r)=>(Module._lappend_oid=wasmExports.lappend_oid)(e,r),Module._makeTypeNameFromNameList=e=>(Module._makeTypeNameFromNameList=wasmExports.makeTypeNameFromNameList)(e),Module._get_namespace_oid=(e,r)=>(Module._get_namespace_oid=wasmExports.get_namespace_oid)(e,r),Module._CatalogTupleUpdate=(e,r,M)=>(Module._CatalogTupleUpdate=wasmExports.CatalogTupleUpdate)(e,r,M),Module._get_rel_name=e=>(Module._get_rel_name=wasmExports.get_rel_name)(e),Module._CatalogTupleDelete=(e,r)=>(Module._CatalogTupleDelete=wasmExports.CatalogTupleDelete)(e,r),Module._performDeletion=(e,r,M)=>(Module._performDeletion=wasmExports.performDeletion)(e,r,M),Module._CatalogTupleInsert=(e,r)=>(Module._CatalogTupleInsert=wasmExports.CatalogTupleInsert)(e,r),Module._recordDependencyOn=(e,r,M)=>(Module._recordDependencyOn=wasmExports.recordDependencyOn)(e,r,M),Module._get_element_type=e=>(Module._get_element_type=wasmExports.get_element_type)(e),Module._object_aclcheck=(e,r,M,Hn)=>(Module._object_aclcheck=wasmExports.object_aclcheck)(e,r,M,Hn),Module._isTempNamespace=e=>(Module._isTempNamespace=wasmExports.isTempNamespace)(e),Module._superuser=()=>(Module._superuser=wasmExports.superuser)(),Module._SearchSysCacheAttName=(e,r)=>(Module._SearchSysCacheAttName=wasmExports.SearchSysCacheAttName)(e,r),Module._new_object_addresses=()=>(Module._new_object_addresses=wasmExports.new_object_addresses)(),Module._free_object_addresses=e=>(Module._free_object_addresses=wasmExports.free_object_addresses)(e),Module._performMultipleDeletions=(e,r,M)=>(Module._performMultipleDeletions=wasmExports.performMultipleDeletions)(e,r,M),Module._recordDependencyOnExpr=(e,r,M,Hn)=>(Module._recordDependencyOnExpr=wasmExports.recordDependencyOnExpr)(e,r,M,Hn),Module._query_tree_walker_impl=(e,r,M,Hn)=>(Module._query_tree_walker_impl=wasmExports.query_tree_walker_impl)(e,r,M,Hn),Module._expression_tree_walker_impl=(e,r,M)=>(Module._expression_tree_walker_impl=wasmExports.expression_tree_walker_impl)(e,r,M),Module._add_exact_object_address=(e,r)=>(Module._add_exact_object_address=wasmExports.add_exact_object_address)(e,r),Module._get_rel_relkind=e=>(Module._get_rel_relkind=wasmExports.get_rel_relkind)(e),Module._get_typtype=e=>(Module._get_typtype=wasmExports.get_typtype)(e),Module._list_delete_last=e=>(Module._list_delete_last=wasmExports.list_delete_last)(e),Module._type_is_collatable=e=>(Module._type_is_collatable=wasmExports.type_is_collatable)(e),Module._CatalogOpenIndexes=e=>(Module._CatalogOpenIndexes=wasmExports.CatalogOpenIndexes)(e),Module._CatalogCloseIndexes=e=>(Module._CatalogCloseIndexes=wasmExports.CatalogCloseIndexes)(e),Module._get_relname_relid=(e,r)=>(Module._get_relname_relid=wasmExports.get_relname_relid)(e,r),Module._GetSysCacheOid=(e,r,M,Hn,$n,qn)=>(Module._GetSysCacheOid=wasmExports.GetSysCacheOid)(e,r,M,Hn,$n,qn),Module._CheckTableNotInUse=(e,r)=>(Module._CheckTableNotInUse=wasmExports.CheckTableNotInUse)(e,r),Module._construct_array=(e,r,M,Hn,$n,qn)=>(Module._construct_array=wasmExports.construct_array)(e,r,M,Hn,$n,qn),Module._make_parsestate=e=>(Module._make_parsestate=wasmExports.make_parsestate)(e),Module._addRangeTableEntryForRelation=(e,r,M,Hn,$n,qn)=>(Module._addRangeTableEntryForRelation=wasmExports.addRangeTableEntryForRelation)(e,r,M,Hn,$n,qn),Module._addNSItemToQuery=(e,r,M,Hn,$n)=>(Module._addNSItemToQuery=wasmExports.addNSItemToQuery)(e,r,M,Hn,$n),Module._transformExpr=(e,r,M)=>(Module._transformExpr=wasmExports.transformExpr)(e,r,M),Module._coerce_to_boolean=(e,r,M)=>(Module._coerce_to_boolean=wasmExports.coerce_to_boolean)(e,r,M),Module._assign_expr_collations=(e,r)=>(Module._assign_expr_collations=wasmExports.assign_expr_collations)(e,r),Module._equal=(e,r)=>(Module._equal=wasmExports.equal)(e,r),Module._pull_var_clause=(e,r)=>(Module._pull_var_clause=wasmExports.pull_var_clause)(e,r),Module._get_attname=(e,r,M)=>(Module._get_attname=wasmExports.get_attname)(e,r,M),Module._coerce_to_target_type=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._coerce_to_target_type=wasmExports.coerce_to_target_type)(e,r,M,Hn,$n,qn,Xn,Yn),Module._nodeToString=e=>(Module._nodeToString=wasmExports.nodeToString)(e),Module._CatalogTupleInsertWithInfo=(e,r,M)=>(Module._CatalogTupleInsertWithInfo=wasmExports.CatalogTupleInsertWithInfo)(e,r,M),Module._buildoidvector=(e,r)=>(Module._buildoidvector=wasmExports.buildoidvector)(e,r),Module._parser_errposition=(e,r)=>(Module._parser_errposition=wasmExports.parser_errposition)(e,r),Module._exprTypmod=e=>(Module._exprTypmod=wasmExports.exprTypmod)(e),Module._get_base_element_type=e=>(Module._get_base_element_type=wasmExports.get_base_element_type)(e),Module._SystemFuncName=e=>(Module._SystemFuncName=wasmExports.SystemFuncName)(e),Module._CreateTrigger=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr)=>(Module._CreateTrigger=wasmExports.CreateTrigger)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr),Module._plan_create_index_workers=(e,r)=>(Module._plan_create_index_workers=wasmExports.plan_create_index_workers)(e,r),Module._tuplesort_begin_datum=(e,r,M,Hn,$n,qn,Xn)=>(Module._tuplesort_begin_datum=wasmExports.tuplesort_begin_datum)(e,r,M,Hn,$n,qn,Xn),Module._tuplesort_putdatum=(e,r,M)=>(Module._tuplesort_putdatum=wasmExports.tuplesort_putdatum)(e,r,M),Module._get_rel_namespace=e=>(Module._get_rel_namespace=wasmExports.get_rel_namespace)(e),Module._ExecOpenIndices=(e,r)=>(Module._ExecOpenIndices=wasmExports.ExecOpenIndices)(e,r),Module._ExecCloseIndices=e=>(Module._ExecCloseIndices=wasmExports.ExecCloseIndices)(e),Module._ConditionalLockRelationOid=(e,r)=>(Module._ConditionalLockRelationOid=wasmExports.ConditionalLockRelationOid)(e,r),Module._RelnameGetRelid=e=>(Module._RelnameGetRelid=wasmExports.RelnameGetRelid)(e),Module._get_relkind_objtype=e=>(Module._get_relkind_objtype=wasmExports.get_relkind_objtype)(e),Module._RelationIsVisible=e=>(Module._RelationIsVisible=wasmExports.RelationIsVisible)(e),Module._get_func_arg_info=(e,r,M,Hn)=>(Module._get_func_arg_info=wasmExports.get_func_arg_info)(e,r,M,Hn),Module._NameListToString=e=>(Module._NameListToString=wasmExports.NameListToString)(e),Module._OpernameGetOprid=(e,r,M)=>(Module._OpernameGetOprid=wasmExports.OpernameGetOprid)(e,r,M),Module._makeRangeVarFromNameList=e=>(Module._makeRangeVarFromNameList=wasmExports.makeRangeVarFromNameList)(e),Module._quote_identifier=e=>(Module._quote_identifier=wasmExports.quote_identifier)(e),Module._GetSearchPathMatcher=e=>(Module._GetSearchPathMatcher=wasmExports.GetSearchPathMatcher)(e),Module._SearchPathMatchesCurrentEnvironment=e=>(Module._SearchPathMatchesCurrentEnvironment=wasmExports.SearchPathMatchesCurrentEnvironment)(e),Module._get_collation_oid=(e,r)=>(Module._get_collation_oid=wasmExports.get_collation_oid)(e,r),Module._CacheRegisterSyscacheCallback=(e,r,M)=>(Module._CacheRegisterSyscacheCallback=wasmExports.CacheRegisterSyscacheCallback)(e,r,M),Module._fetch_search_path=e=>(Module._fetch_search_path=wasmExports.fetch_search_path)(e),Module._get_object_address=(e,r,M,Hn,$n,qn)=>(Module._get_object_address=wasmExports.get_object_address)(e,r,M,Hn,$n,qn),Module._get_extension_oid=(e,r)=>(Module._get_extension_oid=wasmExports.get_extension_oid)(e,r),Module._get_role_oid=(e,r)=>(Module._get_role_oid=wasmExports.get_role_oid)(e,r),Module._GetForeignServerByName=(e,r)=>(Module._GetForeignServerByName=wasmExports.GetForeignServerByName)(e,r),Module._typeStringToTypeName=(e,r)=>(Module._typeStringToTypeName=wasmExports.typeStringToTypeName)(e,r),Module._makeFloat=e=>(Module._makeFloat=wasmExports.makeFloat)(e),Module._list_make2_impl=(e,r,M)=>(Module._list_make2_impl=wasmExports.list_make2_impl)(e,r,M),Module._check_object_ownership=(e,r,M,Hn,$n)=>(Module._check_object_ownership=wasmExports.check_object_ownership)(e,r,M,Hn,$n),Module._GetUserNameFromId=(e,r)=>(Module._GetUserNameFromId=wasmExports.GetUserNameFromId)(e,r),Module._format_type_extended=(e,r,M)=>(Module._format_type_extended=wasmExports.format_type_extended)(e,r,M),Module._quote_qualified_identifier=(e,r)=>(Module._quote_qualified_identifier=wasmExports.quote_qualified_identifier)(e,r),Module._get_tablespace_name=e=>(Module._get_tablespace_name=wasmExports.get_tablespace_name)(e),Module._GetForeignServerExtended=(e,r)=>(Module._GetForeignServerExtended=wasmExports.GetForeignServerExtended)(e,r),Module._GetForeignServer=e=>(Module._GetForeignServer=wasmExports.GetForeignServer)(e),Module._get_extension_name=e=>(Module._get_extension_name=wasmExports.get_extension_name)(e),Module._construct_empty_array=e=>(Module._construct_empty_array=wasmExports.construct_empty_array)(e),Module._format_type_be_qualified=e=>(Module._format_type_be_qualified=wasmExports.format_type_be_qualified)(e),Module._get_namespace_name_or_temp=e=>(Module._get_namespace_name_or_temp=wasmExports.get_namespace_name_or_temp)(e),Module._list_make3_impl=(e,r,M,Hn)=>(Module._list_make3_impl=wasmExports.list_make3_impl)(e,r,M,Hn),Module._construct_md_array=(e,r,M,Hn,$n,qn,Xn,Yn,Kn)=>(Module._construct_md_array=wasmExports.construct_md_array)(e,r,M,Hn,$n,qn,Xn,Yn,Kn),Module._pull_varattnos=(e,r,M)=>(Module._pull_varattnos=wasmExports.pull_varattnos)(e,r,M),Module._makeBoolExpr=(e,r,M)=>(Module._makeBoolExpr=wasmExports.makeBoolExpr)(e,r,M),Module._get_func_name=e=>(Module._get_func_name=wasmExports.get_func_name)(e),Module._construct_array_builtin=(e,r,M)=>(Module._construct_array_builtin=wasmExports.construct_array_builtin)(e,r,M),Module._makeObjectName=(e,r,M)=>(Module._makeObjectName=wasmExports.makeObjectName)(e,r,M),Module._get_primary_key_attnos=(e,r,M)=>(Module._get_primary_key_attnos=wasmExports.get_primary_key_attnos)(e,r,M),Module._check_functional_grouping=(e,r,M,Hn,$n)=>(Module._check_functional_grouping=wasmExports.check_functional_grouping)(e,r,M,Hn,$n),Module._bms_is_subset=(e,r)=>(Module._bms_is_subset=wasmExports.bms_is_subset)(e,r),Module._getExtensionOfObject=(e,r)=>(Module._getExtensionOfObject=wasmExports.getExtensionOfObject)(e,r),Module._find_inheritance_children=(e,r)=>(Module._find_inheritance_children=wasmExports.find_inheritance_children)(e,r),Module._lappend_int=(e,r)=>(Module._lappend_int=wasmExports.lappend_int)(e,r),Module._has_superclass=e=>(Module._has_superclass=wasmExports.has_superclass)(e),Module._CheckFunctionValidatorAccess=(e,r)=>(Module._CheckFunctionValidatorAccess=wasmExports.CheckFunctionValidatorAccess)(e,r),Module._AcquireRewriteLocks=(e,r,M)=>(Module._AcquireRewriteLocks=wasmExports.AcquireRewriteLocks)(e,r,M),Module._function_parse_error_transpose=e=>(Module._function_parse_error_transpose=wasmExports.function_parse_error_transpose)(e),Module._geterrposition=()=>(Module._geterrposition=wasmExports.geterrposition)(),Module._getinternalerrposition=()=>(Module._getinternalerrposition=wasmExports.getinternalerrposition)(),Module._pg_mblen=e=>(Module._pg_mblen=wasmExports.pg_mblen)(e),Module._pg_mbstrlen_with_len=(e,r)=>(Module._pg_mbstrlen_with_len=wasmExports.pg_mbstrlen_with_len)(e,r),Module._errposition=e=>(Module._errposition=wasmExports.errposition)(e),Module._internalerrposition=e=>(Module._internalerrposition=wasmExports.internalerrposition)(e),Module._internalerrquery=e=>(Module._internalerrquery=wasmExports.internalerrquery)(e),Module._list_delete_nth_cell=(e,r)=>(Module._list_delete_nth_cell=wasmExports.list_delete_nth_cell)(e,r),Module._get_array_type=e=>(Module._get_array_type=wasmExports.get_array_type)(e),Module._smgrtruncate2=(e,r,M,Hn,$n)=>(Module._smgrtruncate2=wasmExports.smgrtruncate2)(e,r,M,Hn,$n),Module._smgrreadv=(e,r,M,Hn,$n)=>(Module._smgrreadv=wasmExports.smgrreadv)(e,r,M,Hn,$n),Module._NewRelationCreateToastTable=(e,r)=>(Module._NewRelationCreateToastTable=wasmExports.NewRelationCreateToastTable)(e,r),Module._transformStmt=(e,r)=>(Module._transformStmt=wasmExports.transformStmt)(e,r),Module._free_parsestate=e=>(Module._free_parsestate=wasmExports.free_parsestate)(e),Module._makeFromExpr=(e,r)=>(Module._makeFromExpr=wasmExports.makeFromExpr)(e,r),Module._assign_query_collations=(e,r)=>(Module._assign_query_collations=wasmExports.assign_query_collations)(e,r),Module._exprLocation=e=>(Module._exprLocation=wasmExports.exprLocation)(e),Module._ParseFuncOrColumn=(e,r,M,Hn,$n,qn,Xn)=>(Module._ParseFuncOrColumn=wasmExports.ParseFuncOrColumn)(e,r,M,Hn,$n,qn,Xn),Module._exprCollation=e=>(Module._exprCollation=wasmExports.exprCollation)(e),Module._transformSortClause=(e,r,M,Hn,$n)=>(Module._transformSortClause=wasmExports.transformSortClause)(e,r,M,Hn,$n),Module._transformDistinctClause=(e,r,M,Hn)=>(Module._transformDistinctClause=wasmExports.transformDistinctClause)(e,r,M,Hn),Module._makeTargetEntry=(e,r,M,Hn)=>(Module._makeTargetEntry=wasmExports.makeTargetEntry)(e,r,M,Hn),Module._select_common_type=(e,r,M,Hn)=>(Module._select_common_type=wasmExports.select_common_type)(e,r,M,Hn),Module._coerce_to_common_type=(e,r,M,Hn)=>(Module._coerce_to_common_type=wasmExports.coerce_to_common_type)(e,r,M,Hn),Module._select_common_collation=(e,r,M)=>(Module._select_common_collation=wasmExports.select_common_collation)(e,r,M),Module._contain_vars_of_level=(e,r)=>(Module._contain_vars_of_level=wasmExports.contain_vars_of_level)(e,r),Module._expandNSItemAttrs=(e,r,M,Hn,$n)=>(Module._expandNSItemAttrs=wasmExports.expandNSItemAttrs)(e,r,M,Hn,$n),Module._makeAlias=(e,r)=>(Module._makeAlias=wasmExports.makeAlias)(e,r),Module._addRangeTableEntryForSubquery=(e,r,M,Hn,$n)=>(Module._addRangeTableEntryForSubquery=wasmExports.addRangeTableEntryForSubquery)(e,r,M,Hn,$n),Module._assign_list_collations=(e,r)=>(Module._assign_list_collations=wasmExports.assign_list_collations)(e,r),Module._expandNSItemVars=(e,r,M,Hn,$n)=>(Module._expandNSItemVars=wasmExports.expandNSItemVars)(e,r,M,Hn,$n),Module._markTargetListOrigins=(e,r)=>(Module._markTargetListOrigins=wasmExports.markTargetListOrigins)(e,r),Module._addRangeTableEntryForJoin=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn)=>(Module._addRangeTableEntryForJoin=wasmExports.addRangeTableEntryForJoin)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn),Module._list_truncate=(e,r)=>(Module._list_truncate=wasmExports.list_truncate)(e,r),Module._makeVar=(e,r,M,Hn,$n,qn)=>(Module._makeVar=wasmExports.makeVar)(e,r,M,Hn,$n,qn),Module._makeNullConst=(e,r,M)=>(Module._makeNullConst=wasmExports.makeNullConst)(e,r,M),Module._get_sort_group_operators=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._get_sort_group_operators=wasmExports.get_sort_group_operators)(e,r,M,Hn,$n,qn,Xn,Yn),Module._locate_var_of_level=(e,r)=>(Module._locate_var_of_level=wasmExports.locate_var_of_level)(e,r),Module._setup_parser_errposition_callback=(e,r,M)=>(Module._setup_parser_errposition_callback=wasmExports.setup_parser_errposition_callback)(e,r,M),Module._cancel_parser_errposition_callback=e=>(Module._cancel_parser_errposition_callback=wasmExports.cancel_parser_errposition_callback)(e),Module._makeBoolean=e=>(Module._makeBoolean=wasmExports.makeBoolean)(e),Module._makeInteger=e=>(Module._makeInteger=wasmExports.makeInteger)(e),Module._makeSimpleA_Expr=(e,r,M,Hn,$n)=>(Module._makeSimpleA_Expr=wasmExports.makeSimpleA_Expr)(e,r,M,Hn,$n),Module._makeTypeName=e=>(Module._makeTypeName=wasmExports.makeTypeName)(e),Module._SystemTypeName=e=>(Module._SystemTypeName=wasmExports.SystemTypeName)(e),Module._makeFuncCall=(e,r,M,Hn)=>(Module._makeFuncCall=wasmExports.makeFuncCall)(e,r,M,Hn),Module._makeA_Expr=(e,r,M,Hn,$n)=>(Module._makeA_Expr=wasmExports.makeA_Expr)(e,r,M,Hn,$n),Module._list_make4_impl=(e,r,M,Hn,$n)=>(Module._list_make4_impl=wasmExports.list_make4_impl)(e,r,M,Hn,$n),Module._addTargetToSortList=(e,r,M,Hn,$n)=>(Module._addTargetToSortList=wasmExports.addTargetToSortList)(e,r,M,Hn,$n),Module._locate_agg_of_level=(e,r)=>(Module._locate_agg_of_level=wasmExports.locate_agg_of_level)(e,r),Module._list_intersection_int=(e,r)=>(Module._list_intersection_int=wasmExports.list_intersection_int)(e,r),Module._get_sortgroupclause_tle=(e,r)=>(Module._get_sortgroupclause_tle=wasmExports.get_sortgroupclause_tle)(e,r),Module._flatten_join_alias_vars=(e,r,M)=>(Module._flatten_join_alias_vars=wasmExports.flatten_join_alias_vars)(e,r,M),Module._list_member_int=(e,r)=>(Module._list_member_int=wasmExports.list_member_int)(e,r),Module._list_union_int=(e,r)=>(Module._list_union_int=wasmExports.list_union_int)(e,r),Module._makeFuncExpr=(e,r,M,Hn,$n,qn)=>(Module._makeFuncExpr=wasmExports.makeFuncExpr)(e,r,M,Hn,$n,qn),Module._get_rte_attribute_name=(e,r)=>(Module._get_rte_attribute_name=wasmExports.get_rte_attribute_name)(e,r),Module._checkNameSpaceConflicts=(e,r,M)=>(Module._checkNameSpaceConflicts=wasmExports.checkNameSpaceConflicts)(e,r,M),Module._addRangeTableEntryForENR=(e,r,M)=>(Module._addRangeTableEntryForENR=wasmExports.addRangeTableEntryForENR)(e,r,M),Module._addRangeTableEntry=(e,r,M,Hn,$n)=>(Module._addRangeTableEntry=wasmExports.addRangeTableEntry)(e,r,M,Hn,$n),Module._FigureColname=e=>(Module._FigureColname=wasmExports.FigureColname)(e),Module._coerce_to_specific_type=(e,r,M,Hn)=>(Module._coerce_to_specific_type=wasmExports.coerce_to_specific_type)(e,r,M,Hn),Module._typenameTypeIdAndMod=(e,r,M,Hn)=>(Module._typenameTypeIdAndMod=wasmExports.typenameTypeIdAndMod)(e,r,M,Hn),Module._get_typcollation=e=>(Module._get_typcollation=wasmExports.get_typcollation)(e),Module._markNullableIfNeeded=(e,r)=>(Module._markNullableIfNeeded=wasmExports.markNullableIfNeeded)(e,r),Module._markVarForSelectPriv=(e,r)=>(Module._markVarForSelectPriv=wasmExports.markVarForSelectPriv)(e,r),Module._coerce_type=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._coerce_type=wasmExports.coerce_type)(e,r,M,Hn,$n,qn,Xn,Yn),Module._addRangeTableEntryForFunction=(e,r,M,Hn,$n,qn,Xn)=>(Module._addRangeTableEntryForFunction=wasmExports.addRangeTableEntryForFunction)(e,r,M,Hn,$n,qn,Xn),Module._parserOpenTable=(e,r,M)=>(Module._parserOpenTable=wasmExports.parserOpenTable)(e,r,M),Module._strip_implicit_coercions=e=>(Module._strip_implicit_coercions=wasmExports.strip_implicit_coercions)(e),Module._colNameToVar=(e,r,M,Hn)=>(Module._colNameToVar=wasmExports.colNameToVar)(e,r,M,Hn),Module._can_coerce_type=(e,r,M,Hn)=>(Module._can_coerce_type=wasmExports.can_coerce_type)(e,r,M,Hn),Module._get_sortgroupref_tle=(e,r)=>(Module._get_sortgroupref_tle=wasmExports.get_sortgroupref_tle)(e,r),Module._assignSortGroupRef=(e,r)=>(Module._assignSortGroupRef=wasmExports.assignSortGroupRef)(e,r),Module._targetIsInSortList=(e,r,M)=>(Module._targetIsInSortList=wasmExports.targetIsInSortList)(e,r,M),Module._contain_aggs_of_level=(e,r)=>(Module._contain_aggs_of_level=wasmExports.contain_aggs_of_level)(e,r),Module._find_coercion_pathway=(e,r,M,Hn)=>(Module._find_coercion_pathway=wasmExports.find_coercion_pathway)(e,r,M,Hn),Module._typeidType=e=>(Module._typeidType=wasmExports.typeidType)(e),Module._typeTypeCollation=e=>(Module._typeTypeCollation=wasmExports.typeTypeCollation)(e),Module._typeLen=e=>(Module._typeLen=wasmExports.typeLen)(e),Module._typeByVal=e=>(Module._typeByVal=wasmExports.typeByVal)(e),Module._makeConst=(e,r,M,Hn,$n,qn,Xn)=>(Module._makeConst=wasmExports.makeConst)(e,r,M,Hn,$n,qn,Xn),Module._lookup_rowtype_tupdesc=(e,r)=>(Module._lookup_rowtype_tupdesc=wasmExports.lookup_rowtype_tupdesc)(e,r),Module._verify_common_type=(e,r)=>(Module._verify_common_type=wasmExports.verify_common_type)(e,r),Module._bms_del_member=(e,r)=>(Module._bms_del_member=wasmExports.bms_del_member)(e,r),Module._list_member=(e,r)=>(Module._list_member=wasmExports.list_member)(e,r),Module._raw_expression_tree_walker_impl=(e,r,M)=>(Module._raw_expression_tree_walker_impl=wasmExports.raw_expression_tree_walker_impl)(e,r,M),Module._type_is_rowtype=e=>(Module._type_is_rowtype=wasmExports.type_is_rowtype)(e),Module._refnameNamespaceItem=(e,r,M,Hn,$n)=>(Module._refnameNamespaceItem=wasmExports.refnameNamespaceItem)(e,r,M,Hn,$n),Module._scanNSItemForColumn=(e,r,M,Hn,$n)=>(Module._scanNSItemForColumn=wasmExports.scanNSItemForColumn)(e,r,M,Hn,$n),Module._make_op=(e,r,M,Hn,$n,qn)=>(Module._make_op=wasmExports.make_op)(e,r,M,Hn,$n,qn),Module._make_scalar_array_op=(e,r,M,Hn,$n,qn)=>(Module._make_scalar_array_op=wasmExports.make_scalar_array_op)(e,r,M,Hn,$n,qn),Module._count_nonjunk_tlist_entries=e=>(Module._count_nonjunk_tlist_entries=wasmExports.count_nonjunk_tlist_entries)(e),Module._makeWholeRowVar=(e,r,M,Hn)=>(Module._makeWholeRowVar=wasmExports.makeWholeRowVar)(e,r,M,Hn),Module._expandRTE=(e,r,M,Hn,$n,qn,Xn)=>(Module._expandRTE=wasmExports.expandRTE)(e,r,M,Hn,$n,qn,Xn),Module._geterrcode=()=>(Module._geterrcode=wasmExports.geterrcode)(),Module._bit_in=e=>(Module._bit_in=wasmExports.bit_in)(e),Module._bms_union=(e,r)=>(Module._bms_union=wasmExports.bms_union)(e,r),Module._varstr_levenshtein_less_equal=(e,r,M,Hn,$n,qn,Xn,Yn,Kn)=>(Module._varstr_levenshtein_less_equal=wasmExports.varstr_levenshtein_less_equal)(e,r,M,Hn,$n,qn,Xn,Yn,Kn),Module._errsave_start=(e,r)=>(Module._errsave_start=wasmExports.errsave_start)(e,r),Module._errsave_finish=(e,r,M,Hn)=>(Module._errsave_finish=wasmExports.errsave_finish)(e,r,M,Hn),Module._makeColumnDef=(e,r,M,Hn)=>(Module._makeColumnDef=wasmExports.makeColumnDef)(e,r,M,Hn),Module._GetDefaultOpClass=(e,r)=>(Module._GetDefaultOpClass=wasmExports.GetDefaultOpClass)(e,r),Module._ChooseRelationName=(e,r,M,Hn,$n)=>(Module._ChooseRelationName=wasmExports.ChooseRelationName)(e,r,M,Hn,$n),Module._scanner_init=(e,r,M,Hn)=>(Module._scanner_init=wasmExports.scanner_init)(e,r,M,Hn),Module._scanner_finish=e=>(Module._scanner_finish=wasmExports.scanner_finish)(e),Module._core_yylex=(e,r,M)=>(Module._core_yylex=wasmExports.core_yylex)(e,r,M),Module._isxdigit=e=>(Module._isxdigit=wasmExports.isxdigit)(e),Module._scanner_isspace=e=>(Module._scanner_isspace=wasmExports.scanner_isspace)(e),Module._truncate_identifier=(e,r,M)=>(Module._truncate_identifier=wasmExports.truncate_identifier)(e,r,M),Module._downcase_truncate_identifier=(e,r,M)=>(Module._downcase_truncate_identifier=wasmExports.downcase_truncate_identifier)(e,r,M),Module._pg_database_encoding_max_length=()=>(Module._pg_database_encoding_max_length=wasmExports.pg_database_encoding_max_length)(),Module._RenameSchema=(e,r,M)=>(Module._RenameSchema=wasmExports.RenameSchema)(e,r,M),Module._namein=e=>(Module._namein=wasmExports.namein)(e),Module._BlockSampler_Init=(e,r,M,Hn)=>(Module._BlockSampler_Init=wasmExports.BlockSampler_Init)(e,r,M,Hn),Module._reservoir_init_selection_state=(e,r)=>(Module._reservoir_init_selection_state=wasmExports.reservoir_init_selection_state)(e,r),Module._reservoir_get_next_S=(e,r,M)=>(Module._reservoir_get_next_S=wasmExports.reservoir_get_next_S)(e,r,M),Module._sampler_random_fract=e=>(Module._sampler_random_fract=wasmExports.sampler_random_fract)(e),Module._BlockSampler_HasMore=e=>(Module._BlockSampler_HasMore=wasmExports.BlockSampler_HasMore)(e),Module._BlockSampler_Next=e=>(Module._BlockSampler_Next=wasmExports.BlockSampler_Next)(e),Module._Async_Notify=(e,r)=>(Module._Async_Notify=wasmExports.Async_Notify)(e,r),Module._RangeVarCallbackMaintainsTable=(e,r,M,Hn)=>(Module._RangeVarCallbackMaintainsTable=wasmExports.RangeVarCallbackMaintainsTable)(e,r,M,Hn),Module._make_new_heap=(e,r,M,Hn,$n)=>(Module._make_new_heap=wasmExports.make_new_heap)(e,r,M,Hn,$n),Module._finish_heap_swap=(e,r,M,Hn,$n,qn,Xn,Yn,Kn)=>(Module._finish_heap_swap=wasmExports.finish_heap_swap)(e,r,M,Hn,$n,qn,Xn,Yn,Kn),Module._wasm_OpenPipeStream=(e,r)=>(Module._wasm_OpenPipeStream=wasmExports.wasm_OpenPipeStream)(e,r),Module._ClosePipeStream=e=>(Module._ClosePipeStream=wasmExports.ClosePipeStream)(e),Module._BeginCopyFrom=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._BeginCopyFrom=wasmExports.BeginCopyFrom)(e,r,M,Hn,$n,qn,Xn,Yn),Module._EndCopyFrom=e=>(Module._EndCopyFrom=wasmExports.EndCopyFrom)(e),Module._ProcessCopyOptions=(e,r,M,Hn)=>(Module._ProcessCopyOptions=wasmExports.ProcessCopyOptions)(e,r,M,Hn),Module._CopyFromErrorCallback=e=>(Module._CopyFromErrorCallback=wasmExports.CopyFromErrorCallback)(e),Module._ExecInitRangeTable=(e,r,M)=>(Module._ExecInitRangeTable=wasmExports.ExecInitRangeTable)(e,r,M),Module._ExecInitResultRelation=(e,r,M)=>(Module._ExecInitResultRelation=wasmExports.ExecInitResultRelation)(e,r,M),Module._ExecInitQual=(e,r)=>(Module._ExecInitQual=wasmExports.ExecInitQual)(e,r),Module._NextCopyFrom=(e,r,M,Hn)=>(Module._NextCopyFrom=wasmExports.NextCopyFrom)(e,r,M,Hn),Module._ExecCloseResultRelations=e=>(Module._ExecCloseResultRelations=wasmExports.ExecCloseResultRelations)(e),Module._ExecCloseRangeTableRelations=e=>(Module._ExecCloseRangeTableRelations=wasmExports.ExecCloseRangeTableRelations)(e),Module._ExecConstraints=(e,r,M)=>(Module._ExecConstraints=wasmExports.ExecConstraints)(e,r,M),Module._ExecInsertIndexTuples=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._ExecInsertIndexTuples=wasmExports.ExecInsertIndexTuples)(e,r,M,Hn,$n,qn,Xn,Yn),Module._build_column_default=(e,r)=>(Module._build_column_default=wasmExports.build_column_default)(e,r),Module._ExecInitExpr=(e,r)=>(Module._ExecInitExpr=wasmExports.ExecInitExpr)(e,r),Module._NextCopyFromRawFields=(e,r,M)=>(Module._NextCopyFromRawFields=wasmExports.NextCopyFromRawFields)(e,r,M),Module._tolower=e=>(Module._tolower=wasmExports.tolower)(e),Module._PushCopiedSnapshot=e=>(Module._PushCopiedSnapshot=wasmExports.PushCopiedSnapshot)(e),Module._UpdateActiveSnapshotCommandId=()=>(Module._UpdateActiveSnapshotCommandId=wasmExports.UpdateActiveSnapshotCommandId)(),Module._CreateQueryDesc=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._CreateQueryDesc=wasmExports.CreateQueryDesc)(e,r,M,Hn,$n,qn,Xn,Yn),Module._ExecutorStart=(e,r)=>(Module._ExecutorStart=wasmExports.ExecutorStart)(e,r),Module._ExecutorFinish=e=>(Module._ExecutorFinish=wasmExports.ExecutorFinish)(e),Module._ExecutorEnd=e=>(Module._ExecutorEnd=wasmExports.ExecutorEnd)(e),Module._FreeQueryDesc=e=>(Module._FreeQueryDesc=wasmExports.FreeQueryDesc)(e),Module._pg_server_to_any=(e,r,M)=>(Module._pg_server_to_any=wasmExports.pg_server_to_any)(e,r,M),Module._ExecutorRun=(e,r,M,Hn)=>(Module._ExecutorRun=wasmExports.ExecutorRun)(e,r,M,Hn),Module._CreateTableAsRelExists=e=>(Module._CreateTableAsRelExists=wasmExports.CreateTableAsRelExists)(e),Module._DefineRelation=(e,r,M,Hn,$n,qn)=>(Module._DefineRelation=wasmExports.DefineRelation)(e,r,M,Hn,$n,qn),Module._atof=e=>(Module._atof=wasmExports.atof)(e),Module._int8in=e=>(Module._int8in=wasmExports.int8in)(e),Module._oidin=e=>(Module._oidin=wasmExports.oidin)(e),Module._RemoveObjects=e=>(Module._RemoveObjects=wasmExports.RemoveObjects)(e),Module._GetCommandTagName=e=>(Module._GetCommandTagName=wasmExports.GetCommandTagName)(e),Module._ExplainBeginOutput=e=>(Module._ExplainBeginOutput=wasmExports.ExplainBeginOutput)(e),Module._NewExplainState=()=>(Module._NewExplainState=wasmExports.NewExplainState)(),Module._ExplainEndOutput=e=>(Module._ExplainEndOutput=wasmExports.ExplainEndOutput)(e),Module._ExplainPrintPlan=(e,r)=>(Module._ExplainPrintPlan=wasmExports.ExplainPrintPlan)(e,r),Module._ExplainPrintTriggers=(e,r)=>(Module._ExplainPrintTriggers=wasmExports.ExplainPrintTriggers)(e,r),Module._ExplainPrintJITSummary=(e,r)=>(Module._ExplainPrintJITSummary=wasmExports.ExplainPrintJITSummary)(e,r),Module._InstrEndLoop=e=>(Module._InstrEndLoop=wasmExports.InstrEndLoop)(e),Module._ExplainPropertyInteger=(e,r,M,Hn)=>(Module._ExplainPropertyInteger=wasmExports.ExplainPropertyInteger)(e,r,M,Hn),Module._ExplainQueryText=(e,r)=>(Module._ExplainQueryText=wasmExports.ExplainQueryText)(e,r),Module._ExplainPropertyText=(e,r,M)=>(Module._ExplainPropertyText=wasmExports.ExplainPropertyText)(e,r,M),Module._ExplainQueryParameters=(e,r,M)=>(Module._ExplainQueryParameters=wasmExports.ExplainQueryParameters)(e,r,M),Module._get_func_namespace=e=>(Module._get_func_namespace=wasmExports.get_func_namespace)(e),Module._CreateSchemaCommand=(e,r,M,Hn)=>(Module._CreateSchemaCommand=wasmExports.CreateSchemaCommand)(e,r,M,Hn),Module._get_rel_type_id=e=>(Module._get_rel_type_id=wasmExports.get_rel_type_id)(e),Module._set_config_option=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._set_config_option=wasmExports.set_config_option)(e,r,M,Hn,$n,qn,Xn,Yn),Module._pg_any_to_server=(e,r,M)=>(Module._pg_any_to_server=wasmExports.pg_any_to_server)(e,r,M),Module._DirectFunctionCall4Coll=(e,r,M,Hn,$n,qn)=>(Module._DirectFunctionCall4Coll=wasmExports.DirectFunctionCall4Coll)(e,r,M,Hn,$n,qn),Module._replace_text=e=>(Module._replace_text=wasmExports.replace_text)(e),Module._ProcessUtility=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._ProcessUtility=wasmExports.ProcessUtility)(e,r,M,Hn,$n,qn,Xn,Yn),Module._list_delete_cell=(e,r)=>(Module._list_delete_cell=wasmExports.list_delete_cell)(e,r),Module._GetForeignDataWrapper=e=>(Module._GetForeignDataWrapper=wasmExports.GetForeignDataWrapper)(e),Module._CreateExprContext=e=>(Module._CreateExprContext=wasmExports.CreateExprContext)(e),Module._EnsurePortalSnapshotExists=()=>(Module._EnsurePortalSnapshotExists=wasmExports.EnsurePortalSnapshotExists)(),Module._CheckIndexCompatible=(e,r,M,Hn)=>(Module._CheckIndexCompatible=wasmExports.CheckIndexCompatible)(e,r,M,Hn),Module._pgstat_count_truncate=e=>(Module._pgstat_count_truncate=wasmExports.pgstat_count_truncate)(e),Module._SPI_connect=()=>(Module._SPI_connect=wasmExports.SPI_connect)(),Module._SPI_exec=(e,r)=>(Module._SPI_exec=wasmExports.SPI_exec)(e,r),Module._SPI_execute=(e,r,M)=>(Module._SPI_execute=wasmExports.SPI_execute)(e,r,M),Module._SPI_getvalue=(e,r,M)=>(Module._SPI_getvalue=wasmExports.SPI_getvalue)(e,r,M),Module._generate_operator_clause=(e,r,M,Hn,$n,qn)=>(Module._generate_operator_clause=wasmExports.generate_operator_clause)(e,r,M,Hn,$n,qn),Module._SPI_finish=()=>(Module._SPI_finish=wasmExports.SPI_finish)(),Module._CreateTransientRelDestReceiver=e=>(Module._CreateTransientRelDestReceiver=wasmExports.CreateTransientRelDestReceiver)(e),Module._MemoryContextSetIdentifier=(e,r)=>(Module._MemoryContextSetIdentifier=wasmExports.MemoryContextSetIdentifier)(e,r),Module._checkExprHasSubLink=e=>(Module._checkExprHasSubLink=wasmExports.checkExprHasSubLink)(e),Module._SetTuplestoreDestReceiverParams=(e,r,M,Hn,$n,qn)=>(Module._SetTuplestoreDestReceiverParams=wasmExports.SetTuplestoreDestReceiverParams)(e,r,M,Hn,$n,qn),Module._tuplestore_rescan=e=>(Module._tuplestore_rescan=wasmExports.tuplestore_rescan)(e),Module._MemoryContextDeleteChildren=e=>(Module._MemoryContextDeleteChildren=wasmExports.MemoryContextDeleteChildren)(e),Module._ReleaseCachedPlan=(e,r)=>(Module._ReleaseCachedPlan=wasmExports.ReleaseCachedPlan)(e,r),Module._DefineSequence=(e,r,M)=>(Module._DefineSequence=wasmExports.DefineSequence)(e,r,M),Module._AlterSequence=(e,r,M)=>(Module._AlterSequence=wasmExports.AlterSequence)(e,r,M),Module._nextval=e=>(Module._nextval=wasmExports.nextval)(e),Module._textToQualifiedNameList=e=>(Module._textToQualifiedNameList=wasmExports.textToQualifiedNameList)(e),Module._nextval_internal=(e,r)=>(Module._nextval_internal=wasmExports.nextval_internal)(e,r),Module._setval_oid=e=>(Module._setval_oid=wasmExports.setval_oid)(e),Module._tuplestore_gettupleslot=(e,r,M,Hn)=>(Module._tuplestore_gettupleslot=wasmExports.tuplestore_gettupleslot)(e,r,M,Hn),Module._list_delete=(e,r)=>(Module._list_delete=wasmExports.list_delete)(e,r),Module._tuplestore_end=e=>(Module._tuplestore_end=wasmExports.tuplestore_end)(e),Module._list_append_unique=(e,r)=>(Module._list_append_unique=wasmExports.list_append_unique)(e,r),Module._quote_literal_cstr=e=>(Module._quote_literal_cstr=wasmExports.quote_literal_cstr)(e),Module._contain_mutable_functions=e=>(Module._contain_mutable_functions=wasmExports.contain_mutable_functions)(e),Module._RemoveRelations=e=>(Module._RemoveRelations=wasmExports.RemoveRelations)(e),Module._ExecuteTruncateGuts=(e,r,M,Hn,$n,qn)=>(Module._ExecuteTruncateGuts=wasmExports.ExecuteTruncateGuts)(e,r,M,Hn,$n,qn),Module._InitResultRelInfo=(e,r,M,Hn,$n)=>(Module._InitResultRelInfo=wasmExports.InitResultRelInfo)(e,r,M,Hn,$n),Module._AlterTable=(e,r,M)=>(Module._AlterTable=wasmExports.AlterTable)(e,r,M),Module._bms_make_singleton=e=>(Module._bms_make_singleton=wasmExports.bms_make_singleton)(e),Module._ChangeVarNodes=(e,r,M,Hn)=>(Module._ChangeVarNodes=wasmExports.ChangeVarNodes)(e,r,M,Hn),Module._tuplestore_puttupleslot=(e,r)=>(Module._tuplestore_puttupleslot=wasmExports.tuplestore_puttupleslot)(e,r),Module._tuplestore_begin_heap=(e,r,M)=>(Module._tuplestore_begin_heap=wasmExports.tuplestore_begin_heap)(e,r,M),Module._ExecForceStoreHeapTuple=(e,r,M)=>(Module._ExecForceStoreHeapTuple=wasmExports.ExecForceStoreHeapTuple)(e,r,M),Module._ExecUpdateLockMode=(e,r)=>(Module._ExecUpdateLockMode=wasmExports.ExecUpdateLockMode)(e,r),Module._strtod=(e,r)=>(Module._strtod=wasmExports.strtod)(e,r),Module._plain_crypt_verify=(e,r,M,Hn)=>(Module._plain_crypt_verify=wasmExports.plain_crypt_verify)(e,r,M,Hn),Module._ProcessConfigFile=e=>(Module._ProcessConfigFile=wasmExports.ProcessConfigFile)(e),Module._ExecReScan=e=>(Module._ExecReScan=wasmExports.ExecReScan)(e),Module._ExecAsyncResponse=e=>(Module._ExecAsyncResponse=wasmExports.ExecAsyncResponse)(e),Module._ExecAsyncRequestDone=(e,r)=>(Module._ExecAsyncRequestDone=wasmExports.ExecAsyncRequestDone)(e,r),Module._ExecAsyncRequestPending=e=>(Module._ExecAsyncRequestPending=wasmExports.ExecAsyncRequestPending)(e),Module._ExprEvalPushStep=(e,r)=>(Module._ExprEvalPushStep=wasmExports.ExprEvalPushStep)(e,r),Module._ExecInitExprWithParams=(e,r)=>(Module._ExecInitExprWithParams=wasmExports.ExecInitExprWithParams)(e,r),Module._ExecInitExprList=(e,r)=>(Module._ExecInitExprList=wasmExports.ExecInitExprList)(e,r),Module._ExecGetResultType=e=>(Module._ExecGetResultType=wasmExports.ExecGetResultType)(e),Module._ExecInitExtraTupleSlot=(e,r,M)=>(Module._ExecInitExtraTupleSlot=wasmExports.ExecInitExtraTupleSlot)(e,r,M),Module._MakeExpandedObjectReadOnlyInternal=e=>(Module._MakeExpandedObjectReadOnlyInternal=wasmExports.MakeExpandedObjectReadOnlyInternal)(e),Module._tuplesort_puttupleslot=(e,r)=>(Module._tuplesort_puttupleslot=wasmExports.tuplesort_puttupleslot)(e,r),Module._ArrayGetNItems=(e,r)=>(Module._ArrayGetNItems=wasmExports.ArrayGetNItems)(e,r),Module._expanded_record_fetch_tupdesc=e=>(Module._expanded_record_fetch_tupdesc=wasmExports.expanded_record_fetch_tupdesc)(e),Module._expanded_record_fetch_field=(e,r,M)=>(Module._expanded_record_fetch_field=wasmExports.expanded_record_fetch_field)(e,r,M),Module._json_validate=(e,r,M)=>(Module._json_validate=wasmExports.json_validate)(e,r,M),Module._JsonbValueToJsonb=e=>(Module._JsonbValueToJsonb=wasmExports.JsonbValueToJsonb)(e),Module._numeric_out=e=>(Module._numeric_out=wasmExports.numeric_out)(e),Module._boolout=e=>(Module._boolout=wasmExports.boolout)(e),Module._bool_int4=e=>(Module._bool_int4=wasmExports.bool_int4)(e),Module._lookup_rowtype_tupdesc_domain=(e,r,M)=>(Module._lookup_rowtype_tupdesc_domain=wasmExports.lookup_rowtype_tupdesc_domain)(e,r,M),Module._MemoryContextGetParent=e=>(Module._MemoryContextGetParent=wasmExports.MemoryContextGetParent)(e),Module._DeleteExpandedObject=e=>(Module._DeleteExpandedObject=wasmExports.DeleteExpandedObject)(e),Module._ExecFindJunkAttributeInTlist=(e,r)=>(Module._ExecFindJunkAttributeInTlist=wasmExports.ExecFindJunkAttributeInTlist)(e,r),Module._standard_ExecutorStart=(e,r)=>(Module._standard_ExecutorStart=wasmExports.standard_ExecutorStart)(e,r),Module._ExecInitNode=(e,r,M)=>(Module._ExecInitNode=wasmExports.ExecInitNode)(e,r,M),Module._standard_ExecutorRun=(e,r,M,Hn)=>(Module._standard_ExecutorRun=wasmExports.standard_ExecutorRun)(e,r,M,Hn),Module._standard_ExecutorFinish=e=>(Module._standard_ExecutorFinish=wasmExports.standard_ExecutorFinish)(e),Module._standard_ExecutorEnd=e=>(Module._standard_ExecutorEnd=wasmExports.standard_ExecutorEnd)(e),Module._ExecEndNode=e=>(Module._ExecEndNode=wasmExports.ExecEndNode)(e),Module._InstrAlloc=(e,r,M)=>(Module._InstrAlloc=wasmExports.InstrAlloc)(e,r,M),Module._MakeTupleTableSlot=(e,r)=>(Module._MakeTupleTableSlot=wasmExports.MakeTupleTableSlot)(e,r),Module._ExecWithCheckOptions=(e,r,M,Hn)=>(Module._ExecWithCheckOptions=wasmExports.ExecWithCheckOptions)(e,r,M,Hn),Module._get_typlenbyval=(e,r,M)=>(Module._get_typlenbyval=wasmExports.get_typlenbyval)(e,r,M),Module._ExecAssignExprContext=(e,r)=>(Module._ExecAssignExprContext=wasmExports.ExecAssignExprContext)(e,r),Module._ExecInitScanTupleSlot=(e,r,M,Hn)=>(Module._ExecInitScanTupleSlot=wasmExports.ExecInitScanTupleSlot)(e,r,M,Hn),Module._InputFunctionCall=(e,r,M,Hn)=>(Module._InputFunctionCall=wasmExports.InputFunctionCall)(e,r,M,Hn),Module._list_delete_ptr=(e,r)=>(Module._list_delete_ptr=wasmExports.list_delete_ptr)(e,r),Module._FreeExprContext=(e,r)=>(Module._FreeExprContext=wasmExports.FreeExprContext)(e,r),Module._ExecAssignProjectionInfo=(e,r)=>(Module._ExecAssignProjectionInfo=wasmExports.ExecAssignProjectionInfo)(e,r),Module._ExecOpenScanRelation=(e,r,M)=>(Module._ExecOpenScanRelation=wasmExports.ExecOpenScanRelation)(e,r,M),Module._bms_intersect=(e,r)=>(Module._bms_intersect=wasmExports.bms_intersect)(e,r),Module._ExecGetReturningSlot=(e,r)=>(Module._ExecGetReturningSlot=wasmExports.ExecGetReturningSlot)(e,r),Module._ExecGetResultRelCheckAsUser=(e,r)=>(Module._ExecGetResultRelCheckAsUser=wasmExports.ExecGetResultRelCheckAsUser)(e,r),Module._get_call_expr_argtype=(e,r)=>(Module._get_call_expr_argtype=wasmExports.get_call_expr_argtype)(e,r),Module._tuplestore_clear=e=>(Module._tuplestore_clear=wasmExports.tuplestore_clear)(e),Module._InstrUpdateTupleCount=(e,r)=>(Module._InstrUpdateTupleCount=wasmExports.InstrUpdateTupleCount)(e,r),Module._tuplesort_begin_heap=(e,r,M,Hn,$n,qn,Xn,Yn,Kn)=>(Module._tuplesort_begin_heap=wasmExports.tuplesort_begin_heap)(e,r,M,Hn,$n,qn,Xn,Yn,Kn),Module._tuplesort_gettupleslot=(e,r,M,Hn,$n)=>(Module._tuplesort_gettupleslot=wasmExports.tuplesort_gettupleslot)(e,r,M,Hn,$n),Module._AddWaitEventToSet=(e,r,M,Hn,$n)=>(Module._AddWaitEventToSet=wasmExports.AddWaitEventToSet)(e,r,M,Hn,$n),Module._GetNumRegisteredWaitEvents=e=>(Module._GetNumRegisteredWaitEvents=wasmExports.GetNumRegisteredWaitEvents)(e),Module._get_attstatsslot=(e,r,M,Hn,$n)=>(Module._get_attstatsslot=wasmExports.get_attstatsslot)(e,r,M,Hn,$n),Module._free_attstatsslot=e=>(Module._free_attstatsslot=wasmExports.free_attstatsslot)(e),Module._tuplesort_reset=e=>(Module._tuplesort_reset=wasmExports.tuplesort_reset)(e),Module._pairingheap_first=e=>(Module._pairingheap_first=wasmExports.pairingheap_first)(e),Module._bms_nonempty_difference=(e,r)=>(Module._bms_nonempty_difference=wasmExports.bms_nonempty_difference)(e,r),Module._datum_image_hash=(e,r,M)=>(Module._datum_image_hash=wasmExports.datum_image_hash)(e,r,M),Module._tuplesort_rescan=e=>(Module._tuplesort_rescan=wasmExports.tuplesort_rescan)(e),Module._SPI_connect_ext=e=>(Module._SPI_connect_ext=wasmExports.SPI_connect_ext)(e),Module._SPI_commit=()=>(Module._SPI_commit=wasmExports.SPI_commit)(),Module._CopyErrorData=()=>(Module._CopyErrorData=wasmExports.CopyErrorData)(),Module._ReThrowError=e=>(Module._ReThrowError=wasmExports.ReThrowError)(e),Module._SPI_commit_and_chain=()=>(Module._SPI_commit_and_chain=wasmExports.SPI_commit_and_chain)(),Module._SPI_rollback=()=>(Module._SPI_rollback=wasmExports.SPI_rollback)(),Module._SPI_rollback_and_chain=()=>(Module._SPI_rollback_and_chain=wasmExports.SPI_rollback_and_chain)(),Module._SPI_freetuptable=e=>(Module._SPI_freetuptable=wasmExports.SPI_freetuptable)(e),Module._SPI_execute_extended=(e,r)=>(Module._SPI_execute_extended=wasmExports.SPI_execute_extended)(e,r),Module._SPI_execute_plan=(e,r,M,Hn,$n)=>(Module._SPI_execute_plan=wasmExports.SPI_execute_plan)(e,r,M,Hn,$n),Module._SPI_execp=(e,r,M,Hn)=>(Module._SPI_execp=wasmExports.SPI_execp)(e,r,M,Hn),Module._SPI_execute_plan_extended=(e,r)=>(Module._SPI_execute_plan_extended=wasmExports.SPI_execute_plan_extended)(e,r),Module._SPI_execute_plan_with_paramlist=(e,r,M,Hn)=>(Module._SPI_execute_plan_with_paramlist=wasmExports.SPI_execute_plan_with_paramlist)(e,r,M,Hn),Module._SPI_prepare=(e,r,M)=>(Module._SPI_prepare=wasmExports.SPI_prepare)(e,r,M),Module._SPI_prepare_extended=(e,r)=>(Module._SPI_prepare_extended=wasmExports.SPI_prepare_extended)(e,r),Module._SPI_keepplan=e=>(Module._SPI_keepplan=wasmExports.SPI_keepplan)(e),Module._SPI_freeplan=e=>(Module._SPI_freeplan=wasmExports.SPI_freeplan)(e),Module._SPI_copytuple=e=>(Module._SPI_copytuple=wasmExports.SPI_copytuple)(e),Module._SPI_returntuple=(e,r)=>(Module._SPI_returntuple=wasmExports.SPI_returntuple)(e,r),Module._SPI_fnumber=(e,r)=>(Module._SPI_fnumber=wasmExports.SPI_fnumber)(e,r),Module._SPI_fname=(e,r)=>(Module._SPI_fname=wasmExports.SPI_fname)(e,r),Module._SPI_getbinval=(e,r,M,Hn)=>(Module._SPI_getbinval=wasmExports.SPI_getbinval)(e,r,M,Hn),Module._SPI_gettype=(e,r)=>(Module._SPI_gettype=wasmExports.SPI_gettype)(e,r),Module._SPI_gettypeid=(e,r)=>(Module._SPI_gettypeid=wasmExports.SPI_gettypeid)(e,r),Module._SPI_getrelname=e=>(Module._SPI_getrelname=wasmExports.SPI_getrelname)(e),Module._SPI_palloc=e=>(Module._SPI_palloc=wasmExports.SPI_palloc)(e),Module._SPI_datumTransfer=(e,r,M)=>(Module._SPI_datumTransfer=wasmExports.SPI_datumTransfer)(e,r,M),Module._datumTransfer=(e,r,M)=>(Module._datumTransfer=wasmExports.datumTransfer)(e,r,M),Module._SPI_cursor_open_with_paramlist=(e,r,M,Hn)=>(Module._SPI_cursor_open_with_paramlist=wasmExports.SPI_cursor_open_with_paramlist)(e,r,M,Hn),Module._SPI_cursor_parse_open=(e,r,M)=>(Module._SPI_cursor_parse_open=wasmExports.SPI_cursor_parse_open)(e,r,M),Module._SPI_cursor_find=e=>(Module._SPI_cursor_find=wasmExports.SPI_cursor_find)(e),Module._SPI_cursor_fetch=(e,r,M)=>(Module._SPI_cursor_fetch=wasmExports.SPI_cursor_fetch)(e,r,M),Module._SPI_scroll_cursor_fetch=(e,r,M)=>(Module._SPI_scroll_cursor_fetch=wasmExports.SPI_scroll_cursor_fetch)(e,r,M),Module._SPI_scroll_cursor_move=(e,r,M)=>(Module._SPI_scroll_cursor_move=wasmExports.SPI_scroll_cursor_move)(e,r,M),Module._SPI_cursor_close=e=>(Module._SPI_cursor_close=wasmExports.SPI_cursor_close)(e),Module._SPI_plan_is_valid=e=>(Module._SPI_plan_is_valid=wasmExports.SPI_plan_is_valid)(e),Module._SPI_result_code_string=e=>(Module._SPI_result_code_string=wasmExports.SPI_result_code_string)(e),Module._SPI_plan_get_plan_sources=e=>(Module._SPI_plan_get_plan_sources=wasmExports.SPI_plan_get_plan_sources)(e),Module._SPI_plan_get_cached_plan=e=>(Module._SPI_plan_get_cached_plan=wasmExports.SPI_plan_get_cached_plan)(e),Module._SPI_register_relation=e=>(Module._SPI_register_relation=wasmExports.SPI_register_relation)(e),Module._create_queryEnv=()=>(Module._create_queryEnv=wasmExports.create_queryEnv)(),Module._register_ENR=(e,r)=>(Module._register_ENR=wasmExports.register_ENR)(e,r),Module._SPI_register_trigger_data=e=>(Module._SPI_register_trigger_data=wasmExports.SPI_register_trigger_data)(e),Module._tuplestore_tuple_count=e=>(Module._tuplestore_tuple_count=wasmExports.tuplestore_tuple_count)(e),Module._GetUserMapping=(e,r)=>(Module._GetUserMapping=wasmExports.GetUserMapping)(e,r),Module._GetForeignTable=e=>(Module._GetForeignTable=wasmExports.GetForeignTable)(e),Module._GetForeignColumnOptions=(e,r)=>(Module._GetForeignColumnOptions=wasmExports.GetForeignColumnOptions)(e,r),Module._initClosestMatch=(e,r,M)=>(Module._initClosestMatch=wasmExports.initClosestMatch)(e,r,M),Module._updateClosestMatch=(e,r)=>(Module._updateClosestMatch=wasmExports.updateClosestMatch)(e,r),Module._getClosestMatch=e=>(Module._getClosestMatch=wasmExports.getClosestMatch)(e),Module._GetExistingLocalJoinPath=e=>(Module._GetExistingLocalJoinPath=wasmExports.GetExistingLocalJoinPath)(e),Module._bloom_create=(e,r,M)=>(Module._bloom_create=wasmExports.bloom_create)(e,r,M),Module._bloom_free=e=>(Module._bloom_free=wasmExports.bloom_free)(e),Module._bloom_add_element=(e,r,M)=>(Module._bloom_add_element=wasmExports.bloom_add_element)(e,r,M),Module._bloom_lacks_element=(e,r,M)=>(Module._bloom_lacks_element=wasmExports.bloom_lacks_element)(e,r,M),Module._bloom_prop_bits_set=e=>(Module._bloom_prop_bits_set=wasmExports.bloom_prop_bits_set)(e),Module._gai_strerror=e=>(Module._gai_strerror=wasmExports.gai_strerror)(e),Module._socket=(e,r,M)=>(Module._socket=wasmExports.socket)(e,r,M),Module._connect=(e,r,M)=>(Module._connect=wasmExports.connect)(e,r,M),Module._send=(e,r,M,Hn)=>(Module._send=wasmExports.send)(e,r,M,Hn),Module._recv=(e,r,M,Hn)=>(Module._recv=wasmExports.recv)(e,r,M,Hn),Module._be_lo_unlink=e=>(Module._be_lo_unlink=wasmExports.be_lo_unlink)(e),Module._text_to_cstring_buffer=(e,r,M)=>(Module._text_to_cstring_buffer=wasmExports.text_to_cstring_buffer)(e,r,M),Module._set_read_write_cbs=(e,r)=>(Module._set_read_write_cbs=wasmExports.set_read_write_cbs)(e,r),Module._setsockopt=(e,r,M,Hn,$n)=>(Module._setsockopt=wasmExports.setsockopt)(e,r,M,Hn,$n),Module._getsockopt=(e,r,M,Hn,$n)=>(Module._getsockopt=wasmExports.getsockopt)(e,r,M,Hn,$n),Module._getsockname=(e,r,M)=>(Module._getsockname=wasmExports.getsockname)(e,r,M),Module._poll=(e,r,M)=>(Module._poll=wasmExports.poll)(e,r,M),Module._pg_mb2wchar_with_len=(e,r,M)=>(Module._pg_mb2wchar_with_len=wasmExports.pg_mb2wchar_with_len)(e,r,M),Module._pg_regcomp=(e,r,M,Hn,$n)=>(Module._pg_regcomp=wasmExports.pg_regcomp)(e,r,M,Hn,$n),Module._pg_regerror=(e,r,M,Hn)=>(Module._pg_regerror=wasmExports.pg_regerror)(e,r,M,Hn),Module._strcat=(e,r)=>(Module._strcat=wasmExports.strcat)(e,r),Module._pq_sendtext=(e,r,M)=>(Module._pq_sendtext=wasmExports.pq_sendtext)(e,r,M),Module._pq_sendfloat4=(e,r)=>(Module._pq_sendfloat4=wasmExports.pq_sendfloat4)(e,r),Module._pq_sendfloat8=(e,r)=>(Module._pq_sendfloat8=wasmExports.pq_sendfloat8)(e,r),Module._pq_begintypsend=e=>(Module._pq_begintypsend=wasmExports.pq_begintypsend)(e),Module._pq_endtypsend=e=>(Module._pq_endtypsend=wasmExports.pq_endtypsend)(e),Module._pq_getmsgfloat4=e=>(Module._pq_getmsgfloat4=wasmExports.pq_getmsgfloat4)(e),Module._pq_getmsgfloat8=e=>(Module._pq_getmsgfloat8=wasmExports.pq_getmsgfloat8)(e),Module._pq_getmsgtext=(e,r,M)=>(Module._pq_getmsgtext=wasmExports.pq_getmsgtext)(e,r,M),Module._pg_strtoint32=e=>(Module._pg_strtoint32=wasmExports.pg_strtoint32)(e),Module._bms_membership=e=>(Module._bms_membership=wasmExports.bms_membership)(e),Module._RegisterExtensibleNodeMethods=e=>(Module._RegisterExtensibleNodeMethods=wasmExports.RegisterExtensibleNodeMethods)(e),Module._list_make5_impl=(e,r,M,Hn,$n,qn)=>(Module._list_make5_impl=wasmExports.list_make5_impl)(e,r,M,Hn,$n,qn),Module._list_insert_nth=(e,r,M)=>(Module._list_insert_nth=wasmExports.list_insert_nth)(e,r,M),Module._list_member_ptr=(e,r)=>(Module._list_member_ptr=wasmExports.list_member_ptr)(e,r),Module._list_append_unique_ptr=(e,r)=>(Module._list_append_unique_ptr=wasmExports.list_append_unique_ptr)(e,r),Module._make_opclause=(e,r,M,Hn,$n,qn,Xn)=>(Module._make_opclause=wasmExports.make_opclause)(e,r,M,Hn,$n,qn,Xn),Module._exprIsLengthCoercion=(e,r)=>(Module._exprIsLengthCoercion=wasmExports.exprIsLengthCoercion)(e,r),Module._fix_opfuncids=e=>(Module._fix_opfuncids=wasmExports.fix_opfuncids)(e),Module._outToken=(e,r)=>(Module._outToken=wasmExports.outToken)(e,r),Module._outNode=(e,r)=>(Module._outNode=wasmExports.outNode)(e,r),Module._CleanQuerytext=(e,r,M)=>(Module._CleanQuerytext=wasmExports.CleanQuerytext)(e,r,M),Module._EnableQueryId=()=>(Module._EnableQueryId=wasmExports.EnableQueryId)(),Module._nodeRead=(e,r)=>(Module._nodeRead=wasmExports.nodeRead)(e,r),Module._pg_strtok=e=>(Module._pg_strtok=wasmExports.pg_strtok)(e),Module._debackslash=(e,r)=>(Module._debackslash=wasmExports.debackslash)(e,r),Module._find_base_rel=(e,r)=>(Module._find_base_rel=wasmExports.find_base_rel)(e,r),Module._add_path=(e,r)=>(Module._add_path=wasmExports.add_path)(e,r),Module._pathkeys_contained_in=(e,r)=>(Module._pathkeys_contained_in=wasmExports.pathkeys_contained_in)(e,r),Module._create_sort_path=(e,r,M,Hn,$n)=>(Module._create_sort_path=wasmExports.create_sort_path)(e,r,M,Hn,$n),Module._set_baserel_size_estimates=(e,r)=>(Module._set_baserel_size_estimates=wasmExports.set_baserel_size_estimates)(e,r),Module._clauselist_selectivity=(e,r,M,Hn,$n)=>(Module._clauselist_selectivity=wasmExports.clauselist_selectivity)(e,r,M,Hn,$n),Module._get_tablespace_page_costs=(e,r,M)=>(Module._get_tablespace_page_costs=wasmExports.get_tablespace_page_costs)(e,r,M),Module._cost_qual_eval=(e,r,M)=>(Module._cost_qual_eval=wasmExports.cost_qual_eval)(e,r,M),Module._estimate_num_groups=(e,r,M,Hn,$n)=>(Module._estimate_num_groups=wasmExports.estimate_num_groups)(e,r,M,Hn,$n),Module._cost_sort=(e,r,M,Hn,$n,qn,Xn,Yn,Kn)=>(Module._cost_sort=wasmExports.cost_sort)(e,r,M,Hn,$n,qn,Xn,Yn,Kn),Module._get_sortgrouplist_exprs=(e,r)=>(Module._get_sortgrouplist_exprs=wasmExports.get_sortgrouplist_exprs)(e,r),Module._make_restrictinfo=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn)=>(Module._make_restrictinfo=wasmExports.make_restrictinfo)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn),Module._generate_implied_equalities_for_column=(e,r,M,Hn,$n)=>(Module._generate_implied_equalities_for_column=wasmExports.generate_implied_equalities_for_column)(e,r,M,Hn,$n),Module._eclass_useful_for_merging=(e,r,M)=>(Module._eclass_useful_for_merging=wasmExports.eclass_useful_for_merging)(e,r,M),Module._join_clause_is_movable_to=(e,r)=>(Module._join_clause_is_movable_to=wasmExports.join_clause_is_movable_to)(e,r),Module._get_plan_rowmark=(e,r)=>(Module._get_plan_rowmark=wasmExports.get_plan_rowmark)(e,r),Module._update_mergeclause_eclasses=(e,r)=>(Module._update_mergeclause_eclasses=wasmExports.update_mergeclause_eclasses)(e,r),Module._find_join_rel=(e,r)=>(Module._find_join_rel=wasmExports.find_join_rel)(e,r),Module._make_canonical_pathkey=(e,r,M,Hn,$n)=>(Module._make_canonical_pathkey=wasmExports.make_canonical_pathkey)(e,r,M,Hn,$n),Module._get_sortgroupref_clause_noerr=(e,r)=>(Module._get_sortgroupref_clause_noerr=wasmExports.get_sortgroupref_clause_noerr)(e,r),Module._extract_actual_clauses=(e,r)=>(Module._extract_actual_clauses=wasmExports.extract_actual_clauses)(e,r),Module._change_plan_targetlist=(e,r,M)=>(Module._change_plan_targetlist=wasmExports.change_plan_targetlist)(e,r,M),Module._make_foreignscan=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._make_foreignscan=wasmExports.make_foreignscan)(e,r,M,Hn,$n,qn,Xn,Yn),Module._tlist_member=(e,r)=>(Module._tlist_member=wasmExports.tlist_member)(e,r),Module._pull_vars_of_level=(e,r)=>(Module._pull_vars_of_level=wasmExports.pull_vars_of_level)(e,r),Module._IncrementVarSublevelsUp=(e,r,M)=>(Module._IncrementVarSublevelsUp=wasmExports.IncrementVarSublevelsUp)(e,r,M),Module._standard_planner=(e,r,M,Hn)=>(Module._standard_planner=wasmExports.standard_planner)(e,r,M,Hn),Module._get_relids_in_jointree=(e,r,M)=>(Module._get_relids_in_jointree=wasmExports.get_relids_in_jointree)(e,r,M),Module._SS_process_sublinks=(e,r,M)=>(Module._SS_process_sublinks=wasmExports.SS_process_sublinks)(e,r,M),Module._add_new_columns_to_pathtarget=(e,r)=>(Module._add_new_columns_to_pathtarget=wasmExports.add_new_columns_to_pathtarget)(e,r),Module._get_agg_clause_costs=(e,r,M)=>(Module._get_agg_clause_costs=wasmExports.get_agg_clause_costs)(e,r,M),Module._grouping_is_sortable=e=>(Module._grouping_is_sortable=wasmExports.grouping_is_sortable)(e),Module._copy_pathtarget=e=>(Module._copy_pathtarget=wasmExports.copy_pathtarget)(e),Module._create_projection_path=(e,r,M,Hn)=>(Module._create_projection_path=wasmExports.create_projection_path)(e,r,M,Hn),Module._GetSysCacheHashValue=(e,r,M,Hn,$n)=>(Module._GetSysCacheHashValue=wasmExports.GetSysCacheHashValue)(e,r,M,Hn,$n),Module._get_translated_update_targetlist=(e,r,M,Hn)=>(Module._get_translated_update_targetlist=wasmExports.get_translated_update_targetlist)(e,r,M,Hn),Module._add_row_identity_var=(e,r,M,Hn)=>(Module._add_row_identity_var=wasmExports.add_row_identity_var)(e,r,M,Hn),Module._get_rel_all_updated_cols=(e,r)=>(Module._get_rel_all_updated_cols=wasmExports.get_rel_all_updated_cols)(e,r),Module._get_baserel_parampathinfo=(e,r,M)=>(Module._get_baserel_parampathinfo=wasmExports.get_baserel_parampathinfo)(e,r,M),Module._create_foreignscan_path=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn)=>(Module._create_foreignscan_path=wasmExports.create_foreignscan_path)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn),Module._create_foreign_join_path=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn)=>(Module._create_foreign_join_path=wasmExports.create_foreign_join_path)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn),Module._create_foreign_upper_path=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn)=>(Module._create_foreign_upper_path=wasmExports.create_foreign_upper_path)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn),Module._adjust_limit_rows_costs=(e,r,M,Hn,$n)=>(Module._adjust_limit_rows_costs=wasmExports.adjust_limit_rows_costs)(e,r,M,Hn,$n),Module._add_to_flat_tlist=(e,r)=>(Module._add_to_flat_tlist=wasmExports.add_to_flat_tlist)(e,r),Module._get_fn_expr_variadic=e=>(Module._get_fn_expr_variadic=wasmExports.get_fn_expr_variadic)(e),Module._get_fn_expr_argtype=(e,r)=>(Module._get_fn_expr_argtype=wasmExports.get_fn_expr_argtype)(e,r),Module._on_shmem_exit=(e,r)=>(Module._on_shmem_exit=wasmExports.on_shmem_exit)(e,r),Module._SignalHandlerForConfigReload=e=>(Module._SignalHandlerForConfigReload=wasmExports.SignalHandlerForConfigReload)(e),Module._SignalHandlerForShutdownRequest=e=>(Module._SignalHandlerForShutdownRequest=wasmExports.SignalHandlerForShutdownRequest)(e),Module._procsignal_sigusr1_handler=e=>(Module._procsignal_sigusr1_handler=wasmExports.procsignal_sigusr1_handler)(e),Module._RegisterBackgroundWorker=e=>(Module._RegisterBackgroundWorker=wasmExports.RegisterBackgroundWorker)(e),Module._WaitForBackgroundWorkerStartup=(e,r)=>(Module._WaitForBackgroundWorkerStartup=wasmExports.WaitForBackgroundWorkerStartup)(e,r),Module._GetConfigOption=(e,r,M)=>(Module._GetConfigOption=wasmExports.GetConfigOption)(e,r,M),Module._toupper=e=>(Module._toupper=wasmExports.toupper)(e),Module._pg_reg_getinitialstate=e=>(Module._pg_reg_getinitialstate=wasmExports.pg_reg_getinitialstate)(e),Module._pg_reg_getfinalstate=e=>(Module._pg_reg_getfinalstate=wasmExports.pg_reg_getfinalstate)(e),Module._pg_reg_getnumoutarcs=(e,r)=>(Module._pg_reg_getnumoutarcs=wasmExports.pg_reg_getnumoutarcs)(e,r),Module._pg_reg_getoutarcs=(e,r,M,Hn)=>(Module._pg_reg_getoutarcs=wasmExports.pg_reg_getoutarcs)(e,r,M,Hn),Module._pg_reg_getnumcolors=e=>(Module._pg_reg_getnumcolors=wasmExports.pg_reg_getnumcolors)(e),Module._pg_reg_colorisbegin=(e,r)=>(Module._pg_reg_colorisbegin=wasmExports.pg_reg_colorisbegin)(e,r),Module._pg_reg_colorisend=(e,r)=>(Module._pg_reg_colorisend=wasmExports.pg_reg_colorisend)(e,r),Module._pg_reg_getnumcharacters=(e,r)=>(Module._pg_reg_getnumcharacters=wasmExports.pg_reg_getnumcharacters)(e,r),Module._pg_reg_getcharacters=(e,r,M,Hn)=>(Module._pg_reg_getcharacters=wasmExports.pg_reg_getcharacters)(e,r,M,Hn),Module._OutputPluginPrepareWrite=(e,r)=>(Module._OutputPluginPrepareWrite=wasmExports.OutputPluginPrepareWrite)(e,r),Module._OutputPluginWrite=(e,r)=>(Module._OutputPluginWrite=wasmExports.OutputPluginWrite)(e,r),Module._array_contains_nulls=e=>(Module._array_contains_nulls=wasmExports.array_contains_nulls)(e),Module._CacheRegisterRelcacheCallback=(e,r)=>(Module._CacheRegisterRelcacheCallback=wasmExports.CacheRegisterRelcacheCallback)(e,r),Module._hash_seq_term=e=>(Module._hash_seq_term=wasmExports.hash_seq_term)(e),Module._FreeErrorData=e=>(Module._FreeErrorData=wasmExports.FreeErrorData)(e),Module._RelidByRelfilenumber=(e,r)=>(Module._RelidByRelfilenumber=wasmExports.RelidByRelfilenumber)(e,r),Module._WaitLatchOrSocket=(e,r,M,Hn,$n)=>(Module._WaitLatchOrSocket=wasmExports.WaitLatchOrSocket)(e,r,M,Hn,$n),Module._get_row_security_policies=(e,r,M,Hn,$n,qn,Xn)=>(Module._get_row_security_policies=wasmExports.get_row_security_policies)(e,r,M,Hn,$n,qn,Xn),Module._hash_estimate_size=(e,r)=>(Module._hash_estimate_size=wasmExports.hash_estimate_size)(e,r),Module._ShmemInitHash=(e,r,M,Hn,$n)=>(Module._ShmemInitHash=wasmExports.ShmemInitHash)(e,r,M,Hn,$n),Module._LockBufHdr=e=>(Module._LockBufHdr=wasmExports.LockBufHdr)(e),Module._EvictUnpinnedBuffer=e=>(Module._EvictUnpinnedBuffer=wasmExports.EvictUnpinnedBuffer)(e),Module._have_free_buffer=()=>(Module._have_free_buffer=wasmExports.have_free_buffer)(),Module._copy_file=(e,r)=>(Module._copy_file=wasmExports.copy_file)(e,r),Module._AcquireExternalFD=()=>(Module._AcquireExternalFD=wasmExports.AcquireExternalFD)(),Module._GetNamedDSMSegment=(e,r,M,Hn)=>(Module._GetNamedDSMSegment=wasmExports.GetNamedDSMSegment)(e,r,M,Hn),Module._RequestAddinShmemSpace=e=>(Module._RequestAddinShmemSpace=wasmExports.RequestAddinShmemSpace)(e),Module._GetRunningTransactionData=()=>(Module._GetRunningTransactionData=wasmExports.GetRunningTransactionData)(),Module._BackendXidGetPid=e=>(Module._BackendXidGetPid=wasmExports.BackendXidGetPid)(e),Module._LWLockRegisterTranche=(e,r)=>(Module._LWLockRegisterTranche=wasmExports.LWLockRegisterTranche)(e,r),Module._GetNamedLWLockTranche=e=>(Module._GetNamedLWLockTranche=wasmExports.GetNamedLWLockTranche)(e),Module._LWLockNewTrancheId=()=>(Module._LWLockNewTrancheId=wasmExports.LWLockNewTrancheId)(),Module._RequestNamedLWLockTranche=(e,r)=>(Module._RequestNamedLWLockTranche=wasmExports.RequestNamedLWLockTranche)(e,r),Module._standard_ProcessUtility=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._standard_ProcessUtility=wasmExports.standard_ProcessUtility)(e,r,M,Hn,$n,qn,Xn,Yn),Module._lookup_ts_dictionary_cache=e=>(Module._lookup_ts_dictionary_cache=wasmExports.lookup_ts_dictionary_cache)(e),Module._get_tsearch_config_filename=(e,r)=>(Module._get_tsearch_config_filename=wasmExports.get_tsearch_config_filename)(e,r),Module._lowerstr=e=>(Module._lowerstr=wasmExports.lowerstr)(e),Module._readstoplist=(e,r,M)=>(Module._readstoplist=wasmExports.readstoplist)(e,r,M),Module._lowerstr_with_len=(e,r)=>(Module._lowerstr_with_len=wasmExports.lowerstr_with_len)(e,r),Module._searchstoplist=(e,r)=>(Module._searchstoplist=wasmExports.searchstoplist)(e,r),Module._tsearch_readline_begin=(e,r)=>(Module._tsearch_readline_begin=wasmExports.tsearch_readline_begin)(e,r),Module._tsearch_readline=e=>(Module._tsearch_readline=wasmExports.tsearch_readline)(e),Module._t_isspace=e=>(Module._t_isspace=wasmExports.t_isspace)(e),Module._tsearch_readline_end=e=>(Module._tsearch_readline_end=wasmExports.tsearch_readline_end)(e),Module._stringToQualifiedNameList=(e,r)=>(Module._stringToQualifiedNameList=wasmExports.stringToQualifiedNameList)(e,r),Module._t_isdigit=e=>(Module._t_isdigit=wasmExports.t_isdigit)(e),Module._t_isalnum=e=>(Module._t_isalnum=wasmExports.t_isalnum)(e),Module._get_restriction_variable=(e,r,M,Hn,$n,qn)=>(Module._get_restriction_variable=wasmExports.get_restriction_variable)(e,r,M,Hn,$n,qn),Module._MemoryContextAllocHuge=(e,r)=>(Module._MemoryContextAllocHuge=wasmExports.MemoryContextAllocHuge)(e,r),Module._WaitEventExtensionNew=e=>(Module._WaitEventExtensionNew=wasmExports.WaitEventExtensionNew)(e),Module._expand_array=(e,r,M)=>(Module._expand_array=wasmExports.expand_array)(e,r,M),Module._arraycontsel=e=>(Module._arraycontsel=wasmExports.arraycontsel)(e),Module._arraycontjoinsel=e=>(Module._arraycontjoinsel=wasmExports.arraycontjoinsel)(e),Module._initArrayResult=(e,r,M)=>(Module._initArrayResult=wasmExports.initArrayResult)(e,r,M),Module._array_create_iterator=(e,r,M)=>(Module._array_create_iterator=wasmExports.array_create_iterator)(e,r,M),Module._array_iterate=(e,r,M)=>(Module._array_iterate=wasmExports.array_iterate)(e,r,M),Module._ArrayGetIntegerTypmods=(e,r)=>(Module._ArrayGetIntegerTypmods=wasmExports.ArrayGetIntegerTypmods)(e,r),Module._boolin=e=>(Module._boolin=wasmExports.boolin)(e),Module._cash_cmp=e=>(Module._cash_cmp=wasmExports.cash_cmp)(e),Module._int64_to_numeric=e=>(Module._int64_to_numeric=wasmExports.int64_to_numeric)(e),Module._numeric_div=e=>(Module._numeric_div=wasmExports.numeric_div)(e),Module._numeric_round=e=>(Module._numeric_round=wasmExports.numeric_round)(e),Module._numeric_int8=e=>(Module._numeric_int8=wasmExports.numeric_int8)(e),Module._numeric_mul=e=>(Module._numeric_mul=wasmExports.numeric_mul)(e),Module._j2date=(e,r,M,Hn)=>(Module._j2date=wasmExports.j2date)(e,r,M,Hn),Module._EncodeDateOnly=(e,r,M)=>(Module._EncodeDateOnly=wasmExports.EncodeDateOnly)(e,r,M),Module._EncodeSpecialDate=(e,r)=>(Module._EncodeSpecialDate=wasmExports.EncodeSpecialDate)(e,r),Module._date_eq=e=>(Module._date_eq=wasmExports.date_eq)(e),Module._date_lt=e=>(Module._date_lt=wasmExports.date_lt)(e),Module._date_le=e=>(Module._date_le=wasmExports.date_le)(e),Module._date_gt=e=>(Module._date_gt=wasmExports.date_gt)(e),Module._date_ge=e=>(Module._date_ge=wasmExports.date_ge)(e),Module._date_cmp=e=>(Module._date_cmp=wasmExports.date_cmp)(e),Module._date_mi=e=>(Module._date_mi=wasmExports.date_mi)(e),Module._timestamp2tm=(e,r,M,Hn,$n,qn)=>(Module._timestamp2tm=wasmExports.timestamp2tm)(e,r,M,Hn,$n,qn),Module._time2tm=(e,r,M)=>(Module._time2tm=wasmExports.time2tm)(e,r,M),Module._EncodeTimeOnly=(e,r,M,Hn,$n,qn)=>(Module._EncodeTimeOnly=wasmExports.EncodeTimeOnly)(e,r,M,Hn,$n,qn),Module._time_eq=e=>(Module._time_eq=wasmExports.time_eq)(e),Module._time_lt=e=>(Module._time_lt=wasmExports.time_lt)(e),Module._time_le=e=>(Module._time_le=wasmExports.time_le)(e),Module._time_gt=e=>(Module._time_gt=wasmExports.time_gt)(e),Module._time_ge=e=>(Module._time_ge=wasmExports.time_ge)(e),Module._time_cmp=e=>(Module._time_cmp=wasmExports.time_cmp)(e),Module._time_mi_time=e=>(Module._time_mi_time=wasmExports.time_mi_time)(e),Module._timetz2tm=(e,r,M,Hn)=>(Module._timetz2tm=wasmExports.timetz2tm)(e,r,M,Hn),Module._timetz_cmp=e=>(Module._timetz_cmp=wasmExports.timetz_cmp)(e),Module._EncodeDateTime=(e,r,M,Hn,$n,qn,Xn)=>(Module._EncodeDateTime=wasmExports.EncodeDateTime)(e,r,M,Hn,$n,qn,Xn),Module._TransferExpandedObject=(e,r)=>(Module._TransferExpandedObject=wasmExports.TransferExpandedObject)(e,r),Module._numeric_lt=e=>(Module._numeric_lt=wasmExports.numeric_lt)(e),Module._numeric_abs=e=>(Module._numeric_abs=wasmExports.numeric_abs)(e),Module._numeric_add=e=>(Module._numeric_add=wasmExports.numeric_add)(e),Module._numeric_ge=e=>(Module._numeric_ge=wasmExports.numeric_ge)(e),Module._err_generic_string=(e,r)=>(Module._err_generic_string=wasmExports.err_generic_string)(e,r),Module._domain_check=(e,r,M,Hn,$n)=>(Module._domain_check=wasmExports.domain_check)(e,r,M,Hn,$n),Module._enum_lt=e=>(Module._enum_lt=wasmExports.enum_lt)(e),Module._enum_le=e=>(Module._enum_le=wasmExports.enum_le)(e),Module._enum_ge=e=>(Module._enum_ge=wasmExports.enum_ge)(e),Module._enum_gt=e=>(Module._enum_gt=wasmExports.enum_gt)(e),Module._enum_cmp=e=>(Module._enum_cmp=wasmExports.enum_cmp)(e),Module._make_expanded_record_from_typeid=(e,r,M)=>(Module._make_expanded_record_from_typeid=wasmExports.make_expanded_record_from_typeid)(e,r,M),Module._make_expanded_record_from_tupdesc=(e,r)=>(Module._make_expanded_record_from_tupdesc=wasmExports.make_expanded_record_from_tupdesc)(e,r),Module._make_expanded_record_from_exprecord=(e,r)=>(Module._make_expanded_record_from_exprecord=wasmExports.make_expanded_record_from_exprecord)(e,r),Module._expanded_record_set_tuple=(e,r,M,Hn)=>(Module._expanded_record_set_tuple=wasmExports.expanded_record_set_tuple)(e,r,M,Hn),Module._expanded_record_get_tuple=e=>(Module._expanded_record_get_tuple=wasmExports.expanded_record_get_tuple)(e),Module._deconstruct_expanded_record=e=>(Module._deconstruct_expanded_record=wasmExports.deconstruct_expanded_record)(e),Module._expanded_record_lookup_field=(e,r,M)=>(Module._expanded_record_lookup_field=wasmExports.expanded_record_lookup_field)(e,r,M),Module._expanded_record_set_field_internal=(e,r,M,Hn,$n,qn)=>(Module._expanded_record_set_field_internal=wasmExports.expanded_record_set_field_internal)(e,r,M,Hn,$n,qn),Module._expanded_record_set_fields=(e,r,M,Hn)=>(Module._expanded_record_set_fields=wasmExports.expanded_record_set_fields)(e,r,M,Hn),Module._float4in_internal=(e,r,M,Hn,$n)=>(Module._float4in_internal=wasmExports.float4in_internal)(e,r,M,Hn,$n),Module._strtof=(e,r)=>(Module._strtof=wasmExports.strtof)(e,r),Module._float8in=e=>(Module._float8in=wasmExports.float8in)(e),Module._float8in_internal=(e,r,M,Hn,$n)=>(Module._float8in_internal=wasmExports.float8in_internal)(e,r,M,Hn,$n),Module._float8out=e=>(Module._float8out=wasmExports.float8out)(e),Module._float8out_internal=e=>(Module._float8out_internal=wasmExports.float8out_internal)(e),Module._float8pl=e=>(Module._float8pl=wasmExports.float8pl)(e),Module._btfloat4cmp=e=>(Module._btfloat4cmp=wasmExports.btfloat4cmp)(e),Module._btfloat8cmp=e=>(Module._btfloat8cmp=wasmExports.btfloat8cmp)(e),Module._dtoi4=e=>(Module._dtoi4=wasmExports.dtoi4)(e),Module._dtoi2=e=>(Module._dtoi2=wasmExports.dtoi2)(e),Module._dexp=e=>(Module._dexp=wasmExports.dexp)(e),Module._dacos=e=>(Module._dacos=wasmExports.dacos)(e),Module._acos=e=>(Module._acos=wasmExports.acos)(e),Module._dasin=e=>(Module._dasin=wasmExports.dasin)(e),Module._asin=e=>(Module._asin=wasmExports.asin)(e),Module._datan=e=>(Module._datan=wasmExports.datan)(e),Module._datan2=e=>(Module._datan2=wasmExports.datan2)(e),Module._dcos=e=>(Module._dcos=wasmExports.dcos)(e),Module._cos=e=>(Module._cos=wasmExports.cos)(e),Module._dcot=e=>(Module._dcot=wasmExports.dcot)(e),Module._dsin=e=>(Module._dsin=wasmExports.dsin)(e),Module._dtan=e=>(Module._dtan=wasmExports.dtan)(e),Module._fmod=(e,r)=>(Module._fmod=wasmExports.fmod)(e,r),Module._degrees=e=>(Module._degrees=wasmExports.degrees)(e),Module._dpi=e=>(Module._dpi=wasmExports.dpi)(e),Module._radians=e=>(Module._radians=wasmExports.radians)(e),Module._float8_accum=e=>(Module._float8_accum=wasmExports.float8_accum)(e),Module._float8_stddev_pop=e=>(Module._float8_stddev_pop=wasmExports.float8_stddev_pop)(e),Module._float8_stddev_samp=e=>(Module._float8_stddev_samp=wasmExports.float8_stddev_samp)(e),Module._str_tolower=(e,r,M)=>(Module._str_tolower=wasmExports.str_tolower)(e,r,M),Module._numeric_power=e=>(Module._numeric_power=wasmExports.numeric_power)(e),Module._numeric_int4=e=>(Module._numeric_int4=wasmExports.numeric_int4)(e),Module._int84=e=>(Module._int84=wasmExports.int84)(e),Module._dtoi8=e=>(Module._dtoi8=wasmExports.dtoi8)(e),Module._int8out=e=>(Module._int8out=wasmExports.int8out)(e),Module._int4in=e=>(Module._int4in=wasmExports.int4in)(e),Module._int4_bool=e=>(Module._int4_bool=wasmExports.int4_bool)(e),Module._int8pl=e=>(Module._int8pl=wasmExports.int8pl)(e),Module._int82=e=>(Module._int82=wasmExports.int82)(e),Module._json_in=e=>(Module._json_in=wasmExports.json_in)(e),Module._EncodeSpecialTimestamp=(e,r)=>(Module._EncodeSpecialTimestamp=wasmExports.EncodeSpecialTimestamp)(e,r),Module._extract_variadic_args=(e,r,M,Hn,$n,qn)=>(Module._extract_variadic_args=wasmExports.extract_variadic_args)(e,r,M,Hn,$n,qn),Module._pushJsonbValue=(e,r,M)=>(Module._pushJsonbValue=wasmExports.pushJsonbValue)(e,r,M),Module._numeric_int2=e=>(Module._numeric_int2=wasmExports.numeric_int2)(e),Module._numeric_float4=e=>(Module._numeric_float4=wasmExports.numeric_float4)(e),Module._numeric_normalize=e=>(Module._numeric_normalize=wasmExports.numeric_normalize)(e),Module._numeric_cmp=e=>(Module._numeric_cmp=wasmExports.numeric_cmp)(e),Module._numeric_eq=e=>(Module._numeric_eq=wasmExports.numeric_eq)(e),Module._hash_numeric=e=>(Module._hash_numeric=wasmExports.hash_numeric)(e),Module._hash_numeric_extended=e=>(Module._hash_numeric_extended=wasmExports.hash_numeric_extended)(e),Module._int2_numeric=e=>(Module._int2_numeric=wasmExports.int2_numeric)(e),Module._int4_numeric=e=>(Module._int4_numeric=wasmExports.int4_numeric)(e),Module._int8_numeric=e=>(Module._int8_numeric=wasmExports.int8_numeric)(e),Module._float4_numeric=e=>(Module._float4_numeric=wasmExports.float4_numeric)(e),Module._float8_numeric=e=>(Module._float8_numeric=wasmExports.float8_numeric)(e),Module._numeric_uminus=e=>(Module._numeric_uminus=wasmExports.numeric_uminus)(e),Module._numeric_is_nan=e=>(Module._numeric_is_nan=wasmExports.numeric_is_nan)(e),Module._numeric_ceil=e=>(Module._numeric_ceil=wasmExports.numeric_ceil)(e),Module._numeric_floor=e=>(Module._numeric_floor=wasmExports.numeric_floor)(e),Module._timestamp_cmp=e=>(Module._timestamp_cmp=wasmExports.timestamp_cmp)(e),Module._macaddr_cmp=e=>(Module._macaddr_cmp=wasmExports.macaddr_cmp)(e),Module._macaddr_lt=e=>(Module._macaddr_lt=wasmExports.macaddr_lt)(e),Module._macaddr_le=e=>(Module._macaddr_le=wasmExports.macaddr_le)(e),Module._macaddr_eq=e=>(Module._macaddr_eq=wasmExports.macaddr_eq)(e),Module._macaddr_ge=e=>(Module._macaddr_ge=wasmExports.macaddr_ge)(e),Module._macaddr_gt=e=>(Module._macaddr_gt=wasmExports.macaddr_gt)(e),Module._macaddr8_cmp=e=>(Module._macaddr8_cmp=wasmExports.macaddr8_cmp)(e),Module._macaddr8_lt=e=>(Module._macaddr8_lt=wasmExports.macaddr8_lt)(e),Module._macaddr8_le=e=>(Module._macaddr8_le=wasmExports.macaddr8_le)(e),Module._macaddr8_eq=e=>(Module._macaddr8_eq=wasmExports.macaddr8_eq)(e),Module._macaddr8_ge=e=>(Module._macaddr8_ge=wasmExports.macaddr8_ge)(e),Module._macaddr8_gt=e=>(Module._macaddr8_gt=wasmExports.macaddr8_gt)(e),Module._current_query=e=>(Module._current_query=wasmExports.current_query)(e),Module._get_fn_expr_arg_stable=(e,r)=>(Module._get_fn_expr_arg_stable=wasmExports.get_fn_expr_arg_stable)(e,r),Module._unpack_sql_state=e=>(Module._unpack_sql_state=wasmExports.unpack_sql_state)(e),Module._get_fn_expr_rettype=e=>(Module._get_fn_expr_rettype=wasmExports.get_fn_expr_rettype)(e),Module._btnamecmp=e=>(Module._btnamecmp=wasmExports.btnamecmp)(e),Module._inet_in=e=>(Module._inet_in=wasmExports.inet_in)(e),Module._network_cmp=e=>(Module._network_cmp=wasmExports.network_cmp)(e),Module._convert_network_to_scalar=(e,r,M)=>(Module._convert_network_to_scalar=wasmExports.convert_network_to_scalar)(e,r,M),Module._numeric_sign=e=>(Module._numeric_sign=wasmExports.numeric_sign)(e),Module._numeric_gt=e=>(Module._numeric_gt=wasmExports.numeric_gt)(e),Module._numeric_le=e=>(Module._numeric_le=wasmExports.numeric_le)(e),Module._numeric_mod=e=>(Module._numeric_mod=wasmExports.numeric_mod)(e),Module._numeric_sqrt=e=>(Module._numeric_sqrt=wasmExports.numeric_sqrt)(e),Module._numeric_exp=e=>(Module._numeric_exp=wasmExports.numeric_exp)(e),Module._numeric_ln=e=>(Module._numeric_ln=wasmExports.numeric_ln)(e),Module._numeric_log=e=>(Module._numeric_log=wasmExports.numeric_log)(e),Module._numeric_float8_no_overflow=e=>(Module._numeric_float8_no_overflow=wasmExports.numeric_float8_no_overflow)(e),Module._pg_strtoint64=e=>(Module._pg_strtoint64=wasmExports.pg_strtoint64)(e),Module._oidout=e=>(Module._oidout=wasmExports.oidout)(e),Module._btrim1=e=>(Module._btrim1=wasmExports.btrim1)(e),Module._ltrim1=e=>(Module._ltrim1=wasmExports.ltrim1)(e),Module._rtrim1=e=>(Module._rtrim1=wasmExports.rtrim1)(e),Module._tuplesort_skiptuples=(e,r,M)=>(Module._tuplesort_skiptuples=wasmExports.tuplesort_skiptuples)(e,r,M),Module._interval_mi=e=>(Module._interval_mi=wasmExports.interval_mi)(e),Module._drandom=e=>(Module._drandom=wasmExports.drandom)(e),Module._quote_ident=e=>(Module._quote_ident=wasmExports.quote_ident)(e),Module._textregexeq=e=>(Module._textregexeq=wasmExports.textregexeq)(e),Module._text_substr=e=>(Module._text_substr=wasmExports.text_substr)(e),Module._pg_wchar2mb_with_len=(e,r,M)=>(Module._pg_wchar2mb_with_len=wasmExports.pg_wchar2mb_with_len)(e,r,M),Module._regexp_split_to_array=e=>(Module._regexp_split_to_array=wasmExports.regexp_split_to_array)(e),Module._regtypeout=e=>(Module._regtypeout=wasmExports.regtypeout)(e),Module._pg_get_indexdef_columns_extended=(e,r)=>(Module._pg_get_indexdef_columns_extended=wasmExports.pg_get_indexdef_columns_extended)(e,r),Module._pg_get_querydef=(e,r)=>(Module._pg_get_querydef=wasmExports.pg_get_querydef)(e,r),Module._strcspn=(e,r)=>(Module._strcspn=wasmExports.strcspn)(e,r),Module._generic_restriction_selectivity=(e,r,M,Hn,$n,qn)=>(Module._generic_restriction_selectivity=wasmExports.generic_restriction_selectivity)(e,r,M,Hn,$n,qn),Module._genericcostestimate=(e,r,M,Hn)=>(Module._genericcostestimate=wasmExports.genericcostestimate)(e,r,M,Hn),Module._tidin=e=>(Module._tidin=wasmExports.tidin)(e),Module._tidout=e=>(Module._tidout=wasmExports.tidout)(e),Module._timestamp_in=e=>(Module._timestamp_in=wasmExports.timestamp_in)(e),Module._timestamp_eq=e=>(Module._timestamp_eq=wasmExports.timestamp_eq)(e),Module._timestamp_lt=e=>(Module._timestamp_lt=wasmExports.timestamp_lt)(e),Module._timestamp_gt=e=>(Module._timestamp_gt=wasmExports.timestamp_gt)(e),Module._timestamp_le=e=>(Module._timestamp_le=wasmExports.timestamp_le)(e),Module._timestamp_ge=e=>(Module._timestamp_ge=wasmExports.timestamp_ge)(e),Module._interval_eq=e=>(Module._interval_eq=wasmExports.interval_eq)(e),Module._interval_lt=e=>(Module._interval_lt=wasmExports.interval_lt)(e),Module._interval_gt=e=>(Module._interval_gt=wasmExports.interval_gt)(e),Module._interval_le=e=>(Module._interval_le=wasmExports.interval_le)(e),Module._interval_ge=e=>(Module._interval_ge=wasmExports.interval_ge)(e),Module._interval_cmp=e=>(Module._interval_cmp=wasmExports.interval_cmp)(e),Module._timestamp_mi=e=>(Module._timestamp_mi=wasmExports.timestamp_mi)(e),Module._interval_um=e=>(Module._interval_um=wasmExports.interval_um)(e),Module._has_fn_opclass_options=e=>(Module._has_fn_opclass_options=wasmExports.has_fn_opclass_options)(e),Module._uuid_in=e=>(Module._uuid_in=wasmExports.uuid_in)(e),Module._uuid_out=e=>(Module._uuid_out=wasmExports.uuid_out)(e),Module._uuid_cmp=e=>(Module._uuid_cmp=wasmExports.uuid_cmp)(e),Module._gen_random_uuid=e=>(Module._gen_random_uuid=wasmExports.gen_random_uuid)(e),Module._varbit_in=e=>(Module._varbit_in=wasmExports.varbit_in)(e),Module._biteq=e=>(Module._biteq=wasmExports.biteq)(e),Module._bitlt=e=>(Module._bitlt=wasmExports.bitlt)(e),Module._bitle=e=>(Module._bitle=wasmExports.bitle)(e),Module._bitgt=e=>(Module._bitgt=wasmExports.bitgt)(e),Module._bitge=e=>(Module._bitge=wasmExports.bitge)(e),Module._bitcmp=e=>(Module._bitcmp=wasmExports.bitcmp)(e),Module._bpchareq=e=>(Module._bpchareq=wasmExports.bpchareq)(e),Module._bpcharlt=e=>(Module._bpcharlt=wasmExports.bpcharlt)(e),Module._bpcharle=e=>(Module._bpcharle=wasmExports.bpcharle)(e),Module._bpchargt=e=>(Module._bpchargt=wasmExports.bpchargt)(e),Module._bpcharge=e=>(Module._bpcharge=wasmExports.bpcharge)(e),Module._bpcharcmp=e=>(Module._bpcharcmp=wasmExports.bpcharcmp)(e),Module._text_substr_no_len=e=>(Module._text_substr_no_len=wasmExports.text_substr_no_len)(e),Module._texteq=e=>(Module._texteq=wasmExports.texteq)(e),Module._text_lt=e=>(Module._text_lt=wasmExports.text_lt)(e),Module._text_le=e=>(Module._text_le=wasmExports.text_le)(e),Module._text_gt=e=>(Module._text_gt=wasmExports.text_gt)(e),Module._text_ge=e=>(Module._text_ge=wasmExports.text_ge)(e),Module._bttextcmp=e=>(Module._bttextcmp=wasmExports.bttextcmp)(e),Module._byteaeq=e=>(Module._byteaeq=wasmExports.byteaeq)(e),Module._bytealt=e=>(Module._bytealt=wasmExports.bytealt)(e),Module._byteale=e=>(Module._byteale=wasmExports.byteale)(e),Module._byteagt=e=>(Module._byteagt=wasmExports.byteagt)(e),Module._byteage=e=>(Module._byteage=wasmExports.byteage)(e),Module._byteacmp=e=>(Module._byteacmp=wasmExports.byteacmp)(e),Module._to_hex32=e=>(Module._to_hex32=wasmExports.to_hex32)(e),Module._text_left=e=>(Module._text_left=wasmExports.text_left)(e),Module._text_right=e=>(Module._text_right=wasmExports.text_right)(e),Module._text_reverse=e=>(Module._text_reverse=wasmExports.text_reverse)(e),Module._varstr_levenshtein=(e,r,M,Hn,$n,qn,Xn,Yn)=>(Module._varstr_levenshtein=wasmExports.varstr_levenshtein)(e,r,M,Hn,$n,qn,Xn,Yn),Module._pg_xml_init=e=>(Module._pg_xml_init=wasmExports.pg_xml_init)(e),Module._xmlInitParser=()=>(Module._xmlInitParser=wasmExports.xmlInitParser)(),Module._xml_ereport=(e,r,M,Hn)=>(Module._xml_ereport=wasmExports.xml_ereport)(e,r,M,Hn),Module._pg_xml_done=(e,r)=>(Module._pg_xml_done=wasmExports.pg_xml_done)(e,r),Module._xmlXPathNewContext=e=>(Module._xmlXPathNewContext=wasmExports.xmlXPathNewContext)(e),Module._xmlXPathFreeContext=e=>(Module._xmlXPathFreeContext=wasmExports.xmlXPathFreeContext)(e),Module._xmlFreeDoc=e=>(Module._xmlFreeDoc=wasmExports.xmlFreeDoc)(e),Module._xmlXPathCtxtCompile=(e,r)=>(Module._xmlXPathCtxtCompile=wasmExports.xmlXPathCtxtCompile)(e,r),Module._xmlXPathCompiledEval=(e,r)=>(Module._xmlXPathCompiledEval=wasmExports.xmlXPathCompiledEval)(e,r),Module._xmlXPathFreeObject=e=>(Module._xmlXPathFreeObject=wasmExports.xmlXPathFreeObject)(e),Module._xmlXPathFreeCompExpr=e=>(Module._xmlXPathFreeCompExpr=wasmExports.xmlXPathFreeCompExpr)(e),Module._pg_do_encoding_conversion=(e,r,M,Hn)=>(Module._pg_do_encoding_conversion=wasmExports.pg_do_encoding_conversion)(e,r,M,Hn),Module._xmlStrdup=e=>(Module._xmlStrdup=wasmExports.xmlStrdup)(e),Module._xmlEncodeSpecialChars=(e,r)=>(Module._xmlEncodeSpecialChars=wasmExports.xmlEncodeSpecialChars)(e,r),Module._xmlStrlen=e=>(Module._xmlStrlen=wasmExports.xmlStrlen)(e),Module._xmlBufferCreate=()=>(Module._xmlBufferCreate=wasmExports.xmlBufferCreate)(),Module._xmlBufferFree=e=>(Module._xmlBufferFree=wasmExports.xmlBufferFree)(e),Module._xmlXPathCastNodeToString=e=>(Module._xmlXPathCastNodeToString=wasmExports.xmlXPathCastNodeToString)(e),Module._xmlNodeDump=(e,r,M,Hn,$n)=>(Module._xmlNodeDump=wasmExports.xmlNodeDump)(e,r,M,Hn,$n),Module._CreateCacheMemoryContext=()=>(Module._CreateCacheMemoryContext=wasmExports.CreateCacheMemoryContext)(),Module._get_typsubscript=(e,r)=>(Module._get_typsubscript=wasmExports.get_typsubscript)(e,r),Module._CachedPlanAllowsSimpleValidityCheck=(e,r,M)=>(Module._CachedPlanAllowsSimpleValidityCheck=wasmExports.CachedPlanAllowsSimpleValidityCheck)(e,r,M),Module._CachedPlanIsSimplyValid=(e,r,M)=>(Module._CachedPlanIsSimplyValid=wasmExports.CachedPlanIsSimplyValid)(e,r,M),Module._GetCachedExpression=e=>(Module._GetCachedExpression=wasmExports.GetCachedExpression)(e),Module._FreeCachedExpression=e=>(Module._FreeCachedExpression=wasmExports.FreeCachedExpression)(e),Module._ReleaseAllPlanCacheRefsInOwner=e=>(Module._ReleaseAllPlanCacheRefsInOwner=wasmExports.ReleaseAllPlanCacheRefsInOwner)(e),Module._in_error_recursion_trouble=()=>(Module._in_error_recursion_trouble=wasmExports.in_error_recursion_trouble)(),Module._GetErrorContextStack=()=>(Module._GetErrorContextStack=wasmExports.GetErrorContextStack)(),Module._find_rendezvous_variable=e=>(Module._find_rendezvous_variable=wasmExports.find_rendezvous_variable)(e),Module._CallerFInfoFunctionCall2=(e,r,M,Hn,$n)=>(Module._CallerFInfoFunctionCall2=wasmExports.CallerFInfoFunctionCall2)(e,r,M,Hn,$n),Module._FunctionCall0Coll=(e,r)=>(Module._FunctionCall0Coll=wasmExports.FunctionCall0Coll)(e,r),Module._resolve_polymorphic_argtypes=(e,r,M,Hn)=>(Module._resolve_polymorphic_argtypes=wasmExports.resolve_polymorphic_argtypes)(e,r,M,Hn),Module._hash_freeze=e=>(Module._hash_freeze=wasmExports.hash_freeze)(e),Module._pg_bindtextdomain=e=>(Module._pg_bindtextdomain=wasmExports.pg_bindtextdomain)(e),Module._DefineCustomBoolVariable=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn)=>(Module._DefineCustomBoolVariable=wasmExports.DefineCustomBoolVariable)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn),Module._DefineCustomIntVariable=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr)=>(Module._DefineCustomIntVariable=wasmExports.DefineCustomIntVariable)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr),Module._DefineCustomRealVariable=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr)=>(Module._DefineCustomRealVariable=wasmExports.DefineCustomRealVariable)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr),Module._DefineCustomStringVariable=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn)=>(Module._DefineCustomStringVariable=wasmExports.DefineCustomStringVariable)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn),Module._DefineCustomEnumVariable=(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn)=>(Module._DefineCustomEnumVariable=wasmExports.DefineCustomEnumVariable)(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn),Module._MarkGUCPrefixReserved=e=>(Module._MarkGUCPrefixReserved=wasmExports.MarkGUCPrefixReserved)(e),Module._sampler_random_init_state=(e,r)=>(Module._sampler_random_init_state=wasmExports.sampler_random_init_state)(e,r),Module._pchomp=e=>(Module._pchomp=wasmExports.pchomp)(e),Module._PinPortal=e=>(Module._PinPortal=wasmExports.PinPortal)(e),Module._UnpinPortal=e=>(Module._UnpinPortal=wasmExports.UnpinPortal)(e),Module._xmlBufferWriteCHAR=(e,r)=>(Module._xmlBufferWriteCHAR=wasmExports.xmlBufferWriteCHAR)(e,r),Module._xmlBufferWriteChar=(e,r)=>(Module._xmlBufferWriteChar=wasmExports.xmlBufferWriteChar)(e,r),Module._xmlReadMemory=(e,r,M,Hn,$n)=>(Module._xmlReadMemory=wasmExports.xmlReadMemory)(e,r,M,Hn,$n),Module._pthread_mutex_lock=e=>(Module._pthread_mutex_lock=wasmExports.pthread_mutex_lock)(e),Module._pthread_mutex_unlock=e=>(Module._pthread_mutex_unlock=wasmExports.pthread_mutex_unlock)(e),Module._xmlDocGetRootElement=e=>(Module._xmlDocGetRootElement=wasmExports.xmlDocGetRootElement)(e),Module._xmlXPathIsNaN=e=>(Module._xmlXPathIsNaN=wasmExports.xmlXPathIsNaN)(e),Module._xmlXPathCastToBoolean=e=>(Module._xmlXPathCastToBoolean=wasmExports.xmlXPathCastToBoolean)(e),Module._xmlXPathCastToNumber=e=>(Module._xmlXPathCastToNumber=wasmExports.xmlXPathCastToNumber)(e);var ___dl_seterr=(e,r)=>(___dl_seterr=wasmExports.__dl_seterr)(e,r);Module._getgid=()=>(Module._getgid=wasmExports.getgid)(),Module._getuid=()=>(Module._getuid=wasmExports.getuid)(),Module._gmtime=e=>(Module._gmtime=wasmExports.gmtime)(e);var _htonl=e=>(_htonl=wasmExports.htonl)(e),_htons=e=>(_htons=wasmExports.htons)(e);Module._ioctl=(e,r,M)=>(Module._ioctl=wasmExports.ioctl)(e,r,M);var _emscripten_builtin_memalign=(e,r)=>(_emscripten_builtin_memalign=wasmExports.emscripten_builtin_memalign)(e,r),_ntohs=e=>(_ntohs=wasmExports.ntohs)(e);Module._perror=e=>(Module._perror=wasmExports.perror)(e),Module._qsort=(e,r,M,Hn)=>(Module._qsort=wasmExports.qsort)(e,r,M,Hn),Module._srand=e=>(Module._srand=wasmExports.srand)(e),Module._rand=()=>(Module._rand=wasmExports.rand)();var __emscripten_timeout=(e,r)=>(__emscripten_timeout=wasmExports._emscripten_timeout)(e,r);Module._strcasecmp=(e,r)=>(Module._strcasecmp=wasmExports.strcasecmp)(e,r),Module._strerror_r=(e,r,M)=>(Module._strerror_r=wasmExports.strerror_r)(e,r,M),Module._strncat=(e,r,M)=>(Module._strncat=wasmExports.strncat)(e,r,M);var _setThrew=(e,r)=>(_setThrew=wasmExports.setThrew)(e,r),__emscripten_tempret_set=e=>(__emscripten_tempret_set=wasmExports._emscripten_tempret_set)(e),__emscripten_tempret_get=()=>(__emscripten_tempret_get=wasmExports._emscripten_tempret_get)(),__emscripten_stack_restore=e=>(__emscripten_stack_restore=wasmExports._emscripten_stack_restore)(e),__emscripten_stack_alloc=e=>(__emscripten_stack_alloc=wasmExports._emscripten_stack_alloc)(e),_emscripten_stack_get_current=()=>(_emscripten_stack_get_current=wasmExports.emscripten_stack_get_current)();Module._stderr=2536864,Module._InterruptPending=2677888,Module._MyLatch=2678076,Module._CritSectionCount=2677940,Module._MyProc=2647692,Module._pg_global_prng_state=2624272,Module._error_context_stack=2676184,Module._GUC_check_errdetail_string=2681836,Module._IsUnderPostmaster=2677969,Module._CurrentMemoryContext=2683264,Module._stdout=2537168,Module._debug_query_string=2538716,Module._MyProcPort=2678064,Module.___THREW__=2698932,Module.___threwValue=2698936,Module._MyDatabaseId=2677948,Module._TopMemoryContext=2683268,Module._PG_exception_stack=2676188,Module._MyProcPid=2678040,Module._stdin=2537016,Module._ScanKeywords=2374056,Module._pg_number_of_ones=925120,Module._LocalBufferBlockPointers=2644268,Module._BufferBlocks=2639004,Module._wal_level=2387936,Module._SnapshotAnyData=2474112,Module._maintenance_work_mem=2421592,Module._ParallelWorkerNumber=2379496,Module._MainLWLockArray=2645876,Module._CurrentResourceOwner=2683312,Module._work_mem=2421576,Module._NBuffers=2421600,Module._bsysscan=2625508,Module._CheckXidAlive=2625504,Module._RecentXmin=2474204,Module._TTSOpsHeapTuple=2391676,Module._XactIsoLevel=2387800,Module._pgWalUsage=2628976,Module._pgBufferUsage=2628848,Module._TTSOpsVirtual=2391624,Module._TransamVariables=2625496,Module._TopTransactionContext=2683288,Module._RmgrTable=2379520,Module._process_shared_preload_libraries_in_progress=2681232,Module._wal_segment_size=2387956,Module._TopTransactionResourceOwner=2683320,Module._arch_module_check_errdetail_string=2638388,Module._object_access_hook=2627616,Module._InvalidObjectAddress=1520620,Module._check_function_bodies=2421766,Module._post_parse_analyze_hook=2627656,Module._ScanKeywordTokens=1551648,Module._None_Receiver=2396108,Module._SPI_processed=2629e3,Module._SPI_tuptable=2629008,Module._CacheMemoryContext=2683280,Module._TTSOpsMinimalTuple=2391728,Module._check_password_hook=2627924,Module._ConfigReloadPending=2638376,Module._max_parallel_maintenance_workers=2421596,Module._DateStyle=2421564,Module._ExecutorStart_hook=2628824,Module._ExecutorRun_hook=2628828,Module._ExecutorFinish_hook=2628832,Module._ExecutorEnd_hook=2628836,Module._SPI_result=2629012,Module._ClientAuthentication_hook=2629184,Module._set_rel_pathlist_hook=2638032,Module._cpu_tuple_cost=2392184,Module._cpu_operator_cost=2392200,Module._seq_page_cost=2392168,Module._planner_hook=2638072,Module._ShutdownRequestPending=2638380,Module._MyStartTime=2678048,Module._cluster_name=2421816,Module._application_name=2682060,Module._row_security_policy_hook_restrictive=2638996,Module._row_security_policy_hook_permissive=2638992,Module._BufferDescriptors=2639e3,Module._shmem_startup_hook=2644948,Module._ProcessUtility_hook=2647780,Module._IntervalStyle=2677972,Module._extra_float_digits=2411992,Module._pg_crc32_table=2112304,Module._xmlFree=2523416,Module._shmem_request_hook=2681236;function invoke_iii(e,r,M){var Hn=stackSave();try{return getWasmTableEntry(e)(r,M)}catch($n){if(stackRestore(Hn),$n!==$n+0)throw $n;_setThrew(1,0)}}function invoke_viiii(e,r,M,Hn,$n){var qn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n)}catch(Xn){if(stackRestore(qn),Xn!==Xn+0)throw Xn;_setThrew(1,0)}}function invoke_vi(e,r){var M=stackSave();try{getWasmTableEntry(e)(r)}catch(Hn){if(stackRestore(M),Hn!==Hn+0)throw Hn;_setThrew(1,0)}}function invoke_v(e){var r=stackSave();try{getWasmTableEntry(e)()}catch(M){if(stackRestore(r),M!==M+0)throw M;_setThrew(1,0)}}function invoke_j(e){var r=stackSave();try{return getWasmTableEntry(e)()}catch(M){if(stackRestore(r),M!==M+0)throw M;return _setThrew(1,0),0n}}function invoke_viiiiii(e,r,M,Hn,$n,qn,Xn){var Yn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn)}catch(Kn){if(stackRestore(Yn),Kn!==Kn+0)throw Kn;_setThrew(1,0)}}function invoke_vii(e,r,M){var Hn=stackSave();try{getWasmTableEntry(e)(r,M)}catch($n){if(stackRestore(Hn),$n!==$n+0)throw $n;_setThrew(1,0)}}function invoke_iiiiii(e,r,M,Hn,$n,qn){var Xn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn)}catch(Yn){if(stackRestore(Xn),Yn!==Yn+0)throw Yn;_setThrew(1,0)}}function invoke_i(e){var r=stackSave();try{return getWasmTableEntry(e)()}catch(M){if(stackRestore(r),M!==M+0)throw M;_setThrew(1,0)}}function invoke_ii(e,r){var M=stackSave();try{return getWasmTableEntry(e)(r)}catch(Hn){if(stackRestore(M),Hn!==Hn+0)throw Hn;_setThrew(1,0)}}function invoke_viii(e,r,M,Hn){var $n=stackSave();try{getWasmTableEntry(e)(r,M,Hn)}catch(qn){if(stackRestore($n),qn!==qn+0)throw qn;_setThrew(1,0)}}function invoke_vji(e,r,M){var Hn=stackSave();try{getWasmTableEntry(e)(r,M)}catch($n){if(stackRestore(Hn),$n!==$n+0)throw $n;_setThrew(1,0)}}function invoke_iiii(e,r,M,Hn){var $n=stackSave();try{return getWasmTableEntry(e)(r,M,Hn)}catch(qn){if(stackRestore($n),qn!==qn+0)throw qn;_setThrew(1,0)}}function invoke_iiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn){var Kn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn)}catch(Jn){if(stackRestore(Kn),Jn!==Jn+0)throw Jn;_setThrew(1,0)}}function invoke_iiiii(e,r,M,Hn,$n){var qn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n)}catch(Xn){if(stackRestore(qn),Xn!==Xn+0)throw Xn;_setThrew(1,0)}}function invoke_viiiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn){var Zn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn,Kn,Jn)}catch(tr){if(stackRestore(Zn),tr!==tr+0)throw tr;_setThrew(1,0)}}function invoke_viiiii(e,r,M,Hn,$n,qn){var Xn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn)}catch(Yn){if(stackRestore(Xn),Yn!==Yn+0)throw Yn;_setThrew(1,0)}}function invoke_jii(e,r,M){var Hn=stackSave();try{return getWasmTableEntry(e)(r,M)}catch($n){if(stackRestore(Hn),$n!==$n+0)throw $n;return _setThrew(1,0),0n}}function invoke_ji(e,r){var M=stackSave();try{return getWasmTableEntry(e)(r)}catch(Hn){if(stackRestore(M),Hn!==Hn+0)throw Hn;return _setThrew(1,0),0n}}function invoke_jiiiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn){var Zn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn,Kn,Jn)}catch(tr){if(stackRestore(Zn),tr!==tr+0)throw tr;return _setThrew(1,0),0n}}function invoke_jiiiiii(e,r,M,Hn,$n,qn,Xn){var Yn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn)}catch(Kn){if(stackRestore(Yn),Kn!==Kn+0)throw Kn;return _setThrew(1,0),0n}}function invoke_iiiiiiiiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr,lr,dr){var _r=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr,lr,dr)}catch(br){if(stackRestore(_r),br!==br+0)throw br;_setThrew(1,0)}}function invoke_iiiijii(e,r,M,Hn,$n,qn,Xn){var Yn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn)}catch(Kn){if(stackRestore(Yn),Kn!==Kn+0)throw Kn;_setThrew(1,0)}}function invoke_vijiji(e,r,M,Hn,$n,qn){var Xn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn)}catch(Yn){if(stackRestore(Xn),Yn!==Yn+0)throw Yn;_setThrew(1,0)}}function invoke_viji(e,r,M,Hn){var $n=stackSave();try{getWasmTableEntry(e)(r,M,Hn)}catch(qn){if(stackRestore($n),qn!==qn+0)throw qn;_setThrew(1,0)}}function invoke_iiji(e,r,M,Hn){var $n=stackSave();try{return getWasmTableEntry(e)(r,M,Hn)}catch(qn){if(stackRestore($n),qn!==qn+0)throw qn;_setThrew(1,0)}}function invoke_iiiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn,Kn){var Jn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn,Kn)}catch(Zn){if(stackRestore(Jn),Zn!==Zn+0)throw Zn;_setThrew(1,0)}}function invoke_iiiiiiiiiiiiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr,lr,dr,_r,br,Sr,hr){var rr=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr,lr,dr,_r,br,Sr,hr)}catch(ir){if(stackRestore(rr),ir!==ir+0)throw ir;_setThrew(1,0)}}function invoke_iiiij(e,r,M,Hn,$n){var qn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n)}catch(Xn){if(stackRestore(qn),Xn!==Xn+0)throw Xn;_setThrew(1,0)}}function invoke_iiiiiii(e,r,M,Hn,$n,qn,Xn){var Yn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn)}catch(Kn){if(stackRestore(Yn),Kn!==Kn+0)throw Kn;_setThrew(1,0)}}function invoke_vj(e,r){var M=stackSave();try{getWasmTableEntry(e)(r)}catch(Hn){if(stackRestore(M),Hn!==Hn+0)throw Hn;_setThrew(1,0)}}function invoke_iiiiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn){var Zn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn,Kn,Jn)}catch(tr){if(stackRestore(Zn),tr!==tr+0)throw tr;_setThrew(1,0)}}function invoke_viiji(e,r,M,Hn,$n){var qn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n)}catch(Xn){if(stackRestore(qn),Xn!==Xn+0)throw Xn;_setThrew(1,0)}}function invoke_viiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn,Kn){var Jn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn,Kn)}catch(Zn){if(stackRestore(Jn),Zn!==Zn+0)throw Zn;_setThrew(1,0)}}function invoke_vij(e,r,M){var Hn=stackSave();try{getWasmTableEntry(e)(r,M)}catch($n){if(stackRestore(Hn),$n!==$n+0)throw $n;_setThrew(1,0)}}function invoke_ij(e,r){var M=stackSave();try{return getWasmTableEntry(e)(r)}catch(Hn){if(stackRestore(M),Hn!==Hn+0)throw Hn;_setThrew(1,0)}}function invoke_viiiiiii(e,r,M,Hn,$n,qn,Xn,Yn){var Kn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn)}catch(Jn){if(stackRestore(Kn),Jn!==Jn+0)throw Jn;_setThrew(1,0)}}function invoke_viiiji(e,r,M,Hn,$n,qn){var Xn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn)}catch(Yn){if(stackRestore(Xn),Yn!==Yn+0)throw Yn;_setThrew(1,0)}}function invoke_iiij(e,r,M,Hn){var $n=stackSave();try{return getWasmTableEntry(e)(r,M,Hn)}catch(qn){if(stackRestore($n),qn!==qn+0)throw qn;_setThrew(1,0)}}function invoke_vid(e,r,M){var Hn=stackSave();try{getWasmTableEntry(e)(r,M)}catch($n){if(stackRestore(Hn),$n!==$n+0)throw $n;_setThrew(1,0)}}function invoke_ijiiiiii(e,r,M,Hn,$n,qn,Xn,Yn){var Kn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn)}catch(Jn){if(stackRestore(Kn),Jn!==Jn+0)throw Jn;_setThrew(1,0)}}function invoke_viijii(e,r,M,Hn,$n,qn){var Xn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn)}catch(Yn){if(stackRestore(Xn),Yn!==Yn+0)throw Yn;_setThrew(1,0)}}function invoke_iiiiiji(e,r,M,Hn,$n,qn,Xn){var Yn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn)}catch(Kn){if(stackRestore(Yn),Kn!==Kn+0)throw Kn;_setThrew(1,0)}}function invoke_viijiiii(e,r,M,Hn,$n,qn,Xn,Yn){var Kn=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn)}catch(Jn){if(stackRestore(Kn),Jn!==Jn+0)throw Jn;_setThrew(1,0)}}function invoke_viij(e,r,M,Hn){var $n=stackSave();try{getWasmTableEntry(e)(r,M,Hn)}catch(qn){if(stackRestore($n),qn!==qn+0)throw qn;_setThrew(1,0)}}function invoke_jiiii(e,r,M,Hn,$n){var qn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n)}catch(Xn){if(stackRestore(qn),Xn!==Xn+0)throw Xn;return _setThrew(1,0),0n}}function invoke_viiiiiiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr,lr){var dr=stackSave();try{getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn,tr,lr)}catch(_r){if(stackRestore(dr),_r!==_r+0)throw _r;_setThrew(1,0)}}function invoke_di(e,r){var M=stackSave();try{return getWasmTableEntry(e)(r)}catch(Hn){if(stackRestore(M),Hn!==Hn+0)throw Hn;_setThrew(1,0)}}function invoke_id(e,r){var M=stackSave();try{return getWasmTableEntry(e)(r)}catch(Hn){if(stackRestore(M),Hn!==Hn+0)throw Hn;_setThrew(1,0)}}function invoke_ijiiiii(e,r,M,Hn,$n,qn,Xn){var Yn=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn)}catch(Kn){if(stackRestore(Yn),Kn!==Kn+0)throw Kn;_setThrew(1,0)}}function invoke_iiiiiiiiiii(e,r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn){var tr=stackSave();try{return getWasmTableEntry(e)(r,M,Hn,$n,qn,Xn,Yn,Kn,Jn,Zn)}catch(lr){if(stackRestore(tr),lr!==lr+0)throw lr;_setThrew(1,0)}}Module.addRunDependency=addRunDependency,Module.removeRunDependency=removeRunDependency,Module.wasmTable=wasmTable,Module.addFunction=addFunction,Module.removeFunction=removeFunction,Module.setValue=setValue,Module.getValue=getValue,Module.UTF8ToString=UTF8ToString,Module.stringToNewUTF8=stringToNewUTF8,Module.stringToUTF8OnStack=stringToUTF8OnStack,Module.FS_createPreloadedFile=FS_createPreloadedFile,Module.FS_unlink=FS_unlink,Module.FS_createPath=FS_createPath,Module.FS_createDevice=FS_createDevice,Module.FS=FS,Module.FS_createDataFile=FS_createDataFile,Module.FS_createLazyFile=FS_createLazyFile,Module.MEMFS=MEMFS,Module.IDBFS=IDBFS;var calledRun;dependenciesFulfilled=function e(){calledRun||run(),calledRun||(dependenciesFulfilled=e)};function callMain(e=[]){var r=resolveGlobalSymbol("main").sym;if(r){e.unshift(thisProgram);var M=e.length,Hn=stackAlloc((M+1)*4),$n=Hn;e.forEach(Xn=>{HEAPU32[$n>>2]=stringToUTF8OnStack(Xn),$n+=4}),HEAPU32[$n>>2]=0;try{var qn=r(M,Hn);return exitJS(qn,!0),qn}catch(Xn){return handleException(Xn)}}}function run(e=arguments_){if(runDependencies>0||(preRun(),runDependencies>0))return;function r(){calledRun||(calledRun=!0,Module.calledRun=!0,!ABORT&&(initRuntime(),preMain(),readyPromiseResolve(Module),Module.onRuntimeInitialized?.(),shouldRunNow&&callMain(e),postRun()))}Module.setStatus?(Module.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>Module.setStatus(""),1),r()},1)):r()}if(Module.preInit)for(typeof Module.preInit=="function"&&(Module.preInit=[Module.preInit]);Module.preInit.length>0;)Module.preInit.pop()();var shouldRunNow=!0;return Module.noInitialRun&&(shouldRunNow=!1),run(),moduleRtn=readyPromise,moduleRtn}})(),He=dt,je=He,_e,te,re,ne,ie,xe,we,Se,ye,le,de,Me,pe,ae,Q,I,oe,me,B,$,K,ue,se,J,N,Z,R,G,C,Ve,Xe,fe,Ke,Ye,L=class ea extends k{constructor(r={},M={}){super(),R$2(this,C),R$2(this,_e,!1),R$2(this,te,!1),R$2(this,re,!1),R$2(this,ne,!1),R$2(this,ie,!1),R$2(this,xe,new Y),R$2(this,we,new Y),R$2(this,Se,new Y),R$2(this,ye,new Y),R$2(this,le,!1),this.debug=0,R$2(this,de),R$2(this,Me,[]),R$2(this,pe,new ye$1),R$2(this,ae),R$2(this,Q),R$2(this,I,new Map),R$2(this,oe,new Set),R$2(this,me,-1),R$2(this,B,[]),R$2(this,$,!1),R$2(this,K),R$2(this,ue,-1),R$2(this,se,[]),R$2(this,J,0),R$2(this,N,null),R$2(this,Z,!0),R$2(this,R,new Uint8Array(0)),R$2(this,G,0),typeof r=="string"?M={dataDir:r,...M}:M=r,this.dataDir=M.dataDir,M.parsers!==void 0&&(this.parsers={...this.parsers,...M.parsers}),M.serializers!==void 0&&(this.serializers={...this.serializers,...M.serializers}),M?.debug!==void 0&&(this.debug=M.debug),M?.relaxedDurability!==void 0&&x$3(this,ie,M.relaxedDurability),x$3(this,de,M.extensions??{}),this.waitReady=T$2(this,C,Ve).call(this,M??{})}static async create(r,M){let Hn=typeof r=="string"?{dataDir:r,...M??{}}:r??{},$n=new ea(Hn);return await $n.waitReady,$n}get Module(){return this.mod}get ready(){return h$1(this,_e)&&!h$1(this,te)&&!h$1(this,re)}get closed(){return h$1(this,re)}async close(){await this._checkReady(),x$3(this,te,!0);for(let r of h$1(this,Me))await r();try{await this.execProtocol(k$1.end()),this.mod._pgl_shutdown(),this.mod.removeFunction(h$1(this,ue)),this.mod.removeFunction(h$1(this,me))}catch(r){let M=r;if(!(M.name==="ExitStatus"&&M.status===0))throw r}await this.fs.closeFs(),x$3(this,re,!0),x$3(this,te,!1)}async[Symbol.asyncDispose](){await this.close()}async _handleBlob(r){x$3(this,ae,r?await r.arrayBuffer():void 0)}async _cleanupBlob(){x$3(this,ae,void 0)}async _getWrittenBlob(){if(!h$1(this,Q))return;let r=new Blob(h$1(this,Q));return x$3(this,Q,void 0),r}async _checkReady(){if(h$1(this,te))throw new Error("PGlite is closing");if(h$1(this,re))throw new Error("PGlite is closed");h$1(this,_e)||await this.waitReady}execProtocolRawSync(r){let M=this.mod;return x$3(this,J,0),x$3(this,G,0),x$3(this,se,r),h$1(this,Z)&&h$1(this,R).length!==ea.DEFAULT_RECV_BUF_SIZE&&x$3(this,R,new Uint8Array(ea.DEFAULT_RECV_BUF_SIZE)),M._interactive_one(r.length,r[0]),x$3(this,se,[]),h$1(this,Z)&&h$1(this,G)?new Uint8Array(h$1(this,R).subarray(0,h$1(this,G))):new Uint8Array(0)}async execProtocolRaw(r,{syncToFs:M=!0}={}){let Hn=this.execProtocolRawSync(r);return M&&await this.syncToFs(),Hn}async execProtocol(r,{syncToFs:M=!0,throwOnError:Hn=!0,onNotice:$n}={}){x$3(this,$,Hn),x$3(this,K,$n),x$3(this,B,[]),x$3(this,N,null);let qn=await this.execProtocolRaw(r,{syncToFs:M}),Xn=h$1(this,N);x$3(this,$,!1),x$3(this,K,void 0),x$3(this,N,null);let Yn={messages:h$1(this,B),data:qn};if(x$3(this,B,[]),Hn&&Xn)throw x$3(this,pe,new ye$1),Xn;return Yn}async execProtocolStream(r,{syncToFs:M,throwOnError:Hn=!0,onNotice:$n}={}){x$3(this,$,Hn),x$3(this,K,$n),x$3(this,B,[]),x$3(this,N,null),x$3(this,Z,!1),await this.execProtocolRaw(r,{syncToFs:M}),x$3(this,Z,!0);let qn=h$1(this,N);x$3(this,$,!1),x$3(this,K,void 0),x$3(this,N,null);let Xn=h$1(this,B);if(x$3(this,B,[]),Hn&&qn)throw x$3(this,pe,new ye$1),qn;return Xn}isInTransaction(){return h$1(this,ne)}async syncToFs(){if(h$1(this,le))return;x$3(this,le,!0);let r=async()=>{await h$1(this,ye).runExclusive(async()=>{x$3(this,le,!1),await this.fs.syncToFs(h$1(this,ie))})};h$1(this,ie)?r():await r()}async listen(r,M,Hn){return this._runExclusiveListen(()=>T$2(this,C,Ke).call(this,r,M,Hn))}async unlisten(r,M,Hn){return this._runExclusiveListen(()=>T$2(this,C,Ye).call(this,r,M,Hn))}onNotification(r){return h$1(this,oe).add(r),()=>{h$1(this,oe).delete(r)}}offNotification(r){h$1(this,oe).delete(r)}async dumpDataDir(r){await this._checkReady();let M=this.dataDir?.split("/").pop()??"pgdata";return this.fs.dumpTar(M,r)}_runExclusiveQuery(r){return h$1(this,xe).runExclusive(r)}_runExclusiveTransaction(r){return h$1(this,we).runExclusive(r)}async clone(){let r=await this.dumpDataDir("none");return ea.create({loadDataDir:r,extensions:h$1(this,de)})}_runExclusiveListen(r){return h$1(this,Se).runExclusive(r)}};_e=new WeakMap,te=new WeakMap,re=new WeakMap,ne=new WeakMap,ie=new WeakMap,xe=new WeakMap,we=new WeakMap,Se=new WeakMap,ye=new WeakMap,le=new WeakMap,de=new WeakMap,Me=new WeakMap,pe=new WeakMap,ae=new WeakMap,Q=new WeakMap,I=new WeakMap,oe=new WeakMap,me=new WeakMap,B=new WeakMap,$=new WeakMap,K=new WeakMap,ue=new WeakMap,se=new WeakMap,J=new WeakMap,N=new WeakMap,Z=new WeakMap,R=new WeakMap,G=new WeakMap,C=new WeakSet,Ve=async function(e){if(e.fs)this.fs=e.fs;else{let{dataDir:Jn,fsType:Zn}=Ge(e.dataDir);this.fs=await Ue(Jn,Zn)}let r={},M=[],Hn=[`PGDATA=${C$1}`,`PREFIX=${Vr}`,`PGUSER=${e.username??"postgres"}`,`PGDATABASE=${e.database??"template1"}`,"MODE=REACT","REPL=N",...this.debug?["-d",this.debug.toString()]:[]];e.wasmModule||Rr();let $n=e.fsBundle?e.fsBundle.arrayBuffer():Er(),qn;$n.then(Jn=>{qn=Jn});let Xn={WASM_PREFIX:Vr,arguments:Hn,INITIAL_MEMORY:e.initialMemory,noExitRuntime:!0,...this.debug>0?{print:console.info,printErr:console.error}:{print:()=>{},printErr:()=>{}},instantiateWasm:(Jn,Zn)=>(Tr(Jn,e.wasmModule).then(({instance:tr,module:lr})=>{Zn(tr,lr)}),{}),getPreloadedPackage:(Jn,Zn)=>{if(Jn==="pglite.data"){if(qn.byteLength!==Zn)throw new Error(`Invalid FS bundle size: ${qn.byteLength} !== ${Zn}`);return qn}throw new Error(`Unknown package: ${Jn}`)},preRun:[Jn=>{let Zn=Jn.FS.makedev(64,0),tr={open:lr=>{},close:lr=>{},read:(lr,dr,_r,br,Sr)=>{let hr=h$1(this,ae);if(!hr)throw new Error("No /dev/blob File or Blob provided to read from");let rr=new Uint8Array(hr);if(Sr>=rr.length)return 0;let ir=Math.min(rr.length-Sr,br);for(let fr=0;fr<ir;fr++)dr[_r+fr]=rr[Sr+fr];return ir},write:(lr,dr,_r,br,Sr)=>(h$1(this,Q)??x$3(this,Q,[]),h$1(this,Q).push(dr.slice(_r,_r+br)),br),llseek:(lr,dr,_r)=>{let br=h$1(this,ae);if(!br)throw new Error("No /dev/blob File or Blob provided to llseek");let Sr=dr;if(_r===1?Sr+=lr.position:_r===2&&(Sr=new Uint8Array(br).length),Sr<0)throw new Jn.FS.ErrnoError(28);return Sr}};Jn.FS.registerDevice(Zn,tr),Jn.FS.mkdev("/dev/blob",Zn)}]},{emscriptenOpts:Yn}=await this.fs.init(this,Xn);Xn=Yn;for(let[Jn,Zn]of Object.entries(h$1(this,de)))if(Zn instanceof URL)r[Jn]=Fe(Zn);else{let tr=await Zn.setup(this,Xn);if(tr.emscriptenOpts&&(Xn=tr.emscriptenOpts),tr.namespaceObj){let lr=this;lr[Jn]=tr.namespaceObj}tr.bundlePath&&(r[Jn]=Fe(tr.bundlePath)),tr.init&&M.push(tr.init),tr.close&&h$1(this,Me).push(tr.close)}if(Xn.pg_extensions=r,await $n,this.mod=await je(Xn),x$3(this,me,this.mod.addFunction((Jn,Zn)=>{let tr;try{tr=this.mod.HEAPU8.subarray(Jn,Jn+Zn)}catch(lr){throw console.error("error",lr),lr}if(h$1(this,pe).parse(tr,lr=>{T$2(this,C,Xe).call(this,lr)}),h$1(this,Z)){let lr=tr.slice(),dr=h$1(this,G)+lr.length;if(dr>h$1(this,R).length){let _r=h$1(this,R).length+(h$1(this,R).length>>1)+dr;dr>L.MAX_BUFFER_SIZE&&(dr=L.MAX_BUFFER_SIZE);let br=new Uint8Array(_r);br.set(h$1(this,R).subarray(0,h$1(this,G))),x$3(this,R,br)}return h$1(this,R).set(lr,h$1(this,G)),x$3(this,G,h$1(this,G)+lr.length),h$1(this,R).length}return Zn},"iii")),x$3(this,ue,this.mod.addFunction((Jn,Zn)=>{let tr=h$1(this,se).length-h$1(this,J);tr>Zn&&(tr=Zn);try{this.mod.HEAP8.set(h$1(this,se).subarray(h$1(this,J),h$1(this,J)+tr),Jn),x$3(this,J,h$1(this,J)+tr)}catch(lr){console.log(lr)}return tr},"iii")),this.mod._set_read_write_cbs(h$1(this,ue),h$1(this,me)),await this.fs.initialSyncFs(),e.loadDataDir){if(this.mod.FS.analyzePath(C$1+"/PG_VERSION").exists)throw new Error("Database already exists, cannot load from tarball");T$2(this,C,fe).call(this,"pglite: loading data from tarball"),await ce$1(this.mod.FS,e.loadDataDir,C$1)}this.mod.FS.analyzePath(C$1+"/PG_VERSION").exists?T$2(this,C,fe).call(this,"pglite: found DB, resuming"):T$2(this,C,fe).call(this,"pglite: no db"),await Be(this.mod,(...Jn)=>T$2(this,C,fe).call(this,...Jn));let Kn=this.mod._pgl_initdb();if(!Kn)throw new Error("INITDB failed to return value");if(Kn&1)throw new Error("INITDB: failed to execute");if(Kn&2){let Jn=e.username??"postgres",Zn=e.database??"template1";if(Kn&4){if(!(Kn&12))throw new Error(`INITDB: Invalid db ${Zn}/user ${Jn} combination`)}else if(Zn!=="template1"&&Jn!=="postgres")throw new Error(`INITDB: created a new datadir ${C$1}, but an alternative db ${Zn}/user ${Jn} was requested`)}this.mod._pgl_backend(),await this.syncToFs(),x$3(this,_e,!0),await this.exec("SET search_path TO public;"),await this._initArrayTypes();for(let Jn of M)await Jn()},Xe=function(e){if(!h$1(this,N)){if(e instanceof C$2)h$1(this,$)&&x$3(this,N,e);else if(e instanceof te$1)this.debug>0&&console.warn(e),h$1(this,K)&&h$1(this,K).call(this,e);else if(e instanceof Z$1)switch(e.text){case"BEGIN":x$3(this,ne,!0);break;case"COMMIT":case"ROLLBACK":x$3(this,ne,!1);break}else if(e instanceof J$1){let r=h$1(this,I).get(e.channel);r&&r.forEach(M=>{queueMicrotask(()=>M(e.payload))}),h$1(this,oe).forEach(M=>{queueMicrotask(()=>M(e.channel,e.payload))})}h$1(this,B).push(e)}},fe=function(...e){this.debug>0&&console.log(...e)},Ke=async function(e,r,M){let Hn=Nr(e),$n=M??this;h$1(this,I).has(Hn)||h$1(this,I).set(Hn,new Set),h$1(this,I).get(Hn).add(r);try{await $n.exec(`LISTEN ${e}`)}catch(qn){throw h$1(this,I).get(Hn).delete(r),h$1(this,I).get(Hn)?.size===0&&h$1(this,I).delete(Hn),qn}return async qn=>{await this.unlisten(Hn,r,qn)}},Ye=async function(e,r,M){let Hn=Nr(e),$n=M??this,qn=async()=>{await $n.exec(`UNLISTEN ${e}`),h$1(this,I).get(Hn)?.size===0&&h$1(this,I).delete(Hn)};r?(h$1(this,I).get(Hn)?.delete(r),h$1(this,I).get(Hn)?.size===0&&await qn()):await qn()},L.DEFAULT_RECV_BUF_SIZE=1*1024*1024,L.MAX_BUFFER_SIZE=Math.pow(2,30);var We=L;u();const bootstrapSql=`-- Minimal Supabase platform emulation for PGlite
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='anon') THEN CREATE ROLE anon NOLOGIN NOINHERIT; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='authenticated') THEN CREATE ROLE authenticated NOLOGIN NOINHERIT; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='service_role') THEN CREATE ROLE service_role NOLOGIN NOINHERIT BYPASSRLS; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='supabase_admin') THEN CREATE ROLE supabase_admin NOLOGIN; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='postgres') THEN CREATE ROLE postgres NOLOGIN SUPERUSER; END IF;
END $$;

CREATE SCHEMA IF NOT EXISTS auth;
CREATE SCHEMA IF NOT EXISTS extensions;
CREATE SCHEMA IF NOT EXISTS storage;

CREATE TABLE IF NOT EXISTS auth.users (
  instance_id uuid,
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  aud text DEFAULT 'authenticated',
  role text DEFAULT 'authenticated',
  email text UNIQUE,
  phone text UNIQUE,
  encrypted_password text,
  email_confirmed_at timestamptz DEFAULT now(),
  phone_confirmed_at timestamptz,
  last_sign_in_at timestamptz,
  raw_app_meta_data jsonb DEFAULT '{"provider":"email","providers":["email"]}'::jsonb,
  raw_user_meta_data jsonb DEFAULT '{}'::jsonb,
  is_anonymous boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  deleted_at timestamptz
);

CREATE OR REPLACE FUNCTION auth.jwt() RETURNS jsonb LANGUAGE sql STABLE AS $$
  SELECT coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb
$$;
CREATE OR REPLACE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$
  SELECT nullif(auth.jwt() ->> 'sub', '')::uuid
$$;
CREATE OR REPLACE FUNCTION auth.role() RETURNS text LANGUAGE sql STABLE AS $$
  SELECT coalesce(auth.jwt() ->> 'role', 'anon')
$$;
CREATE OR REPLACE FUNCTION auth.email() RETURNS text LANGUAGE sql STABLE AS $$
  SELECT auth.jwt() ->> 'email'
$$;

GRANT USAGE ON SCHEMA public, auth, extensions TO anon, authenticated, service_role;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA auth TO anon, authenticated, service_role;
GRANT SELECT ON auth.users TO service_role;
GRANT ALL ON ALL TABLES IN SCHEMA auth TO service_role;

-- Supabase grants on public by default
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT EXECUTE ON FUNCTIONS TO anon, authenticated, service_role;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='authenticator') THEN CREATE ROLE authenticator NOLOGIN NOINHERIT; END IF;
END $$;
GRANT anon, authenticated, service_role TO authenticator;
`,postpatchSql=`-- Columns present in the live database but missing from migration files
ALTER TABLE public.jobs
  ADD COLUMN IF NOT EXISTS age_max integer,
  ADD COLUMN IF NOT EXISTS age_min integer,
  ADD COLUMN IF NOT EXISTS contract_months integer,
  ADD COLUMN IF NOT EXISTS day_off_count integer,
  ADD COLUMN IF NOT EXISTS day_off_period text,
  ADD COLUMN IF NOT EXISTS helper_country text,
  ADD COLUMN IF NOT EXISTS required_certs text[],
  ADD COLUMN IF NOT EXISTS working_hours text;
`,financeSql=`-- Fee splitting, partner settlement, replacement and refund (Business Model Draft 3, Singapore v1).
-- Every write goes through the SECURITY DEFINER functions below; tables are read-only to app roles and
-- row-level security decides who can read what.

-- ---------------------------------------------------------------- helpers
CREATE TABLE IF NOT EXISTS public.admin_finance_users (user_id uuid PRIMARY KEY);
GRANT SELECT ON public.admin_finance_users TO authenticated;
-- Naya Administration: manages partner and admin accounts and fee settings; decides no cases, approves no money.
CREATE TABLE IF NOT EXISTS public.admin_administration_users (user_id uuid PRIMARY KEY);
GRANT SELECT ON public.admin_administration_users TO authenticated;

CREATE OR REPLACE FUNCTION public.naya_is_admin() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT coalesce(public.has_role(auth.uid(), 'admin'), false) $$;
CREATE OR REPLACE FUNCTION public.naya_is_finance() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT public.naya_is_admin() AND EXISTS (SELECT 1 FROM public.admin_finance_users WHERE user_id = auth.uid()) $$;
CREATE OR REPLACE FUNCTION public.naya_is_ops() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT public.naya_is_admin() AND NOT EXISTS (SELECT 1 FROM public.admin_finance_users WHERE user_id = auth.uid())
          AND NOT EXISTS (SELECT 1 FROM public.admin_administration_users WHERE user_id = auth.uid()) $$;
CREATE OR REPLACE FUNCTION public.naya_is_administration() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT public.naya_is_admin() AND EXISTS (SELECT 1 FROM public.admin_administration_users WHERE user_id = auth.uid()) $$;
CREATE OR REPLACE FUNCTION public.naya_my_provider_ids() RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT id FROM public.service_providers WHERE user_id = auth.uid() $$;
CREATE OR REPLACE FUNCTION public.naya_my_employer_ids() RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT id FROM public.employers WHERE owner_user_id = auth.uid() $$;
CREATE OR REPLACE FUNCTION public.naya_my_worker_id() RETURNS uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT id FROM public.workers WHERE user_id = auth.uid() LIMIT 1 $$;

-- ---------------------------------------------------------------- fee versions
CREATE TABLE IF NOT EXISTS public.fee_versions (
  id text PRIMARY KEY,
  country text NOT NULL,
  currency text NOT NULL,
  version text NOT NULL,
  effective_from date NOT NULL,
  status text NOT NULL DEFAULT 'active',           -- active | display_only
  protection_months int NOT NULL DEFAULT 6,
  replacement_fee numeric NOT NULL DEFAULT 0,      -- paid to the destination agency from the reserve
  lines jsonb NOT NULL DEFAULT '[]'::jsonb,        -- [{key,label,kind,payee,amount,payment}]
  note text
);
GRANT SELECT ON public.fee_versions TO anon, authenticated;

INSERT INTO public.fee_versions (id, country, currency, version, effective_from, status, protection_months, replacement_fee, lines, note) VALUES
('SG-v1', 'Singapore', 'SGD', 'v1', '2026-11-19', 'active', 6, 350, '[
  {"key":"id_costs","label":"Costs in Indonesia","kind":"cost","payee":"p3mi","amount":385,"payment":"deposit"},
  {"key":"training","label":"Training","kind":"cost","payee":"p3mi","amount":680,"payment":"deposit"},
  {"key":"p3mi_fee","label":"Indonesian agency (P3MI) fee","kind":"fee","payee":"p3mi","amount":550,"payment":"deposit"},
  {"key":"reserve","label":"Replacement reserve","kind":"reserve","payee":"reserve","amount":200,"payment":"deposit"},
  {"key":"naya_fee_1","label":"Naya fee (first part)","kind":"fee","payee":"naya","amount":100,"payment":"deposit"},
  {"key":"sg_costs","label":"Costs in Singapore","kind":"cost","payee":"ea","amount":1115,"payment":"balance"},
  {"key":"ea_fee","label":"Singapore agency (EA) fee","kind":"fee","payee":"ea","amount":600,"payment":"balance"},
  {"key":"naya_fee_2","label":"Naya fee (rest)","kind":"fee","payee":"naya","amount":200,"payment":"balance"}
]'::jsonb, 'DEMO AMOUNTS, not approved prices. Hiring price only: the insurance premium is paid by the employer directly to the licensed insurer (latest business proposal). Naya fee split 100 / 200 so the two payments are 50/50.'),
('HK-v0', 'Hong Kong', 'HKD', '—', '2026-11-19', 'display_only', 6, 0, '[]'::jsonb, 'Not priced yet: the business model prices Singapore first.'),
('TW-v0', 'Taiwan', 'TWD', '—', '2026-11-19', 'display_only', 6, 0, '[]'::jsonb, 'Not priced yet.'),
('SA-v0', 'Saudi Arabia', 'SAR', '—', '2026-11-19', 'display_only', 6, 0, '[]'::jsonb, 'Not priced yet.')
ON CONFLICT (id) DO NOTHING;

-- ---------------------------------------------------------------- placements
CREATE SEQUENCE IF NOT EXISTS public.placement_code_seq START 1;
CREATE TABLE IF NOT EXISTS public.placements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE,
  job_offer_id uuid UNIQUE REFERENCES public.job_offers(id) ON DELETE SET NULL,
  worker_id uuid REFERENCES public.workers(id) ON DELETE SET NULL,
  employer_id uuid REFERENCES public.employers(id) ON DELETE SET NULL,
  job_id uuid,
  job_title text,
  worker_name text,
  worker_photo text,
  employer_name text,
  employer_photo text,
  origin_provider_id uuid,
  destination_provider_id uuid,
  onboarding_case_id uuid,
  fee_version_id text REFERENCES public.fee_versions(id),
  country text,
  currency text NOT NULL DEFAULT 'SGD',
  type text NOT NULL DEFAULT 'original',          -- original | replacement
  replaces_placement_id uuid REFERENCES public.placements(id),
  status text NOT NULL DEFAULT 'onboarding',      -- onboarding | arrived | employed | ended | replaced
  confirmed_at timestamptz NOT NULL DEFAULT now(),
  arrived_at timestamptz,
  employer_start_confirmed_at timestamptz,
  worker_start_confirmed_at timestamptz,
  employment_start_at timestamptz,
  protection_ends_at timestamptz,
  replacement_used boolean NOT NULL DEFAULT false,
  refund_used boolean NOT NULL DEFAULT false,
  ended_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.placement_fee_lines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES public.placements(id) ON DELETE CASCADE,
  line_key text NOT NULL,
  label text NOT NULL,
  kind text NOT NULL,          -- fee | cost | shield | reserve
  payee text NOT NULL,         -- p3mi | ea | naya | insurer | reserve
  amount numeric NOT NULL,
  payment text NOT NULL,       -- deposit | balance | reserve
  sort int NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS public.collections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL,
  placement_id uuid NOT NULL REFERENCES public.placements(id) ON DELETE CASCADE,
  kind text NOT NULL,          -- deposit | balance
  amount numeric NOT NULL,
  currency text NOT NULL DEFAULT 'SGD',
  status text NOT NULL DEFAULT 'pending',  -- pending | paid | failed | cancelled | partially_refunded | fully_refunded
  paid_at timestamptz,
  reference text,
  refunded_amount numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (placement_id, kind)
);
CREATE TABLE IF NOT EXISTS public.partner_settlements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES public.placements(id) ON DELETE CASCADE,
  provider_id uuid,            -- null for Naya's own share
  payee text NOT NULL,         -- p3mi | ea | naya | insurer
  component text NOT NULL,     -- fee_first_half | fee_held_half | costs | shield | replacement_fee
  label text NOT NULL,
  amount numeric NOT NULL,
  milestone text NOT NULL,     -- arrival | start | month_six
  status text NOT NULL DEFAULT 'held',   -- held | eligible | approved | paid | on_hold | adjusted
  prior_status text,
  eligible_at timestamptz,
  approved_by uuid,
  approved_at timestamptz,
  paid_at timestamptz,
  payout_ref text,
  adjusted_amount numeric NOT NULL DEFAULT 0,
  funded_by text,              -- null: from the employer's payments | reserve: from the replacement reserve
  claim_note text,             -- cost claims: what the cost was for
  attachment_name text,        -- cost claims: receipt (prototype: kept in the browser)
  attachment_data text,
  created_at timestamptz NOT NULL DEFAULT now()
);
-- One line per payee and component (cost claims can repeat): no duplicate payouts.
CREATE UNIQUE INDEX IF NOT EXISTS partner_settlements_once ON public.partner_settlements(placement_id, payee, component)
  WHERE component NOT IN ('costs_claim', 'replacement_costs');
CREATE SEQUENCE IF NOT EXISTS public.case_code_seq START 1;
CREATE TABLE IF NOT EXISTS public.employment_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE,
  placement_id uuid NOT NULL REFERENCES public.placements(id) ON DELETE CASCADE,
  reported_by uuid,
  reported_by_role text NOT NULL,       -- employer | worker | admin
  reason text NOT NULL,
  incident_date date,
  description text,
  safety_status text,
  preferred_outcome text NOT NULL DEFAULT 'support',   -- replacement | refund | support
  status text NOT NULL DEFAULT 'submitted',            -- submitted | investigating | decision_pending | in_progress | closed
  awaiting_info boolean NOT NULL DEFAULT false,
  escalated boolean NOT NULL DEFAULT false,
  within_protection boolean NOT NULL DEFAULT false,
  resolution_type text,                 -- replacement | refund | mediation | transfer | termination | decline
  resolution_note text,
  decided_by uuid,
  decided_at timestamptz,
  finance_status text,                  -- pending | approved
  finance_by uuid,
  finance_at timestamptz,
  candidate_worker_id uuid,
  candidate_offer_id uuid,
  replacement_placement_id uuid,
  original_checklist jsonb NOT NULL DEFAULT '{}'::jsonb,   -- replacement: final_salary, welfare_housing, transfer_or_home
  outcome text,                         -- resolved | declined
  closed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.case_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES public.employment_cases(id) ON DELETE CASCADE,
  author_user uuid,
  author_role text NOT NULL,     -- employer | worker | p3mi | ea | admin | system
  author_name text,
  kind text NOT NULL,            -- statement | finding | document | candidate | summary | note | event
  body text NOT NULL,
  visibility text NOT NULL,      -- everyone | employer | agencies | admin
  candidate_worker_id uuid,
  attachment_name text,          -- optional file attached to a finding (prototype: kept in the browser as a data URL)
  attachment_data text,
  created_at timestamptz NOT NULL DEFAULT now()
);
-- Replacement shortlist: each proposed candidate has her own status, so the employer can review, interview,
-- turn down or offer (Singapore practice: the agency gives biodata, the employer may interview, then offers).
ALTER TABLE public.case_entries ADD COLUMN IF NOT EXISTS cand_status text;      -- shortlisted | interview_requested | interview_set | not_suitable | offered | declined | accepted
ALTER TABLE public.case_entries ADD COLUMN IF NOT EXISTS interview_at timestamptz;
ALTER TABLE public.case_entries ADD COLUMN IF NOT EXISTS interview_mode text;   -- video | in_person
ALTER TABLE public.case_entries ADD COLUMN IF NOT EXISTS cand_reason text;
-- Transfer paperwork for the replacement helper, done by the Singapore agency (MOM transfer + Indonesian Embassy).
ALTER TABLE public.employment_cases ADD COLUMN IF NOT EXISTS transfer_steps jsonb NOT NULL DEFAULT '{}'::jsonb;  -- permit_applied | embassy_contract | permit_issued
CREATE TABLE IF NOT EXISTS public.financial_adjustments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES public.placements(id) ON DELETE CASCADE,
  case_id uuid REFERENCES public.employment_cases(id) ON DELETE SET NULL,
  provider_id uuid,
  payee text NOT NULL,           -- employer | p3mi | ea | naya | reserve
  kind text NOT NULL,            -- refund | refund_share | recovery | replacement_fee
  amount numeric NOT NULL,       -- employer refund positive; partner and reserve reductions negative
  status text NOT NULL DEFAULT 'pending',   -- pending | approved | processed | cancelled
  reference text,
  due_at timestamptz,
  requested_at timestamptz,      -- refunds: the employer's written request (the 14 working days count from here)
  paid_at timestamptz,
  failed_at timestamptz,
  failure_reason text,
  note text,
  approved_by uuid,
  approved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
-- One refund (and one share per party) per case.
CREATE UNIQUE INDEX IF NOT EXISTS financial_adjustments_once ON public.financial_adjustments(case_id, kind, payee)
  WHERE kind IN ('refund', 'refund_share') AND status <> 'cancelled';

-- Readable codes counted from the table (sequences jump after the browser copy is saved and reopened).
CREATE OR REPLACE FUNCTION public.tg_naya_code() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.code IS NULL THEN
    IF TG_TABLE_NAME = 'placements' THEN
      NEW.code := 'PL-' || to_char(now(), 'YYYY') || '-' || lpad(((SELECT count(*) FROM public.placements) + 1)::text, 4, '0');
    ELSE
      NEW.code := 'CS-' || to_char(now(), 'YYYY') || '-' || lpad(((SELECT count(*) FROM public.employment_cases) + 1)::text, 4, '0');
    END IF;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER naya_placement_code BEFORE INSERT ON public.placements FOR EACH ROW EXECUTE FUNCTION public.tg_naya_code();
CREATE TRIGGER naya_case_code BEFORE INSERT ON public.employment_cases FOR EACH ROW EXECUTE FUNCTION public.tg_naya_code();

ALTER TABLE public.partner_statements ADD COLUMN IF NOT EXISTS held_amount numeric NOT NULL DEFAULT 0;
ALTER TABLE public.partner_statements ADD COLUMN IF NOT EXISTS adjustments numeric NOT NULL DEFAULT 0;
ALTER TABLE public.partner_statements ADD COLUMN IF NOT EXISTS previous_balance numeric NOT NULL DEFAULT 0;
ALTER TABLE public.partner_statements ADD COLUMN IF NOT EXISTS outstanding_balance numeric NOT NULL DEFAULT 0;
ALTER TABLE public.partner_statements ADD COLUMN IF NOT EXISTS naya_fee_currency text;

GRANT SELECT ON public.placements, public.placement_fee_lines, public.collections, public.partner_settlements,
  public.employment_cases, public.case_entries, public.financial_adjustments TO authenticated;
GRANT ALL ON public.placements, public.placement_fee_lines, public.collections, public.partner_settlements,
  public.employment_cases, public.case_entries, public.financial_adjustments, public.fee_versions, public.admin_finance_users TO service_role;

ALTER TABLE public.placements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.placement_fee_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_settlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employment_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_adjustments ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.naya_placement_party(_pid uuid) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN public.naya_is_admin() THEN 'admin'
    WHEN p.employer_id IN (SELECT public.naya_my_employer_ids()) THEN 'employer'
    WHEN p.worker_id = public.naya_my_worker_id() THEN 'worker'
    WHEN p.origin_provider_id IN (SELECT public.naya_my_provider_ids()) THEN 'p3mi'
    WHEN p.destination_provider_id IN (SELECT public.naya_my_provider_ids()) THEN 'ea'
    ELSE NULL END
  FROM public.placements p WHERE p.id = _pid
$$;

CREATE POLICY "placement parties read" ON public.placements FOR SELECT TO authenticated USING (public.naya_placement_party(id) IS NOT NULL);
CREATE POLICY "bill lines: employer and admin" ON public.placement_fee_lines FOR SELECT TO authenticated
  USING (public.naya_placement_party(placement_id) IN ('admin', 'employer'));
CREATE POLICY "collections: employer and admin" ON public.collections FOR SELECT TO authenticated
  USING (public.naya_placement_party(placement_id) IN ('admin', 'employer'));
CREATE POLICY "settlements: own partner and admin" ON public.partner_settlements FOR SELECT TO authenticated
  USING (public.naya_is_admin() OR provider_id IN (SELECT public.naya_my_provider_ids()));
CREATE POLICY "adjustments: own party and admin" ON public.financial_adjustments FOR SELECT TO authenticated
  USING (public.naya_is_admin() OR provider_id IN (SELECT public.naya_my_provider_ids())
         OR (payee = 'employer' AND public.naya_placement_party(placement_id) = 'employer'));
CREATE POLICY "cases: parties read" ON public.employment_cases FOR SELECT TO authenticated
  USING (public.naya_placement_party(placement_id) IS NOT NULL);
CREATE POLICY "case entries by visibility" ON public.case_entries FOR SELECT TO authenticated USING (
  author_user = auth.uid() OR
  CASE (SELECT public.naya_placement_party(c.placement_id) FROM public.employment_cases c WHERE c.id = case_id)
    WHEN 'admin' THEN true
    WHEN 'p3mi' THEN visibility IN ('everyone', 'employer', 'agencies')
    WHEN 'ea' THEN visibility IN ('everyone', 'employer', 'agencies')
    WHEN 'employer' THEN visibility IN ('everyone', 'employer')
    WHEN 'worker' THEN visibility = 'everyone'
    ELSE false END);

-- Agency names and contacts for anyone who is a party to the placement (employers cannot read partner records directly).
CREATE OR REPLACE FUNCTION public.naya_placement_agencies(_pid uuid)
RETURNS TABLE(id uuid, provider_name text, contact_email text, side text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT sp.id, sp.provider_name, sp.contact_email, CASE WHEN sp.id = p.origin_provider_id THEN 'origin' ELSE 'destination' END
    FROM public.placements p JOIN public.service_providers sp ON sp.id IN (p.origin_provider_id, p.destination_provider_id)
   WHERE p.id = _pid AND public.naya_placement_party(_pid) IS NOT NULL
$$;

-- Workers an agency can propose as a free replacement: available helpers already in Singapore (MOM transfer).
-- A new hire from Indonesia would need the full deposit, balance and 9-step onboarding, so it is not a free replacement here.
CREATE OR REPLACE FUNCTION public.naya_transfer_candidates(_case uuid)
RETURNS TABLE(id uuid, full_name text, headline text, city text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT w.id, w.full_name, w.headline, w.city FROM public.workers w, public.employment_cases c, public.placements p
   WHERE c.id = _case AND p.id = c.placement_id AND public.naya_placement_party(p.id) IN ('p3mi', 'ea', 'admin')
     AND w.status = 'available' AND w.id <> p.worker_id AND w.city ILIKE '%singapore%'
     AND NOT EXISTS (SELECT 1 FROM public.applications a JOIN public.job_offers o ON o.application_id = a.id WHERE a.worker_id = w.id AND o.status = 'accepted')
   ORDER BY (w.city ILIKE '%singapore%') DESC, w.full_name
$$;

-- Proposed replacement candidates on a case, with the biodata the employer needs to decide (MOM: the agency must give
-- the helper's detailed biodata). For the employer, the agencies and Naya.
DROP FUNCTION IF EXISTS public.naya_case_candidates(uuid);
CREATE OR REPLACE FUNCTION public.naya_case_candidates(_case uuid)
RETURNS TABLE(id uuid, full_name text, logo_url text, headline text, city text, nationality text, age int, bio text,
              skills jsonb, languages jsonb, experiences jsonb, note text, status text, interview_at timestamptz, interview_mode text,
              reason text, proposed_at timestamptz, proposed_by text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT w.id, w.full_name, w.logo_url, w.headline, w.city, w.nationality,
         CASE WHEN w.date_of_birth IS NULL THEN NULL ELSE extract(year FROM age(w.date_of_birth))::int END, w.bio,
         coalesce(j.skills, (SELECT jsonb_agg(s.skill_name) FROM public.worker_skills s WHERE s.worker_id = w.id), '[]'::jsonb),
         coalesce(j.languages, '[]'::jsonb), coalesce(j.experiences, '[]'::jsonb),
         e.body, coalesce(e.cand_status, 'shortlisted'), e.interview_at, e.interview_mode, e.cand_reason, e.created_at, e.author_name
    FROM public.case_entries e JOIN public.workers w ON w.id = e.candidate_worker_id JOIN public.employment_cases c ON c.id = e.case_id
    LEFT JOIN public.worker_job_profile j ON j.worker_id = w.id
   WHERE e.case_id = _case AND e.kind = 'candidate' AND public.naya_placement_party(c.placement_id) IN ('employer', 'p3mi', 'ea', 'admin')
   ORDER BY e.created_at
$$;

-- ---------------------------------------------------------------- internal helpers
CREATE OR REPLACE FUNCTION public.naya_notify(_user uuid, _rtype text, _title text, _body text, _link text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF _user IS NULL THEN RETURN; END IF;
  INSERT INTO public.notifications(user_id, recipient_type, category, read, title, body, link)
  VALUES (_user, _rtype, 'employment', false, _title, _body, _link);
END $$;

CREATE OR REPLACE FUNCTION public.naya_notify_parties(_pid uuid, _who text[], _title text, _body text, _case uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.placements%ROWTYPE; u uuid;
BEGIN
  SELECT * INTO p FROM public.placements WHERE id = _pid;
  IF 'employer' = ANY(_who) THEN
    SELECT owner_user_id INTO u FROM public.employers WHERE id = p.employer_id;
    PERFORM public.naya_notify(u, 'employer', _title, _body, CASE WHEN _case IS NULL THEN '/employer/employment/' || _pid ELSE '/employer/cases/' || _case END);
  END IF;
  IF 'worker' = ANY(_who) THEN
    SELECT user_id INTO u FROM public.workers WHERE id = p.worker_id;
    PERFORM public.naya_notify(u, 'worker', _title, _body, CASE WHEN _case IS NULL THEN '/worker/employment-support' ELSE '/worker/cases/' || _case END);
  END IF;
  IF 'p3mi' = ANY(_who) THEN
    SELECT user_id INTO u FROM public.service_providers WHERE id = p.origin_provider_id;
    PERFORM public.naya_notify(u, 'service_provider', _title, _body, CASE WHEN _case IS NULL THEN '/provider/finance' ELSE '/provider/employment-cases/' || _case END);
  END IF;
  IF 'ea' = ANY(_who) THEN
    SELECT user_id INTO u FROM public.service_providers WHERE id = p.destination_provider_id;
    PERFORM public.naya_notify(u, 'service_provider', _title, _body, CASE WHEN _case IS NULL THEN '/provider/finance' ELSE '/provider/employment-cases/' || _case END);
  END IF;
  IF 'admin' = ANY(_who) OR 'finance' = ANY(_who) THEN
    FOR u IN SELECT ur.user_id FROM public.user_roles ur WHERE ur.role = 'admin'
      AND (('admin' = ANY(_who) AND NOT EXISTS (SELECT 1 FROM public.admin_finance_users f WHERE f.user_id = ur.user_id))
        OR ('finance' = ANY(_who) AND EXISTS (SELECT 1 FROM public.admin_finance_users f WHERE f.user_id = ur.user_id))) LOOP
      PERFORM public.naya_notify(u, NULL, _title, _body, CASE WHEN _case IS NULL THEN '/admin/finance/settlements' ELSE '/admin/cases/' || _case END);
    END LOOP;
  END IF;
END $$;

CREATE OR REPLACE FUNCTION public.naya_case_event(_case uuid, _body text, _visibility text DEFAULT 'everyone') RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  INSERT INTO public.case_entries(case_id, author_user, author_role, author_name, kind, body, visibility)
  VALUES (_case, auth.uid(), 'system', 'Naya', 'event', _body, _visibility);
$$;

CREATE OR REPLACE FUNCTION public.naya_working_days_after(_from timestamptz, _days int) RETURNS timestamptz
LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE d timestamptz := _from; n int := 0;
BEGIN
  WHILE n < _days LOOP
    d := d + interval '1 day';
    IF extract(isodow FROM d) < 6 THEN n := n + 1; END IF;
  END LOOP;
  RETURN d;
END $$;

-- Re-evaluate one placement's settlement lines against its milestones.
CREATE OR REPLACE FUNCTION public.naya_refresh_placement(_pid uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.placements%ROWTYPE; balance_paid boolean; open_case boolean; photos_ok boolean;
BEGIN
  SELECT * INTO p FROM public.placements WHERE id = _pid;
  IF NOT FOUND THEN RETURN; END IF;
  -- Trust & Safety Framework Draft 3, section 5: first-day payouts wait for the workplace photo check (matched, or accepted by an officer).
  photos_ok := p.type = 'replacement'
    OR NOT EXISTS (SELECT 1 FROM public.ts_workplace_checks w WHERE w.placement_id = _pid)
    OR EXISTS (SELECT 1 FROM public.ts_workplace_checks w WHERE w.placement_id = _pid AND w.status IN ('matched', 'accepted'));
  balance_paid := NOT EXISTS (SELECT 1 FROM public.collections WHERE placement_id = _pid AND kind = 'balance' AND status IN ('pending', 'failed'));
  open_case := EXISTS (SELECT 1 FROM public.employment_cases WHERE placement_id = _pid AND status <> 'closed');
  UPDATE public.partner_settlements s SET status = 'eligible', eligible_at = now()
   WHERE s.placement_id = _pid AND s.status = 'held' AND (
        (s.milestone = 'arrival' AND p.arrived_at IS NOT NULL)
     OR (s.milestone = 'start' AND p.employment_start_at IS NOT NULL AND balance_paid AND photos_ok)
     OR (s.milestone = 'month_six' AND p.protection_ends_at IS NOT NULL AND p.protection_ends_at <= now() AND NOT open_case));
END $$;

CREATE OR REPLACE FUNCTION public.naya_release_due() RETURNS int
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r record; n int := 0;
BEGIN
  FOR r IN SELECT DISTINCT placement_id FROM public.partner_settlements WHERE status = 'held' LOOP
    PERFORM public.naya_refresh_placement(r.placement_id); n := n + 1;
  END LOOP;
  RETURN n;
END $$;

-- Create the placement, its bill lines, collections and settlement lines for an accepted offer.
CREATE OR REPLACE FUNCTION public.naya_ensure_placement(_offer uuid) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; o record; fv public.fee_versions%ROWTYPE; l jsonb; i int := 0;
  insurer uuid; tot_dep numeric := 0; tot_bal numeric := 0; py text; f numeric; c numeric;
BEGIN
  SELECT id INTO pid FROM public.placements WHERE job_offer_id = _offer;
  IF pid IS NOT NULL THEN RETURN pid; END IF;
  SELECT a.worker_id, j.employer_id, j.id AS job_id, j.title, j.country, coalesce(j.currency, 'SGD') AS currency
    INTO o FROM public.job_offers jo JOIN public.applications a ON a.id = jo.application_id JOIN public.jobs j ON j.id = a.job_id
   WHERE jo.id = _offer;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT * INTO fv FROM public.fee_versions WHERE country = o.country AND status = 'active' ORDER BY effective_from DESC LIMIT 1;
  INSERT INTO public.placements(job_offer_id, worker_id, employer_id, job_id, job_title, country, currency, fee_version_id, worker_name, worker_photo, employer_name, employer_photo)
  SELECT _offer, o.worker_id, o.employer_id, o.job_id, o.title, o.country, coalesce(fv.currency, o.currency), fv.id, w.full_name, w.logo_url, e.company_name, e.logo_url
    FROM public.workers w, public.employers e WHERE w.id = o.worker_id AND e.id = o.employer_id
  RETURNING id INTO pid;
  IF fv.id IS NULL THEN RETURN pid; END IF;
  FOR l IN SELECT * FROM jsonb_array_elements(fv.lines) LOOP
    i := i + 1;
    INSERT INTO public.placement_fee_lines(placement_id, line_key, label, kind, payee, amount, payment, sort)
    VALUES (pid, l->>'key', l->>'label', l->>'kind', l->>'payee', (l->>'amount')::numeric, l->>'payment', i);
    IF l->>'payment' = 'deposit' THEN tot_dep := tot_dep + (l->>'amount')::numeric; ELSE tot_bal := tot_bal + (l->>'amount')::numeric; END IF;
  END LOOP;
  INSERT INTO public.collections(code, placement_id, kind, amount, currency) VALUES
    ('COL-' || substr(pid::text, 1, 6) || '-D', pid, 'deposit', tot_dep, fv.currency),
    ('COL-' || substr(pid::text, 1, 6) || '-B', pid, 'balance', tot_bal, fv.currency);
  SELECT service_provider_id INTO insurer FROM public.insurers LIMIT 1;
  FOREACH py IN ARRAY ARRAY['p3mi', 'ea', 'naya'] LOOP
    SELECT coalesce(sum(amount), 0) INTO f FROM public.placement_fee_lines WHERE placement_id = pid AND payee = py AND kind = 'fee';
    SELECT coalesce(sum(amount), 0) INTO c FROM public.placement_fee_lines WHERE placement_id = pid AND payee = py AND kind = 'cost';
    IF f > 0 THEN
      INSERT INTO public.partner_settlements(placement_id, payee, component, label, amount, milestone) VALUES
        (pid, py, 'fee_first_half', 'Fee, first half', round(f / 2, 2), CASE WHEN py = 'p3mi' THEN 'arrival' ELSE 'start' END),
        (pid, py, 'fee_held_half', 'Fee, held to month six', f - round(f / 2, 2), 'month_six');
    END IF;
    -- Costs are repaid in full when the worker arrives: Indonesia and training to the P3MI (S$1,065),
    -- Singapore (permit, medical, insurance) to the Singapore agency (S$1,115). Business Model V2, section 5.
    IF c > 0 THEN
      INSERT INTO public.partner_settlements(placement_id, payee, component, label, amount, milestone)
      VALUES (pid, py, 'costs', CASE WHEN py = 'p3mi' THEN 'Costs in Indonesia and training, repaid' ELSE 'Costs in Singapore, repaid' END, c, 'arrival');
    END IF;
  END LOOP;
  SELECT coalesce(sum(amount), 0) INTO f FROM public.placement_fee_lines WHERE placement_id = pid AND kind = 'shield';
  IF f > 0 THEN
    INSERT INTO public.partner_settlements(placement_id, provider_id, payee, component, label, amount, milestone)
    VALUES (pid, insurer, 'insurer', 'shield', 'Naya Shield premium', f, 'start');
  END IF;
  RETURN pid;
END $$;

-- Link the onboarding case (and its two agencies) to the placement.
CREATE OR REPLACE FUNCTION public.naya_link_case(_case uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE oc record; pid uuid;
BEGIN
  SELECT * INTO oc FROM public.onboarding_cases WHERE id = _case;
  IF NOT FOUND THEN RETURN; END IF;
  pid := public.naya_ensure_placement(oc.job_offer_id);
  IF pid IS NULL THEN RETURN; END IF;
  UPDATE public.placements SET onboarding_case_id = oc.id, origin_provider_id = oc.origin_provider_id, destination_provider_id = oc.destination_provider_id WHERE id = pid;
  UPDATE public.partner_settlements SET provider_id = oc.origin_provider_id WHERE placement_id = pid AND payee = 'p3mi';
  UPDATE public.partner_settlements SET provider_id = oc.destination_provider_id WHERE placement_id = pid AND payee = 'ea';
END $$;

CREATE OR REPLACE FUNCTION public.naya_mark_arrived(_pid uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.placements SET arrived_at = coalesce(arrived_at, now()), status = CASE WHEN status = 'onboarding' THEN 'arrived' ELSE status END
   WHERE id = _pid AND arrived_at IS NULL;
  IF FOUND THEN
    PERFORM public.naya_notify_parties(_pid, ARRAY['employer', 'worker'], 'Worker arrived in Singapore',
      'Both of you can now confirm the first day of work. The six-month protection starts on that day.', NULL);
    PERFORM public.naya_notify_parties(_pid, ARRAY['p3mi'], 'First payout now eligible', 'The worker has arrived. Your first fee half and repaid costs are ready for Naya to approve.', NULL);
    PERFORM public.naya_notify_parties(_pid, ARRAY['ea'], 'Singapore costs now eligible', 'The worker has arrived. The S$1,115 Singapore costs are ready for Naya to approve.', NULL);
  END IF;
  PERFORM public.naya_refresh_placement(_pid);
END $$;

-- ---------------------------------------------------------------- triggers on existing tables
CREATE OR REPLACE FUNCTION public.tg_naya_deposit_paid() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid;
BEGIN
  IF NEW.status = 'paid' THEN
    pid := public.naya_ensure_placement(NEW.job_offer_id);
    IF pid IS NOT NULL THEN
      UPDATE public.collections SET status = 'paid', paid_at = coalesce(NEW.paid_at, now()), reference = coalesce(reference, 'PAY-' || upper(substr(NEW.id::text, 1, 8)))
       WHERE placement_id = pid AND kind = 'deposit' AND status IN ('pending', 'failed');
      IF NOT FOUND AND NOT EXISTS (SELECT 1 FROM public.collections WHERE placement_id = pid AND kind = 'deposit') THEN
        INSERT INTO public.collections(code, placement_id, kind, amount, currency, status, paid_at, reference)
        SELECT 'COL-' || substr(pid::text, 1, 6) || '-D', pid, 'deposit', NEW.amount, p.currency, 'paid', coalesce(NEW.paid_at, now()), 'PAY-' || upper(substr(NEW.id::text, 1, 8))
          FROM public.placements p WHERE p.id = pid;
      END IF;
    END IF;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS naya_deposit_paid ON public.escrow_payments;
CREATE TRIGGER naya_deposit_paid AFTER INSERT OR UPDATE OF status ON public.escrow_payments FOR EACH ROW EXECUTE FUNCTION public.tg_naya_deposit_paid();

CREATE OR REPLACE FUNCTION public.tg_naya_case_linked() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid;
BEGIN
  IF TG_OP = 'INSERT' THEN PERFORM public.naya_link_case(NEW.id); END IF;
  IF NEW.status = 'deployed' AND (TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM 'deployed') THEN
    SELECT id INTO pid FROM public.placements WHERE onboarding_case_id = NEW.id;
    IF pid IS NOT NULL THEN PERFORM public.naya_mark_arrived(pid); END IF;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS naya_case_linked ON public.onboarding_cases;
CREATE TRIGGER naya_case_linked AFTER INSERT OR UPDATE OF status ON public.onboarding_cases FOR EACH ROW EXECUTE FUNCTION public.tg_naya_case_linked();

-- Balance gate: the balance (second 50%) pays the Singapore costs and the EA fee, so the Singapore agency's
-- work starts only once it is paid. Steps 5-9 (index 4+, from the work permit application) wait for it.
-- Step 8 of 9 (index 7: post-arrival medical in Singapore) proves the worker has arrived.
CREATE OR REPLACE FUNCTION public.tg_naya_step_arrival() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid;
BEGIN
  IF NEW.step_index >= 4 AND NEW.confirmed_at IS NOT NULL THEN
    SELECT id INTO pid FROM public.placements WHERE onboarding_case_id = NEW.onboarding_case_id;
    IF pid IS NOT NULL AND auth.uid() IS NOT NULL
       AND EXISTS (SELECT 1 FROM public.collections WHERE placement_id = pid AND kind = 'balance' AND status IN ('pending', 'failed')) THEN
      RAISE EXCEPTION 'The employer has not paid the balance yet. Step 5 (work permit) and later steps open once the balance is paid.';
    END IF;
    IF NEW.step_index = 7 AND pid IS NOT NULL THEN PERFORM public.naya_mark_arrived(pid); END IF;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS naya_step_arrival ON public.onboarding_step_confirmations;
CREATE TRIGGER naya_step_arrival AFTER INSERT OR UPDATE ON public.onboarding_step_confirmations FOR EACH ROW EXECUTE FUNCTION public.tg_naya_step_arrival();

-- The worker app records a declined offer as 'declined'; the original constraint only allowed 'rejected'.
ALTER TABLE public.job_offers DROP CONSTRAINT IF EXISTS job_offers_status_check;
ALTER TABLE public.job_offers ADD CONSTRAINT job_offers_status_check CHECK (status IN ('pending', 'accepted', 'declined', 'rejected', 'expired'));

-- A replacement offer, once accepted, becomes the replacement placement.
CREATE OR REPLACE FUNCTION public.tg_naya_replacement_offer() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; orig public.placements%ROWTYPE; pid uuid; fv public.fee_versions%ROWTYPE;
BEGIN
  IF NEW.status IS NOT DISTINCT FROM OLD.status THEN RETURN NEW; END IF;
  SELECT * INTO cs FROM public.employment_cases WHERE candidate_offer_id = NEW.id;
  IF NOT FOUND THEN RETURN NEW; END IF;
  SELECT * INTO orig FROM public.placements WHERE id = cs.placement_id;
  IF NEW.status = 'declined' THEN
    UPDATE public.case_entries SET cand_status = 'declined' WHERE case_id = cs.id AND kind = 'candidate' AND candidate_worker_id = cs.candidate_worker_id;
    UPDATE public.employment_cases SET candidate_worker_id = NULL, candidate_offer_id = NULL, updated_at = now() WHERE id = cs.id;
    PERFORM public.naya_case_event(cs.id, 'The candidate declined the offer. The employer can offer the job to another candidate on the shortlist, or ask for more.', 'employer');
    PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['employer', 'ea'], 'Candidate declined the offer', 'Choose another candidate on the shortlist, or ask the agency for more.', cs.id);
    RETURN NEW;
  END IF;
  IF NEW.status <> 'accepted' THEN RETURN NEW; END IF;
  SELECT * INTO fv FROM public.fee_versions WHERE id = orig.fee_version_id;
  INSERT INTO public.placements(job_offer_id, worker_id, employer_id, job_id, job_title, origin_provider_id, destination_provider_id, fee_version_id,
      country, currency, type, replaces_placement_id, status, arrived_at, protection_ends_at, replacement_used, worker_name, worker_photo, employer_name, employer_photo)
  SELECT NEW.id, cs.candidate_worker_id, orig.employer_id, orig.job_id, orig.job_title, NULL, orig.destination_provider_id, orig.fee_version_id,
      orig.country, orig.currency, 'replacement', orig.id, 'arrived', now(), NULL, true, w.full_name, w.logo_url, orig.employer_name, orig.employer_photo
    FROM public.workers w WHERE w.id = cs.candidate_worker_id
  RETURNING id INTO pid;
  INSERT INTO public.placement_fee_lines(placement_id, line_key, label, kind, payee, amount, payment, sort)
  VALUES (pid, 'replacement_fee', 'Singapore agency replacement fee (paid from the reserve)', 'fee', 'ea', coalesce(fv.replacement_fee, 0), 'reserve', 1);
  INSERT INTO public.partner_settlements(placement_id, provider_id, payee, component, label, amount, milestone, funded_by)
  VALUES (pid, orig.destination_provider_id, 'ea', 'replacement_fee', 'Replacement fee (from the reserve)', coalesce(fv.replacement_fee, 0), 'start', 'reserve')
  ON CONFLICT DO NOTHING;
  UPDATE public.employment_cases SET replacement_placement_id = pid, updated_at = now() WHERE id = cs.id;
  UPDATE public.case_entries SET cand_status = 'accepted' WHERE case_id = cs.id AND kind = 'candidate' AND candidate_worker_id = cs.candidate_worker_id;
  UPDATE public.applications SET status = 'hired' WHERE id = NEW.application_id;
  PERFORM public.naya_case_event(cs.id, 'The candidate accepted the offer. Free replacement: S$0 to the employer, no new agency or Naya fees. The Singapore agency now transfers her work permit.', 'everyone');
  PERFORM public.naya_notify_parties(pid, ARRAY['employer', 'worker'], 'Offer accepted', 'The Singapore agency is transferring the work permit. You can both confirm the first day once it is issued.', NULL);
  PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['admin', 'ea'], 'Replacement offer accepted', 'Apply for the transfer work permit and get the contract endorsed by the Indonesian Embassy.', cs.id);
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS naya_replacement_offer ON public.job_offers;
CREATE TRIGGER naya_replacement_offer AFTER UPDATE OF status ON public.job_offers FOR EACH ROW EXECUTE FUNCTION public.tg_naya_replacement_offer();

-- ---------------------------------------------------------------- RPCs: money
CREATE OR REPLACE FUNCTION public.naya_pay_balance(_placement uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE col public.collections%ROWTYPE;
BEGIN
  IF public.naya_placement_party(_placement) NOT IN ('employer', 'admin') THEN RAISE EXCEPTION 'Only the employer can pay this balance'; END IF;
  SELECT * INTO col FROM public.collections WHERE placement_id = _placement AND kind = 'balance';
  IF NOT FOUND THEN RAISE EXCEPTION 'No balance is due for this placement'; END IF;
  IF col.status NOT IN ('pending', 'failed') THEN RETURN jsonb_build_object('ok', true, 'already', true); END IF;
  -- The balance is asked for after step 4, just before the Singapore agency starts (step 5).
  IF (SELECT count(*) FROM public.onboarding_step_confirmations s JOIN public.placements p ON p.onboarding_case_id = s.onboarding_case_id
       WHERE p.id = _placement AND s.step_index < 4 AND s.confirmed_at IS NOT NULL) < 4 THEN
    RAISE EXCEPTION 'The balance opens once onboarding steps 1-4 are done';
  END IF;
  UPDATE public.collections SET status = 'paid', paid_at = now(), reference = 'PAY-' || upper(substr(gen_random_uuid()::text, 1, 8)) WHERE id = col.id;
  PERFORM public.naya_refresh_placement(_placement);
  PERFORM public.naya_notify_parties(_placement, ARRAY['finance'], 'Balance received', 'The employer paid the balance. The Singapore agency can start the work permit (step 5).', NULL);
  RETURN jsonb_build_object('ok', true);
END $$;

CREATE OR REPLACE FUNCTION public.naya_confirm_start(_placement uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE party text; p public.placements%ROWTYPE; orig public.placements%ROWTYPE; cs public.employment_cases%ROWTYPE;
BEGIN
  party := public.naya_placement_party(_placement);
  IF party NOT IN ('employer', 'worker') THEN RAISE EXCEPTION 'Only the employer or the worker can confirm the start of work'; END IF;
  SELECT * INTO p FROM public.placements WHERE id = _placement;
  IF p.arrived_at IS NULL THEN RAISE EXCEPTION 'The worker has not arrived yet'; END IF;
  IF p.employment_start_at IS NOT NULL THEN RETURN jsonb_build_object('ok', true, 'started', true); END IF;
  IF p.type = 'replacement' AND NOT coalesce((SELECT (c.transfer_steps->>'permit_issued')::boolean FROM public.employment_cases c WHERE c.replacement_placement_id = _placement LIMIT 1), false) THEN
    RAISE EXCEPTION 'Her new work permit has not been issued yet. The Singapore agency will let you know.';
  END IF;
  IF party = 'employer' THEN UPDATE public.placements SET employer_start_confirmed_at = coalesce(employer_start_confirmed_at, now()) WHERE id = _placement;
  ELSE UPDATE public.placements SET worker_start_confirmed_at = coalesce(worker_start_confirmed_at, now()) WHERE id = _placement; END IF;
  SELECT * INTO p FROM public.placements WHERE id = _placement;
  IF p.employer_start_confirmed_at IS NULL OR p.worker_start_confirmed_at IS NULL THEN
    PERFORM public.naya_notify_parties(_placement, ARRAY[CASE WHEN party = 'employer' THEN 'worker' ELSE 'employer' END],
      'Please confirm the first day of work', 'The other side has confirmed. Your confirmation starts the employment record.', NULL);
    RETURN jsonb_build_object('ok', true, 'started', false);
  END IF;
  IF p.type = 'replacement' THEN
    SELECT * INTO orig FROM public.placements WHERE id = p.replaces_placement_id;
    UPDATE public.placements SET employment_start_at = now(), status = 'employed', protection_ends_at = orig.protection_ends_at WHERE id = _placement;
    UPDATE public.placements SET status = 'replaced', ended_at = coalesce(ended_at, now()) WHERE id = orig.id;
    SELECT * INTO cs FROM public.employment_cases WHERE replacement_placement_id = _placement;
    IF FOUND AND cs.status <> 'closed' THEN
      PERFORM public.naya_case_event(cs.id, 'The replacement worker started work.', 'everyone');
      PERFORM public.naya_try_close_replacement(cs.id);
    END IF;
  ELSE
    UPDATE public.placements SET employment_start_at = now(), status = 'employed',
      protection_ends_at = now() + make_interval(months => coalesce((SELECT protection_months FROM public.fee_versions WHERE id = p.fee_version_id), 6))
     WHERE id = _placement;
  END IF;
  PERFORM public.naya_refresh_placement(_placement);
  PERFORM public.naya_notify_parties(_placement, ARRAY['ea'], 'Worker started work', 'Your first fee half and Singapore costs are ready for Naya to approve.', NULL);
  PERFORM public.naya_notify_parties(_placement, ARRAY['finance'], 'Payouts ready for approval', 'A worker started work. Eligible payouts are waiting in Settlements.', NULL);
  RETURN jsonb_build_object('ok', true, 'started', true);
END $$;

CREATE OR REPLACE FUNCTION public.naya_approve_settlements(_ids uuid[]) RETURNS int
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n int;
BEGIN
  IF NOT public.naya_is_finance() THEN RAISE EXCEPTION 'Only Naya finance can approve payouts'; END IF;
  UPDATE public.partner_settlements SET status = 'approved', approved_by = auth.uid(), approved_at = now() WHERE id = ANY(_ids) AND status = 'eligible';
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n;
END $$;

-- Payouts go out through the payment gateway: one transfer per payee, whose transfer ID (_refs, keyed by provider id
-- or 'naya') is stored on each payout line it covers.
DROP FUNCTION IF EXISTS public.naya_pay_settlements(uuid[]);
CREATE OR REPLACE FUNCTION public.naya_pay_settlements(_ids uuid[], _refs jsonb DEFAULT NULL) RETURNS int
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n int; r record;
BEGIN
  IF NOT public.naya_is_finance() THEN RAISE EXCEPTION 'Only Naya finance can send payouts'; END IF;
  UPDATE public.partner_settlements
     SET status = 'paid', paid_at = now(),
         payout_ref = coalesce(_refs->>coalesce(provider_id::text, 'naya'), 'PO-' || upper(substr(gen_random_uuid()::text, 1, 8)))
   WHERE id = ANY(_ids) AND status = 'approved';
  GET DIAGNOSTICS n = ROW_COUNT;
  FOR r IN SELECT DISTINCT s.provider_id, sp.user_id FROM public.partner_settlements s JOIN public.service_providers sp ON sp.id = s.provider_id WHERE s.id = ANY(_ids) LOOP
    PERFORM public.naya_notify(r.user_id, 'service_provider', 'Payout sent', 'Naya has sent a payout to your account (simulated). See Finance for the details.', '/provider/finance');
  END LOOP;
  RETURN n;
END $$;

-- ---------------------------------------------------------------- RPCs: cases
CREATE OR REPLACE FUNCTION public.naya_report_case(_placement uuid, _reason text, _incident date, _description text, _safety text, _preferred text, _private boolean)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE party text; p public.placements%ROWTYPE; cid uuid; inside boolean; nm text;
BEGIN
  party := public.naya_placement_party(_placement);
  IF party NOT IN ('employer', 'worker', 'admin') THEN RAISE EXCEPTION 'You cannot report on this placement'; END IF;
  IF coalesce(trim(_reason), '') = '' THEN RAISE EXCEPTION 'Please choose a reason'; END IF;
  IF EXISTS (SELECT 1 FROM public.employment_cases WHERE placement_id = _placement AND status <> 'closed') THEN
    RAISE EXCEPTION 'A case is already open for this placement';
  END IF;
  SELECT * INTO p FROM public.placements WHERE id = _placement;
  IF p.status IN ('replaced', 'ended') THEN RAISE EXCEPTION 'This employment has ended. Report on the current placement instead.'; END IF;
  inside := p.employment_start_at IS NOT NULL AND p.protection_ends_at > now();
  INSERT INTO public.employment_cases(placement_id, reported_by, reported_by_role, reason, incident_date, description, safety_status, preferred_outcome, within_protection)
  VALUES (_placement, auth.uid(), party, _reason, _incident, _description, _safety,
          CASE WHEN party = 'worker' THEN 'support' WHEN inside AND NOT p.replacement_used AND NOT p.refund_used THEN coalesce(nullif(_preferred, ''), 'support') ELSE 'support' END, inside)
  RETURNING id INTO cid;
  SELECT coalesce(full_name, '') INTO nm FROM public.profiles WHERE id = auth.uid();
  IF coalesce(trim(_description), '') <> '' THEN
    INSERT INTO public.case_entries(case_id, author_user, author_role, author_name, kind, body, visibility)
    VALUES (cid, auth.uid(), party, nm, 'statement', _description,
            CASE WHEN party = 'worker' AND coalesce(_private, true) THEN 'agencies' WHEN party = 'worker' THEN 'everyone' ELSE 'agencies' END);
  END IF;
  PERFORM public.naya_case_event(cid, 'Case reported by the ' || party || '. ' || CASE WHEN inside THEN 'Inside the protection period.' ELSE 'Outside the protection period: handled as a support case.' END, 'everyone');
  UPDATE public.partner_settlements SET prior_status = status, status = 'on_hold'
   WHERE placement_id = _placement AND component = 'fee_held_half' AND status IN ('held', 'eligible');
  -- Unpaid fee lines freeze while the case is open (released or adjusted when it closes).
  UPDATE public.partner_settlements SET prior_status = status, status = 'on_hold'
   WHERE placement_id = _placement AND component IN ('fee_first_half') AND status IN ('eligible', 'approved') AND payee IN ('ea', 'naya');
  PERFORM public.naya_notify_parties(_placement, ARRAY['admin', 'ea', 'p3mi'], 'New employment case',
    'A case was reported on ' || p.code || '. The Singapore agency is asked to look into it.', cid);
  IF party = 'worker' THEN
    PERFORM public.naya_notify_parties(_placement, ARRAY['employer'], 'Naya support is in touch', 'Naya and your agency are checking in with your worker. We will update you here.', NULL);
  END IF;
  RETURN cid;
END $$;

CREATE OR REPLACE FUNCTION public.naya_add_case_entry(_case uuid, _kind text, _body text, _private boolean DEFAULT true, _file_name text DEFAULT NULL, _file_data text DEFAULT NULL)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; party text; vis text; eid uuid; nm text;
BEGIN
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF NOT FOUND THEN RAISE EXCEPTION 'Case not found'; END IF;
  party := public.naya_placement_party(cs.placement_id);
  IF party IS NULL THEN RAISE EXCEPTION 'You are not part of this case'; END IF;
  IF cs.status = 'closed' THEN RAISE EXCEPTION 'This case is closed'; END IF;
  IF coalesce(trim(_body), '') = '' THEN RAISE EXCEPTION 'Please write something first'; END IF;
  IF party IN ('employer', 'worker') AND _kind <> 'statement' THEN RAISE EXCEPTION 'Only statements can be added here'; END IF;
  IF party = 'worker' AND EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = _case AND kind = 'statement' AND author_role = 'worker') THEN RAISE EXCEPTION 'Your account has already been sent and is locked'; END IF;
  IF party IN ('p3mi', 'ea') AND _kind NOT IN ('finding', 'document') THEN RAISE EXCEPTION 'Agencies add findings or documents'; END IF;
  IF party IN ('p3mi', 'ea') AND EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = _case AND kind = 'finding' AND author_role = party) THEN RAISE EXCEPTION 'Your findings are already on this case'; END IF;
  IF _file_data IS NOT NULL AND party NOT IN ('p3mi', 'ea') THEN RAISE EXCEPTION 'Only agencies can attach files here'; END IF;
  IF length(_file_data) > 2800000 THEN RAISE EXCEPTION 'The file is too large (2 MB at most)'; END IF;
  IF party = 'admin' AND _kind NOT IN ('note', 'summary') THEN RAISE EXCEPTION 'Admin adds notes or a summary'; END IF;
  vis := CASE
    WHEN party = 'worker' THEN CASE WHEN coalesce(_private, true) THEN 'agencies' ELSE 'everyone' END
    WHEN party = 'employer' THEN 'agencies'
    WHEN party IN ('p3mi', 'ea') THEN 'agencies'
    WHEN _kind = 'summary' THEN 'employer'
    ELSE 'admin' END;
  IF party IN ('p3mi', 'ea') THEN SELECT provider_name INTO nm FROM public.service_providers WHERE id IN (SELECT public.naya_my_provider_ids()) LIMIT 1;
  ELSE SELECT full_name INTO nm FROM public.profiles WHERE id = auth.uid(); END IF;
  INSERT INTO public.case_entries(case_id, author_user, author_role, author_name, kind, body, visibility, attachment_name, attachment_data)
  VALUES (_case, auth.uid(), party, nm, _kind, _body, vis, nullif(trim(_file_name), ''), _file_data) RETURNING id INTO eid;
  IF party IN ('p3mi', 'ea') AND cs.status = 'submitted' THEN
    UPDATE public.employment_cases SET status = 'investigating', updated_at = now() WHERE id = _case;
    PERFORM public.naya_case_event(_case, 'The agencies are looking into it.', 'everyone');
  END IF;
  IF party IN ('p3mi', 'ea', 'worker', 'employer') AND cs.status IN ('submitted', 'investigating') AND
     EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = _case AND kind = 'finding' AND author_role = 'ea') AND
     EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = _case AND kind = 'statement' AND author_role = 'worker') AND
     (NOT public.naya_case_needs_p3mi(_case) OR EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = _case AND kind = 'finding' AND author_role = 'p3mi')) THEN
    UPDATE public.employment_cases SET status = 'decision_pending', updated_at = now() WHERE id = _case;
    PERFORM public.naya_case_event(_case, 'Statements and findings are in. Waiting for Naya''s decision.', 'everyone');
  END IF;
  UPDATE public.employment_cases SET awaiting_info = false, updated_at = now() WHERE id = _case AND party IN ('employer', 'worker', 'p3mi', 'ea');
  IF _kind = 'summary' THEN
    PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['employer'], 'Update on your case', _body, _case);
  ELSIF party IN ('p3mi', 'ea') THEN
    PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['admin'], 'Agency findings added', 'New findings on ' || cs.code || '.', _case);
    PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['worker'], 'Tell us what happened', 'You can add your own account to your support case. Only Naya and your agencies will see it.', _case);
  ELSIF party = 'worker' THEN
    PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['admin'], 'Worker added her account', 'New statement on ' || cs.code || '.', _case);
  END IF;
  RETURN eid;
END $$;

CREATE OR REPLACE FUNCTION public.naya_set_case_flag(_case uuid, _flag text, _value boolean) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE;
BEGIN
  IF NOT public.naya_is_ops() THEN RAISE EXCEPTION 'Only Naya operations can change case flags'; END IF;
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF _flag = 'awaiting_info' THEN UPDATE public.employment_cases SET awaiting_info = _value, updated_at = now() WHERE id = _case;
  ELSIF _flag = 'escalated' THEN UPDATE public.employment_cases SET escalated = _value, updated_at = now() WHERE id = _case;
  ELSE RAISE EXCEPTION 'Unknown flag'; END IF;
  PERFORM public.naya_case_event(_case, CASE WHEN _flag = 'escalated' THEN (CASE WHEN _value THEN 'Escalated to the relevant authority.' ELSE 'Escalation removed.' END)
    ELSE (CASE WHEN _value THEN 'Naya asked the parties for more information.' ELSE 'Information received.' END) END, 'agencies');
  IF _flag = 'awaiting_info' AND _value THEN
    PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['employer', 'ea', 'p3mi'], 'More information needed', 'Naya needs more information on ' || cs.code || '.', _case);
  END IF;
END $$;

CREATE OR REPLACE FUNCTION public.naya_decide_case(_case uuid, _resolution text, _note text, _summary text, _exclusion text DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; p public.placements%ROWTYPE; s record; total numeric := 0;
BEGIN
  IF NOT public.naya_is_ops() THEN RAISE EXCEPTION 'Only Naya operations can decide a case. Finance approves money only.'; END IF;
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF NOT FOUND THEN RAISE EXCEPTION 'Case not found'; END IF;
  IF cs.status NOT IN ('submitted', 'investigating', 'decision_pending') OR cs.finance_status = 'pending' THEN RAISE EXCEPTION 'This case has already been decided'; END IF;
  SELECT * INTO p FROM public.placements WHERE id = cs.placement_id;
  IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Please write the reason for the decision'; END IF;
  -- A refund or replacement request is approved or declined, nothing else. Other outcomes are for support cases.
  IF cs.preferred_outcome IN ('refund', 'replacement') AND _resolution NOT IN (cs.preferred_outcome, 'decline') THEN
    RAISE EXCEPTION 'This is a % request: approve it or decline it', cs.preferred_outcome;
  END IF;
  IF cs.preferred_outcome NOT IN ('refund', 'replacement') AND _resolution IN ('refund', 'replacement') THEN
    RAISE EXCEPTION 'No refund or replacement was requested on this case';
  END IF;
  IF _resolution <> 'decline' AND public.naya_case_needs_p3mi(_case)
     AND NOT EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = _case AND kind = 'finding' AND author_role = 'p3mi') THEN
    RAISE EXCEPTION 'Waiting for the Indonesian agency''s records on this case';
  END IF;
  IF _resolution IN ('replacement', 'refund') THEN
    IF NOT cs.within_protection THEN RAISE EXCEPTION 'Outside the protection period: no replacement or refund applies'; END IF;
    IF p.replacement_used OR p.refund_used THEN RAISE EXCEPTION 'This placement has already used its replacement or refund'; END IF;
  END IF;
  UPDATE public.employment_cases SET resolution_type = _resolution, resolution_note = _note, decided_by = auth.uid(), decided_at = now(), updated_at = now() WHERE id = _case;
  IF coalesce(trim(_summary), '') <> '' THEN
    INSERT INTO public.case_entries(case_id, author_user, author_role, author_name, kind, body, visibility)
    VALUES (_case, auth.uid(), 'admin', 'Naya', 'summary', _summary, 'employer');
  END IF;
  IF _resolution = 'decline' THEN
    UPDATE public.employment_cases SET status = 'closed', outcome = 'declined', closed_at = now() WHERE id = _case;
    UPDATE public.partner_settlements SET status = coalesce(prior_status, 'held'), prior_status = NULL WHERE placement_id = p.id AND status = 'on_hold';
    PERFORM public.naya_refresh_placement(p.id);
    PERFORM public.naya_case_event(_case, 'Naya declined the request. Case closed.', 'everyone');
    PERFORM public.naya_notify_parties(p.id, ARRAY['employer', 'worker', 'ea', 'p3mi'], 'Case closed', 'Naya has reviewed ' || cs.code || ' and closed it.', _case);
  ELSIF _resolution = 'refund' THEN
    IF coalesce(trim(_exclusion), '') <> '' THEN
      UPDATE public.employment_cases SET status = 'closed', outcome = 'declined', resolution_note = coalesce(_note, '') || ' No refund: ' || _exclusion, closed_at = now() WHERE id = _case;
      UPDATE public.partner_settlements SET status = coalesce(prior_status, 'held'), prior_status = NULL WHERE placement_id = p.id AND status = 'on_hold';
      PERFORM public.naya_refresh_placement(p.id);
      PERFORM public.naya_case_event(_case, 'No refund applies: ' || _exclusion || '. Case closed.', 'everyone');
      PERFORM public.naya_notify_parties(p.id, ARRAY['employer', 'ea', 'p3mi'], 'Case closed', 'No refund applies on ' || cs.code || '.', _case);
      RETURN jsonb_build_object('ok', true, 'status', 'closed');
    END IF;
    FOR s IN SELECT * FROM public.partner_settlements WHERE placement_id = p.id AND component = 'fee_held_half' LOOP
      INSERT INTO public.financial_adjustments(placement_id, case_id, provider_id, payee, kind, amount, status, note)
      VALUES (p.id, _case, s.provider_id, s.payee, 'refund_share', -s.amount, 'pending', 'Held half returned to the employer');
      total := total + s.amount;
    END LOOP;
    INSERT INTO public.financial_adjustments(placement_id, case_id, payee, kind, amount, status, note, requested_at, due_at)
    SELECT p.id, _case, 'employer', 'refund', total, 'pending', 'Refund of the held halves of the three fees (not from the reserve)', r.at, public.naya_working_days_after(r.at, 14)
      FROM (SELECT CASE WHEN cs.preferred_outcome = 'refund' THEN cs.created_at ELSE now() END AS at) r;
    UPDATE public.employment_cases SET status = 'decision_pending', finance_status = 'pending' WHERE id = _case;
    PERFORM public.naya_case_event(_case, 'Naya decided on a refund. Waiting for finance approval.', 'employer');
    PERFORM public.naya_notify_parties(p.id, ARRAY['finance'], 'Refund awaiting approval', 'Refund of ' || p.currency || ' ' || total || ' on ' || cs.code || '.', _case);
  ELSE
    IF _resolution = 'replacement' THEN UPDATE public.placements SET replacement_used = true WHERE id = p.id; END IF;
    UPDATE public.employment_cases SET status = 'in_progress' WHERE id = _case;
    PERFORM public.naya_case_event(_case, CASE _resolution
      WHEN 'replacement' THEN 'Naya approved a free replacement. The Singapore agency will shortlist helpers already in Singapore, with their biodata.'
      WHEN 'mediation' THEN 'Naya decided on mediation. Employment continues while the agency mediates.'
      WHEN 'transfer' THEN 'Naya approved a transfer to a new employer.'
      WHEN 'termination' THEN 'Naya approved ending the employment, with support for the worker.'
      ELSE 'Decision recorded.' END, 'everyone');
    PERFORM public.naya_notify_parties(p.id, ARRAY['employer', 'worker', 'ea', 'p3mi'], 'Decision on your case',
      CASE WHEN _resolution = 'replacement' THEN 'A free replacement was approved on ' || cs.code || '.' ELSE 'Naya has decided on ' || cs.code || '.' END, _case);
  END IF;
  RETURN jsonb_build_object('ok', true);
END $$;

CREATE OR REPLACE FUNCTION public.naya_finance_approve_refund(_case uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; p public.placements%ROWTYPE; a record; s public.partner_settlements%ROWTYPE; total numeric; ref text;
BEGIN
  IF NOT public.naya_is_finance() THEN RAISE EXCEPTION 'Only Naya finance can approve a refund'; END IF;
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF cs.finance_status IS DISTINCT FROM 'pending' THEN RAISE EXCEPTION 'Nothing is waiting for finance approval on this case'; END IF;
  SELECT * INTO p FROM public.placements WHERE id = cs.placement_id;
  IF p.refund_used THEN RAISE EXCEPTION 'This placement has already been refunded'; END IF;
  FOR a IN SELECT * FROM public.financial_adjustments WHERE case_id = _case AND kind = 'refund_share' AND status = 'pending' LOOP
    SELECT * INTO s FROM public.partner_settlements WHERE placement_id = p.id AND component = 'fee_held_half' AND payee = a.payee LIMIT 1;
    IF s.status = 'paid' THEN
      INSERT INTO public.financial_adjustments(placement_id, case_id, provider_id, payee, kind, amount, status, note, approved_by, approved_at)
      VALUES (p.id, _case, a.provider_id, a.payee, 'recovery', a.amount, 'approved', 'Already paid out: recovered on the next statement', auth.uid(), now());
    ELSE
      UPDATE public.partner_settlements SET status = 'adjusted', adjusted_amount = amount, prior_status = NULL WHERE id = s.id;
    END IF;
    UPDATE public.financial_adjustments SET status = 'processed', approved_by = auth.uid(), approved_at = now() WHERE id = a.id;
  END LOOP;
  ref := 'RF-' || upper(substr(gen_random_uuid()::text, 1, 8));
  UPDATE public.financial_adjustments SET status = 'approved', approved_by = auth.uid(), approved_at = now(), reference = ref
   WHERE case_id = _case AND kind = 'refund' AND status = 'pending' RETURNING amount INTO total;
  UPDATE public.placements SET refund_used = true, status = 'ended', ended_at = now() WHERE id = p.id;
  UPDATE public.employment_cases SET finance_status = 'approved', finance_by = auth.uid(), finance_at = now(), status = 'in_progress', updated_at = now() WHERE id = _case;
  PERFORM public.naya_case_event(_case, 'Finance approved the refund (' || ref || '). Payment is being processed.', 'employer');
  PERFORM public.naya_notify_parties(p.id, ARRAY['employer'], 'Refund approved', 'Your refund ' || ref || ' is being processed (simulated).', _case);
  PERFORM public.naya_notify_parties(p.id, ARRAY['p3mi', 'ea'], 'Refund adjustment', 'The held half of your fee on ' || p.code || ' was returned to the employer.', NULL);
  RETURN jsonb_build_object('ok', true, 'reference', ref, 'amount', total);
END $$;

CREATE OR REPLACE FUNCTION public.naya_finance_return_case(_case uuid, _note text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE;
BEGIN
  IF NOT public.naya_is_finance() THEN RAISE EXCEPTION 'Only Naya finance can return a case'; END IF;
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF cs.finance_status IS DISTINCT FROM 'pending' THEN RAISE EXCEPTION 'Nothing is waiting for finance approval'; END IF;
  UPDATE public.financial_adjustments SET status = 'cancelled' WHERE case_id = _case AND status = 'pending';
  UPDATE public.employment_cases SET finance_status = NULL, resolution_type = NULL, updated_at = now() WHERE id = _case;
  INSERT INTO public.case_entries(case_id, author_user, author_role, author_name, kind, body, visibility)
  VALUES (_case, auth.uid(), 'admin', 'Naya finance', 'note', 'Returned by finance: ' || coalesce(_note, ''), 'admin');
  PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['admin'], 'Refund returned by finance', coalesce(_note, ''), _case);
END $$;

CREATE OR REPLACE FUNCTION public.naya_close_case(_case uuid, _note text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE;
BEGIN
  IF NOT public.naya_is_ops() THEN RAISE EXCEPTION 'Only Naya operations can close a case'; END IF;
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF cs.status <> 'in_progress' THEN RAISE EXCEPTION 'Only a case in progress can be closed'; END IF;
  IF cs.resolution_type IN ('replacement', 'refund') THEN RAISE EXCEPTION 'This case closes on its own when the last step is done'; END IF;
  UPDATE public.employment_cases SET status = 'closed', outcome = 'resolved', closed_at = now(), updated_at = now(),
    resolution_note = coalesce(nullif(_note, ''), resolution_note) WHERE id = _case;
  UPDATE public.partner_settlements SET status = coalesce(prior_status, 'held'), prior_status = NULL WHERE placement_id = cs.placement_id AND status = 'on_hold';
  IF cs.resolution_type IN ('termination', 'transfer') THEN UPDATE public.placements SET status = 'ended', ended_at = coalesce(ended_at, now()) WHERE id = cs.placement_id; END IF;
  PERFORM public.naya_refresh_placement(cs.placement_id);
  PERFORM public.naya_case_event(_case, 'Case closed as resolved.', 'everyone');
  PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['employer', 'worker', 'ea', 'p3mi'], 'Case closed', cs.code || ' is closed as resolved.', _case);
END $$;

CREATE OR REPLACE FUNCTION public.naya_propose_candidate(_case uuid, _worker uuid, _note text) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; party text; eid uuid; nm text; wn text;
BEGIN
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  party := public.naya_placement_party(cs.placement_id);
  IF party NOT IN ('p3mi', 'ea') THEN RAISE EXCEPTION 'Only the assigned agencies can propose candidates'; END IF;
  IF cs.resolution_type IS DISTINCT FROM 'replacement' OR cs.status <> 'in_progress' THEN RAISE EXCEPTION 'Candidates can be proposed once a replacement is approved'; END IF;
  IF EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = _case AND kind = 'candidate' AND candidate_worker_id = _worker) THEN RAISE EXCEPTION 'Already proposed'; END IF;
  SELECT provider_name INTO nm FROM public.service_providers WHERE id IN (SELECT public.naya_my_provider_ids()) LIMIT 1;
  SELECT full_name INTO wn FROM public.workers WHERE id = _worker;
  IF cs.replacement_placement_id IS NOT NULL THEN RAISE EXCEPTION 'A replacement has already accepted'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.naya_transfer_candidates(_case) t WHERE t.id = _worker) THEN RAISE EXCEPTION 'Only available helpers already in Singapore can be proposed'; END IF;
  INSERT INTO public.case_entries(case_id, author_user, author_role, author_name, kind, body, visibility, candidate_worker_id, cand_status)
  VALUES (_case, auth.uid(), party, nm, 'candidate', coalesce(nullif(_note, ''), 'Proposed as a replacement'), 'employer', _worker, 'shortlisted') RETURNING id INTO eid;
  PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['employer'], 'New candidate on your shortlist', wn || '''s biodata is ready. Review it, ask for an interview, or offer her the job.', _case);
  RETURN eid;
END $$;

CREATE OR REPLACE FUNCTION public.naya_pick_candidate(_case uuid, _worker uuid) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; p public.placements%ROWTYPE; app uuid; offer uuid; emp record; wn text; u uuid;
BEGIN
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF public.naya_placement_party(cs.placement_id) <> 'employer' THEN RAISE EXCEPTION 'Only the employer can choose the replacement'; END IF;
  IF cs.resolution_type IS DISTINCT FROM 'replacement' OR cs.status <> 'in_progress' THEN RAISE EXCEPTION 'No replacement is open on this case'; END IF;
  IF cs.candidate_offer_id IS NOT NULL THEN RAISE EXCEPTION 'An offer is already with a candidate'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = _case AND kind = 'candidate' AND candidate_worker_id = _worker) THEN RAISE EXCEPTION 'That candidate was not proposed'; END IF;
  IF EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = _case AND kind = 'candidate' AND candidate_worker_id = _worker AND cand_status IN ('not_suitable', 'declined')) THEN
    RAISE EXCEPTION 'This candidate is no longer on the shortlist';
  END IF;
  SELECT * INTO p FROM public.placements WHERE id = cs.placement_id;
  SELECT company_name, full_name, city, country INTO emp FROM public.employers WHERE id = p.employer_id;
  SELECT full_name, user_id INTO wn, u FROM public.workers WHERE id = _worker;
  INSERT INTO public.applications(worker_id, job_id, status, applied_at, updated_at) VALUES (_worker, p.job_id, 'offered', now(), now()) RETURNING id INTO app;
  INSERT INTO public.job_offers(application_id, status, offered_at, expires_at, letter)
  VALUES (app, 'pending', now(), now() + interval '7 days', jsonb_build_object(
    'jobTitle', p.job_title, 'employmentType', 'Full-time, live-in', 'workLocation', coalesce(emp.city, '') || ', ' || coalesce(emp.country, ''),
    'startDate', 'Transfer within Singapore, as agreed with the agency', 'workingHours', '10 hours per day with rest breaks',
    'managerLine', 'Reports to ' || coalesce(emp.full_name, 'the employer'), 'salary', coalesce((SELECT o.letter->>'salary' FROM public.job_offers o WHERE o.id = p.job_offer_id), 'Same as the original job'), 'payFrequency', 'Monthly, by the 7th',
    'contract', '24 months', 'offDays', '4 rest days per month', 'benefitsStart', 'From the first day of work', 'expiry', '7 days from issue',
    'signerName', coalesce(emp.full_name, 'Employer'), 'signerTitle', 'Employer', 'replacementFor', p.code)) RETURNING id INTO offer;
  UPDATE public.employment_cases SET candidate_worker_id = _worker, candidate_offer_id = offer, updated_at = now() WHERE id = _case;
  UPDATE public.case_entries SET cand_status = 'offered' WHERE case_id = _case AND kind = 'candidate' AND candidate_worker_id = _worker;
  PERFORM public.naya_case_event(_case, 'The employer offered the job to ' || wn || '. She decides whether to accept.', 'employer');
  PERFORM public.naya_notify(u, 'worker', 'New job offer', coalesce(emp.company_name, 'An employer') || ' has sent you an offer through your agency.', '/worker/offer/' || offer);
  PERFORM public.naya_notify_parties(p.id, ARRAY['ea'], 'Employer offered the job', wn || ' has received the offer and decides whether to accept.', _case);
  RETURN offer;
END $$;

-- Shortlist actions. Employer: ask for an interview, turn a candidate down (with a reason), ask for more candidates.
-- Singapore agency: set the interview time. Offering the job is naya_pick_candidate; the candidate then accepts or declines.
CREATE OR REPLACE FUNCTION public.naya_candidate_action(_case uuid, _worker uuid, _action text, _note text DEFAULT NULL, _at timestamptz DEFAULT NULL, _mode text DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; party text; e public.case_entries%ROWTYPE; wn text;
BEGIN
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF NOT FOUND THEN RAISE EXCEPTION 'Case not found'; END IF;
  party := public.naya_placement_party(cs.placement_id);
  IF cs.resolution_type IS DISTINCT FROM 'replacement' OR cs.status <> 'in_progress' OR cs.replacement_placement_id IS NOT NULL THEN
    RAISE EXCEPTION 'The shortlist is closed';
  END IF;
  SELECT * INTO e FROM public.case_entries WHERE case_id = _case AND kind = 'candidate' AND candidate_worker_id = _worker;
  IF NOT FOUND THEN RAISE EXCEPTION 'That candidate is not on the shortlist'; END IF;
  SELECT full_name INTO wn FROM public.workers WHERE id = _worker;
  IF _action = 'interview' THEN
    IF party <> 'employer' THEN RAISE EXCEPTION 'Only the employer can ask for an interview'; END IF;
    IF coalesce(e.cand_status, 'shortlisted') <> 'shortlisted' THEN RAISE EXCEPTION 'An interview can be asked for a shortlisted candidate'; END IF;
    UPDATE public.case_entries SET cand_status = 'interview_requested', cand_reason = nullif(trim(coalesce(_note, '')), '') WHERE id = e.id;
    PERFORM public.naya_case_event(_case, 'The employer asked to interview ' || wn || '.', 'employer');
    PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['ea'], 'Interview requested', 'The employer would like to interview ' || wn || '. Please set a time.', _case);
    INSERT INTO public.notifications(user_id, recipient_type, category, read, title, body, link)
      SELECT w.user_id, 'worker', 'interview', false, 'Interview request: replacement job', 'A family in Singapore would like to interview you for a free-replacement job. Your Singapore agency will confirm the time with you.', '/worker/notifications' FROM public.workers w WHERE w.id = _worker AND w.user_id IS NOT NULL;
  ELSIF _action = 'schedule' THEN
    IF party <> 'ea' THEN RAISE EXCEPTION 'Only the Singapore agency sets interview times'; END IF;
    IF _at IS NULL OR _mode NOT IN ('video', 'in_person') THEN RAISE EXCEPTION 'Choose a date, a time and how the interview happens'; END IF;
    IF coalesce(e.cand_status, 'shortlisted') NOT IN ('interview_requested', 'interview_set') THEN RAISE EXCEPTION 'The employer has not asked to interview this candidate'; END IF;
    UPDATE public.case_entries SET cand_status = 'interview_set', interview_at = _at, interview_mode = _mode WHERE id = e.id;
    PERFORM public.naya_case_event(_case, 'Interview with ' || wn || ' set for ' || to_char(_at AT TIME ZONE 'Asia/Singapore', 'DD Mon YYYY, HH12:MI AM') || ' (' || CASE WHEN _mode = 'video' THEN 'video call' ELSE 'at the agency' END || ').', 'employer');
    PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['employer'], 'Interview time set', 'Your interview with ' || wn || ' is on ' || to_char(_at AT TIME ZONE 'Asia/Singapore', 'DD Mon, HH12:MI AM') || '.', _case);
    INSERT INTO public.notifications(user_id, recipient_type, category, read, title, body, link)
      SELECT w.user_id, 'worker', 'interview', false, 'Interview time confirmed', 'Your interview for the replacement job is on ' || to_char(_at AT TIME ZONE 'Asia/Singapore', 'DD Mon, HH12:MI AM') || ' (' || CASE WHEN _mode = 'video' THEN 'video call' ELSE 'at the agency' END || ').', '/worker/notifications' FROM public.workers w WHERE w.id = _worker AND w.user_id IS NOT NULL;
  ELSIF _action = 'not_suitable' THEN
    IF party <> 'employer' THEN RAISE EXCEPTION 'Only the employer can turn a candidate down'; END IF;
    IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Please give a reason, so the agency can find a better match'; END IF;
    IF coalesce(e.cand_status, 'shortlisted') NOT IN ('shortlisted', 'interview_requested', 'interview_set') THEN RAISE EXCEPTION 'This candidate can no longer be turned down here'; END IF;
    UPDATE public.case_entries SET cand_status = 'not_suitable', cand_reason = trim(_note) WHERE id = e.id;
    PERFORM public.naya_case_event(_case, 'The employer found ' || wn || ' not suitable: ' || trim(_note), 'employer');
    PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['ea'], 'Candidate not suitable', wn || ': ' || trim(_note), _case);
  ELSE
    RAISE EXCEPTION 'Unknown action';
  END IF;
  RETURN jsonb_build_object('ok', true);
END $$;

CREATE OR REPLACE FUNCTION public.naya_request_more_candidates(_case uuid, _note text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE;
BEGIN
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF public.naya_placement_party(cs.placement_id) <> 'employer' THEN RAISE EXCEPTION 'Only the employer can ask for more candidates'; END IF;
  IF cs.resolution_type IS DISTINCT FROM 'replacement' OR cs.status <> 'in_progress' OR cs.replacement_placement_id IS NOT NULL THEN RAISE EXCEPTION 'The shortlist is closed'; END IF;
  PERFORM public.naya_case_event(_case, 'The employer asked for more candidates' || coalesce(': ' || nullif(trim(_note), ''), '.'), 'employer');
  PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['ea'], 'More candidates requested', coalesce(nullif(trim(_note), ''), 'The employer would like to see more candidates.'), _case);
  RETURN jsonb_build_object('ok', true);
END $$;

-- Transfer paperwork for the replacement helper (Singapore agency): apply for the work permit (MOM), get the contract
-- endorsed by the Indonesian Embassy, and have the new work permit issued. The first day can be confirmed after that.
CREATE OR REPLACE FUNCTION public.naya_set_transfer_step(_case uuid, _key text, _done boolean) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; st jsonb; label text;
BEGIN
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF public.naya_placement_party(cs.placement_id) <> 'ea' THEN RAISE EXCEPTION 'Only the Singapore agency handles the transfer paperwork'; END IF;
  IF cs.replacement_placement_id IS NULL THEN RAISE EXCEPTION 'The candidate has not accepted the offer yet'; END IF;
  IF _key NOT IN ('permit_applied', 'embassy_contract', 'permit_issued') THEN RAISE EXCEPTION 'Unknown step'; END IF;
  IF EXISTS (SELECT 1 FROM public.placements WHERE id = cs.replacement_placement_id AND employment_start_at IS NOT NULL) THEN RAISE EXCEPTION 'She has already started work'; END IF;
  st := cs.transfer_steps || jsonb_build_object(_key, _done);
  IF _done AND _key = 'permit_issued' AND NOT (coalesce((st->>'permit_applied')::boolean, false) AND coalesce((st->>'embassy_contract')::boolean, false)) THEN
    RAISE EXCEPTION 'Apply for the work permit and get the contract endorsed first';
  END IF;
  IF NOT _done AND _key <> 'permit_issued' THEN st := st || jsonb_build_object('permit_issued', false); END IF;
  UPDATE public.employment_cases SET transfer_steps = st, updated_at = now() WHERE id = _case;
  label := CASE _key WHEN 'permit_applied' THEN 'Work permit application submitted to MOM' WHEN 'embassy_contract' THEN 'Employment contract endorsed by the Indonesian Embassy' ELSE 'New work permit issued' END;
  IF _done THEN
    PERFORM public.naya_case_event(_case, label || '.', 'employer');
    IF _key = 'permit_issued' THEN
      PERFORM public.naya_notify_parties(cs.replacement_placement_id, ARRAY['employer', 'worker'], 'Work permit issued', 'You can both confirm the first day of work once she starts.', NULL);
    END IF;
  END IF;
  RETURN jsonb_build_object('ok', true, 'steps', st);
END $$;

-- ---------------------------------------------------------------- statements (replaces the 40/40/20 rule)
CREATE OR REPLACE FUNCTION public.compute_partner_statement(_provider_id uuid, _month date)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_sp public.service_providers%ROWTYPE; v_start timestamptz; v_end timestamptz;
  v_gross numeric := 0; v_earn numeric := 0; v_fee numeric := 0; v_rate numeric := 0; v_currency text := 'SGD';
  v_activity jsonb := '[]'::jsonb; v_held numeric := 0; v_adj numeric := 0; v_prev numeric := 0; v_out numeric := 0; v_fee_cur text := NULL; n int := 0;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Forbidden'; END IF;
  SELECT * INTO v_sp FROM public.service_providers WHERE id = _provider_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Unknown partner'; END IF;
  v_start := (_month::timestamp AT TIME ZONE 'Asia/Jakarta');
  v_end := ((_month + interval '1 month')::timestamp AT TIME ZONE 'Asia/Jakarta');

  IF v_sp.provider_type = 'loan' THEN
    v_currency := 'IDR';
    SELECT coalesce(jsonb_agg(jsonb_build_object('label', 'Successful disbursement', 'detail', 'Loan application ' || left(la.id::text, 8),
             'date', la.disbursed_at, 'amount', la.amount) ORDER BY la.disbursed_at), '[]'::jsonb), coalesce(sum(la.amount), 0)
      INTO v_activity, v_gross
      FROM public.loan_applications la JOIN public.loan_services ls ON ls.id = la.loan_service_id
     WHERE ls.loan_provider_id = _provider_id AND la.status IN ('disbursed', 'paid_off') AND la.disbursed_at >= v_start AND la.disbursed_at < v_end;
    v_earn := v_gross; v_rate := 5; v_fee := round(v_gross * 0.05, 2);
  ELSIF v_sp.provider_type = 'remittance' THEN
    SELECT coalesce(jsonb_agg(jsonb_build_object('label', 'Successful remittance', 'detail', coalesce(rc.recipient_name, 'Recipient') || ' · ' || coalesce(rc.recipient_bank, ''),
             'date', coalesce(rc.decided_at, rc.created_at), 'amount', rc.amount) ORDER BY coalesce(rc.decided_at, rc.created_at)), '[]'::jsonb), coalesce(sum(rc.amount), 0)
      INTO v_activity, v_gross
      FROM public.remittance_cases rc
     WHERE rc.remittance_provider_id = _provider_id AND rc.status IN ('completed', 'successful', 'success')
       AND coalesce(rc.decided_at, rc.created_at) >= v_start AND coalesce(rc.decided_at, rc.created_at) < v_end;
    v_earn := v_gross; v_rate := 5; v_fee := round(v_gross * 0.05, 2);
  ELSIF v_sp.provider_type = 'insurance' THEN
    -- Shield premiums received; Naya's share is US$15 per policy (Business Model s.5).
    SELECT coalesce(jsonb_agg(jsonb_build_object('label', 'Naya Shield premium', 'detail', p.code || ' · ' || coalesce(w.full_name, ''),
             'date', s.paid_at, 'amount', s.amount) ORDER BY s.paid_at), '[]'::jsonb), coalesce(sum(s.amount), 0), count(*)
      INTO v_activity, v_gross, n
      FROM public.partner_settlements s JOIN public.placements p ON p.id = s.placement_id LEFT JOIN public.workers w ON w.id = p.worker_id
     WHERE s.provider_id = _provider_id AND s.component = 'shield' AND s.status = 'paid' AND s.paid_at >= v_start AND s.paid_at < v_end;
    v_earn := v_gross; v_fee := 15 * n; v_fee_cur := 'USD'; v_rate := 0;
  ELSIF v_sp.provider_type = 'manpower' THEN
    -- Only this agency's own placements: fixed fees, no commission (Business Model s.5).
    SELECT coalesce(jsonb_agg(x.j ORDER BY x.d), '[]'::jsonb), coalesce(sum(x.amt), 0) INTO v_activity, v_earn FROM (
      SELECT s.paid_at d, s.amount amt, jsonb_build_object('label', s.label, 'detail', p.code || ' · ' || coalesce(w.full_name, '') || ' · ' || s.payout_ref, 'date', s.paid_at, 'amount', s.amount) j
        FROM public.partner_settlements s JOIN public.placements p ON p.id = s.placement_id LEFT JOIN public.workers w ON w.id = p.worker_id
       WHERE s.provider_id = _provider_id AND s.status = 'paid' AND s.paid_at >= v_start AND s.paid_at < v_end) x;
    SELECT coalesce(sum(a.amount), 0) INTO v_adj FROM public.financial_adjustments a
     WHERE a.provider_id = _provider_id AND a.status IN ('processed', 'approved') AND a.kind IN ('refund_share', 'recovery') AND a.approved_at >= v_start AND a.approved_at < v_end;
    SELECT v_activity || coalesce(jsonb_agg(jsonb_build_object('label', CASE a.kind WHEN 'recovery' THEN 'Recovery (already paid)' ELSE 'Refund adjustment' END,
             'detail', p.code || ' · held half returned to the employer', 'date', a.approved_at, 'amount', a.amount) ORDER BY a.approved_at), '[]'::jsonb)
      INTO v_activity FROM public.financial_adjustments a JOIN public.placements p ON p.id = a.placement_id
     WHERE a.provider_id = _provider_id AND a.status IN ('processed', 'approved') AND a.kind IN ('refund_share', 'recovery') AND a.approved_at >= v_start AND a.approved_at < v_end;
    SELECT coalesce(sum(amount), 0) INTO v_held FROM public.partner_settlements
     WHERE provider_id = _provider_id AND status IN ('held', 'on_hold') AND created_at < v_end;
    SELECT coalesce(sum(amount), 0) INTO v_prev FROM public.partner_settlements
     WHERE provider_id = _provider_id AND eligible_at < v_start AND (paid_at IS NULL OR paid_at >= v_start) AND status <> 'adjusted';
    SELECT coalesce(sum(amount), 0) INTO v_out FROM public.partner_settlements
     WHERE provider_id = _provider_id AND eligible_at < v_end AND (paid_at IS NULL OR paid_at >= v_end) AND status <> 'adjusted';
    v_out := v_out + coalesce((SELECT sum(amount) FROM public.financial_adjustments WHERE provider_id = _provider_id AND kind = 'recovery' AND approved_at < v_end), 0);
    SELECT coalesce(sum(s.amount), 0) INTO v_gross FROM public.partner_settlements s WHERE s.provider_id = _provider_id AND s.created_at < v_end;
    v_fee := 0; v_rate := 0;
  ELSE
    RAISE EXCEPTION 'No statement rule for partner type %', v_sp.provider_type;
  END IF;

  RETURN jsonb_build_object('providerId', _provider_id, 'providerName', v_sp.provider_name, 'providerType', v_sp.provider_type,
    'periodMonth', _month, 'currency', v_currency, 'activity', v_activity, 'grossAmount', v_gross, 'partnerEarnings', v_earn,
    'nayaFee', v_fee, 'nayaFeeRate', v_rate, 'nayaFeeCurrency', v_fee_cur, 'heldAmount', v_held, 'adjustments', v_adj,
    'previousBalance', v_prev, 'outstandingBalance', v_out);
END $$;

CREATE OR REPLACE FUNCTION public.issue_partner_statement(_provider_id uuid, _month date)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v jsonb; v_id uuid;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Forbidden'; END IF;
  v := public.compute_partner_statement(_provider_id, _month);
  INSERT INTO public.partner_statements (provider_id, period_month, provider_type, currency, activity, gross_amount, partner_earnings, naya_fee, naya_fee_rate,
      issued_by, held_amount, adjustments, previous_balance, outstanding_balance, naya_fee_currency)
  VALUES (_provider_id, _month, v->>'providerType', v->>'currency', v->'activity', (v->>'grossAmount')::numeric, (v->>'partnerEarnings')::numeric,
      (v->>'nayaFee')::numeric, (v->>'nayaFeeRate')::numeric, auth.uid(), (v->>'heldAmount')::numeric, (v->>'adjustments')::numeric,
      (v->>'previousBalance')::numeric, (v->>'outstandingBalance')::numeric, v->>'nayaFeeCurrency')
  ON CONFLICT (provider_id, period_month) DO UPDATE SET provider_type = excluded.provider_type, currency = excluded.currency, activity = excluded.activity,
      gross_amount = excluded.gross_amount, partner_earnings = excluded.partner_earnings, naya_fee = excluded.naya_fee, naya_fee_rate = excluded.naya_fee_rate,
      held_amount = excluded.held_amount, adjustments = excluded.adjustments, previous_balance = excluded.previous_balance,
      outstanding_balance = excluded.outstanding_balance, naya_fee_currency = excluded.naya_fee_currency,
      issued_by = excluded.issued_by, issued_at = now(), updated_at = now()
  RETURNING id INTO v_id;
  RETURN v_id;
END $$;


-- ---------------------------------------------------------------- Business Model V2 amendments (QA round)
-- Does this case need the Indonesian agency's records before a decision? (approved rule: refund requests,
-- anything the worker reports, and a medically unfit worker)
CREATE OR REPLACE FUNCTION public.naya_case_needs_p3mi(_case uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT c.preferred_outcome = 'refund' OR c.reported_by_role = 'worker' OR c.reason = 'Worker medically unfit'
    FROM public.employment_cases c WHERE c.id = _case
$$;

-- Close a replacement case once the new worker has started AND the original worker's matters are settled.
CREATE OR REPLACE FUNCTION public.naya_try_close_replacement(_case uuid) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; started boolean;
BEGIN
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF NOT FOUND OR cs.status = 'closed' OR cs.resolution_type IS DISTINCT FROM 'replacement' THEN RETURN false; END IF;
  started := EXISTS (SELECT 1 FROM public.placements WHERE id = cs.replacement_placement_id AND employment_start_at IS NOT NULL);
  IF NOT started OR NOT (coalesce((cs.original_checklist->>'final_salary')::boolean, false)
      AND coalesce((cs.original_checklist->>'welfare_housing')::boolean, false)
      AND coalesce((cs.original_checklist->>'transfer_or_home')::boolean, false)) THEN
    RETURN false;
  END IF;
  UPDATE public.employment_cases SET status = 'closed', outcome = 'resolved', closed_at = now(), updated_at = now() WHERE id = _case;
  -- Held halves go back to waiting for the ORIGINAL month-six date (approved decision 2).
  UPDATE public.partner_settlements SET status = coalesce(prior_status, 'held'), prior_status = NULL WHERE placement_id = cs.placement_id AND status = 'on_hold';
  PERFORM public.naya_refresh_placement(cs.placement_id);
  PERFORM public.naya_case_event(_case, 'New worker started and the original worker''s matters are settled. Case closed.', 'everyone');
  PERFORM public.naya_notify_parties(cs.placement_id, ARRAY['employer', 'admin', 'ea', 'p3mi'], 'Case closed', cs.code || ' is closed as resolved.', _case);
  RETURN true;
END $$;

-- Operations ticks off the original worker's checklist (final salary, welfare and housing, transfer or going home).
CREATE OR REPLACE FUNCTION public.naya_set_case_check(_case uuid, _key text, _done boolean) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; closed boolean;
BEGIN
  IF NOT public.naya_is_ops() THEN RAISE EXCEPTION 'Only Naya operations can update the checklist'; END IF;
  IF _key NOT IN ('final_salary', 'welfare_housing', 'transfer_or_home') THEN RAISE EXCEPTION 'Unknown checklist item'; END IF;
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  IF cs.status = 'closed' THEN RAISE EXCEPTION 'This case is closed'; END IF;
  IF cs.resolution_type IS DISTINCT FROM 'replacement' THEN RAISE EXCEPTION 'The checklist is for replacement cases'; END IF;
  UPDATE public.employment_cases SET original_checklist = original_checklist || jsonb_build_object(_key, _done), updated_at = now() WHERE id = _case;
  closed := public.naya_try_close_replacement(_case);
  RETURN jsonb_build_object('ok', true, 'closed', closed);
END $$;

-- Finance sends the approved refund (or records that the payment failed; a failed payment can be retried).
CREATE OR REPLACE FUNCTION public.naya_finance_pay_refund(_case uuid, _failed boolean DEFAULT false, _reason text DEFAULT NULL) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cs public.employment_cases%ROWTYPE; a public.financial_adjustments%ROWTYPE;
BEGIN
  IF NOT public.naya_is_finance() THEN RAISE EXCEPTION 'Only Naya finance can send a refund'; END IF;
  SELECT * INTO cs FROM public.employment_cases WHERE id = _case;
  SELECT * INTO a FROM public.financial_adjustments WHERE case_id = _case AND kind = 'refund' AND status <> 'cancelled' LIMIT 1;
  IF NOT FOUND THEN RAISE EXCEPTION 'No refund on this case'; END IF;
  IF a.status = 'processed' THEN RAISE EXCEPTION 'This refund has already been paid (%).', a.reference; END IF;
  IF a.status NOT IN ('approved', 'failed') THEN RAISE EXCEPTION 'Approve the refund before sending it'; END IF;
  IF _failed THEN
    UPDATE public.financial_adjustments SET status = 'failed', failed_at = now(), failure_reason = coalesce(nullif(trim(_reason), ''), 'Bank rejected the transfer') WHERE id = a.id;
    PERFORM public.naya_case_event(_case, 'The refund payment failed. Naya finance will retry.', 'admin');
    RETURN jsonb_build_object('ok', true, 'status', 'failed');
  END IF;
  UPDATE public.financial_adjustments SET status = 'processed', paid_at = now(), failed_at = NULL, failure_reason = NULL WHERE id = a.id;
  UPDATE public.collections SET refunded_amount = refunded_amount + a.amount, status = 'partially_refunded' WHERE placement_id = a.placement_id AND kind = 'deposit';
  UPDATE public.partner_settlements SET status = coalesce(prior_status, 'held'), prior_status = NULL WHERE placement_id = a.placement_id AND status = 'on_hold';
  PERFORM public.naya_refresh_placement(a.placement_id);
  UPDATE public.employment_cases SET status = 'closed', outcome = 'resolved', closed_at = now(), updated_at = now() WHERE id = _case;
  PERFORM public.naya_case_event(_case, 'Refund ' || a.reference || ' paid. Case closed.', 'everyone');
  PERFORM public.naya_notify_parties(a.placement_id, ARRAY['employer'], 'Refund paid', 'Your refund ' || a.reference || ' has been paid (simulated).', _case);
  PERFORM public.naya_notify_parties(a.placement_id, ARRAY['admin'], 'Refund paid', cs.code || ' is closed.', _case);
  RETURN jsonb_build_object('ok', true, 'status', 'completed', 'reference', a.reference);
END $$;

-- The Singapore agency claims a cost it actually paid, with a receipt. Finance approves, then pays.
--   normal placement: Singapore processing costs, up to the S$1,115 in the bill (paid by the employer's balance)
--   replacement placement: other replacement processing costs, paid from the replacement reserve
CREATE OR REPLACE FUNCTION public.naya_claim_costs(_placement uuid, _amount numeric, _note text, _file_name text DEFAULT NULL, _file_data text DEFAULT NULL) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.placements%ROWTYPE; budget numeric; used numeric; sid uuid;
BEGIN
  IF public.naya_placement_party(_placement) <> 'ea' THEN RAISE EXCEPTION 'Only the Singapore agency can claim costs'; END IF;
  IF coalesce(_amount, 0) <= 0 THEN RAISE EXCEPTION 'Enter the amount you paid'; END IF;
  IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Say what the cost was for'; END IF;
  IF length(_file_data) > 2800000 THEN RAISE EXCEPTION 'The file is too large (2 MB at most)'; END IF;
  SELECT * INTO p FROM public.placements WHERE id = _placement;
  IF p.type = 'replacement' THEN
    INSERT INTO public.partner_settlements(placement_id, provider_id, payee, component, label, amount, milestone, status, eligible_at, funded_by, claim_note, attachment_name, attachment_data)
    VALUES (_placement, p.destination_provider_id, 'ea', 'replacement_costs', 'Replacement processing cost', round(_amount, 2), 'claim', 'eligible', now(), 'reserve', trim(_note), nullif(trim(_file_name), ''), _file_data)
    RETURNING id INTO sid;
  ELSE
    RAISE EXCEPTION 'The Singapore costs (S$1,115) are repaid in full when the worker arrives; no claim is needed';
    IF EXISTS (SELECT 1 FROM public.collections WHERE placement_id = _placement AND kind = 'balance' AND status IN ('pending', 'failed')) THEN
      RAISE EXCEPTION 'Claims open once the employer has paid the balance';
    END IF;
    SELECT coalesce(sum(amount), 0) INTO budget FROM public.placement_fee_lines WHERE placement_id = _placement AND payee = 'ea' AND kind = 'cost';
    SELECT coalesce(sum(amount), 0) INTO used FROM public.partner_settlements WHERE placement_id = _placement AND component = 'costs_claim';
    IF used + _amount > budget THEN RAISE EXCEPTION 'That is more than the S$% left of the Singapore costs in the bill', budget - used; END IF;
    INSERT INTO public.partner_settlements(placement_id, provider_id, payee, component, label, amount, milestone, status, eligible_at, claim_note, attachment_name, attachment_data)
    VALUES (_placement, p.destination_provider_id, 'ea', 'costs_claim', 'Singapore processing cost', round(_amount, 2), 'claim', 'eligible', now(), trim(_note), nullif(trim(_file_name), ''), _file_data)
    RETURNING id INTO sid;
  END IF;
  PERFORM public.naya_notify_parties(_placement, ARRAY['finance'], 'Cost claim to approve', 'The Singapore agency claimed ' || p.currency || ' ' || round(_amount, 2) || ' on ' || p.code || '.', NULL);
  RETURN sid;
END $$;


-- Placements the Singapore agency can claim costs on, with what is left of the Singapore costs in the bill.
CREATE OR REPLACE FUNCTION public.naya_claimable_placements()
RETURNS TABLE(id uuid, code text, worker_name text, employer_name text, type text, budget numeric, claimed numeric, balance_paid boolean, open_case text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.code, p.worker_name, p.employer_name, p.type,
         CASE WHEN p.type = 'replacement' THEN NULL ELSE (SELECT coalesce(sum(l.amount), 0) FROM public.placement_fee_lines l WHERE l.placement_id = p.id AND l.payee = 'ea' AND l.kind = 'cost') END,
         (SELECT coalesce(sum(s.amount), 0) FROM public.partner_settlements s WHERE s.placement_id = p.id AND s.component IN ('costs_claim', 'replacement_costs')),
         NOT EXISTS (SELECT 1 FROM public.collections c WHERE c.placement_id = p.id AND c.kind = 'balance' AND c.status IN ('pending', 'failed')),
         (SELECT c.code FROM public.employment_cases c WHERE c.replacement_placement_id = p.id LIMIT 1)
    FROM public.placements p
   WHERE p.destination_provider_id IN (SELECT public.naya_my_provider_ids()) AND p.status NOT IN ('ended', 'replaced')
   ORDER BY p.created_at DESC
$$;

-- Replacement reserve: contributions (S$200 per paid deposit), committed and paid expenses, available balance.
-- Expenses count as committed from the moment they exist and move to paid when sent, so nothing is deducted twice.
CREATE OR REPLACE FUNCTION public.naya_reserve_summary() RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH contrib AS (
    SELECT coalesce(sum(l.amount), 0) v FROM public.placement_fee_lines l
     WHERE l.payee = 'reserve' AND EXISTS (SELECT 1 FROM public.collections c WHERE c.placement_id = l.placement_id AND c.kind = 'deposit' AND c.status IN ('paid', 'partially_refunded', 'fully_refunded'))
  ), spent AS (
    SELECT coalesce(sum(amount) FILTER (WHERE status IN ('held', 'eligible', 'approved', 'on_hold')), 0) committed,
           coalesce(sum(amount) FILTER (WHERE status = 'paid'), 0) paid
      FROM public.partner_settlements WHERE funded_by = 'reserve'
  )
  SELECT CASE WHEN public.naya_is_admin() THEN jsonb_build_object('contributions', contrib.v, 'committed', spent.committed, 'paid', spent.paid,
           'available', contrib.v - spent.committed - spent.paid) END
    FROM contrib, spent
$$;

CREATE OR REPLACE FUNCTION public.naya_reserve_ledger()
RETURNS TABLE(at timestamptz, placement_code text, entry text, label text, amount numeric, status text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT * FROM (
    SELECT c.paid_at, p.code, 'contribution', 'Reserve share of the deposit', l.amount, 'received'
      FROM public.placement_fee_lines l JOIN public.placements p ON p.id = l.placement_id
      JOIN public.collections c ON c.placement_id = l.placement_id AND c.kind = 'deposit' AND c.status IN ('paid', 'partially_refunded', 'fully_refunded')
     WHERE l.payee = 'reserve'
    UNION ALL
    SELECT coalesce(s.paid_at, s.approved_at, s.eligible_at, s.created_at), p.code, 'expense',
           s.label || coalesce(': ' || s.claim_note, ''), -s.amount,
           CASE s.status WHEN 'paid' THEN 'paid' ELSE 'committed' END
      FROM public.partner_settlements s JOIN public.placements p ON p.id = s.placement_id
     WHERE s.funded_by = 'reserve'
  ) x WHERE public.naya_is_admin()
  ORDER BY 1 DESC NULLS LAST
$$;

-- Is this job offer a free replacement? (for the candidate's offer screen)
CREATE OR REPLACE FUNCTION public.naya_offer_info(_offer uuid) RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('replacement', true, 'placement', c.replacement_placement_id, 'started',
           EXISTS (SELECT 1 FROM public.placements r WHERE r.id = c.replacement_placement_id AND r.employment_start_at IS NOT NULL))
    FROM public.employment_cases c WHERE c.candidate_offer_id = _offer
       OR c.replacement_placement_id IN (SELECT id FROM public.placements WHERE job_offer_id = _offer)
   LIMIT 1
$$;


-- ---------------------------------------------------------------- presentation helpers (demo only, called from the demo dock)
-- Put one scenario back to its starting point, leaving the others untouched.
CREATE OR REPLACE FUNCTION public.naya_reset_scenario(_worker text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.placements%ROWTYPE; r record; _offer uuid; _wid uuid;
BEGIN
  -- Scenario A starts before onboarding: Maya signed the offer, the deposit is still due.
  -- Undo everything since the deposit (the onboarding case, the placement and its money rows cascade).
  IF _worker = 'Maya Sari' THEN
    SELECT o.id, a.worker_id INTO _offer, _wid FROM public.job_offers o JOIN public.applications a ON a.id = o.application_id
      JOIN public.workers w ON w.id = a.worker_id WHERE w.full_name = 'Maya Sari' AND o.letter->>'replacementFor' IS NULL ORDER BY o.offered_at LIMIT 1;
    IF _offer IS NULL THEN RETURN; END IF;
    DELETE FROM public.placements WHERE job_offer_id = _offer;
    DELETE FROM public.onboarding_cases WHERE job_offer_id = _offer;
    DELETE FROM public.escrow_payments WHERE job_offer_id = _offer;
    DELETE FROM public.shield_policies WHERE worker_id = _wid;
    UPDATE public.job_offers SET status = 'accepted' WHERE id = _offer;
    UPDATE public.workers SET status = 'available', employer_id = NULL, hired_at = NULL WHERE id = _wid;
    UPDATE public.applications SET status = 'hired' WHERE id = (SELECT application_id FROM public.job_offers WHERE id = _offer);
    RETURN;
  END IF;
  SELECT * INTO p FROM public.placements WHERE worker_name = _worker AND type = 'original' ORDER BY created_at LIMIT 1;
  IF NOT FOUND THEN RETURN; END IF;
  DELETE FROM public.financial_adjustments WHERE placement_id = p.id OR placement_id IN (SELECT id FROM public.placements WHERE replaces_placement_id = p.id);
  FOR r IN SELECT o.id offer_id, o.application_id FROM public.job_offers o WHERE o.letter->>'replacementFor' = p.code LOOP
    DELETE FROM public.placements WHERE job_offer_id = r.offer_id;
    DELETE FROM public.job_offers WHERE id = r.offer_id;
    DELETE FROM public.applications WHERE id = r.application_id;
  END LOOP;
  DELETE FROM public.employment_cases WHERE placement_id = p.id;
  DELETE FROM public.partner_settlements WHERE placement_id = p.id AND component = 'costs_claim' AND coalesce(claim_note, '') NOT LIKE '%(receipts on file)';
  UPDATE public.partner_settlements SET status = CASE WHEN status = 'on_hold' THEN coalesce(prior_status, 'held') ELSE 'held' END, prior_status = NULL, adjusted_amount = 0
   WHERE placement_id = p.id AND status IN ('on_hold', 'adjusted');
  UPDATE public.collections SET refunded_amount = 0, status = 'paid' WHERE placement_id = p.id AND status IN ('partially_refunded', 'fully_refunded');
  UPDATE public.placements SET replacement_used = false, refund_used = false, ended_at = NULL,
         status = CASE WHEN employment_start_at IS NOT NULL THEN 'employed' ELSE status END WHERE id = p.id;
  IF _worker IN ('Maya Sari', 'Wulan Kusuma') THEN   -- these start after step 4, with the balance still due
    UPDATE public.placements SET arrived_at = NULL, employment_start_at = NULL, employer_start_confirmed_at = NULL, worker_start_confirmed_at = NULL,
           protection_ends_at = NULL, status = 'onboarding' WHERE id = p.id;
    UPDATE public.partner_settlements SET status = 'held', eligible_at = NULL, approved_at = NULL, approved_by = NULL, paid_at = NULL, payout_ref = NULL
     WHERE placement_id = p.id;
    UPDATE public.collections SET status = 'pending', paid_at = NULL, reference = NULL WHERE placement_id = p.id AND kind = 'balance';
    DELETE FROM public.onboarding_step_confirmations WHERE onboarding_case_id = p.onboarding_case_id AND step_index >= 4;
    UPDATE public.onboarding_cases SET status = 'step_4' WHERE id = p.onboarding_case_id;
    DELETE FROM public.arrival_confirmations WHERE onboarding_case_id = p.onboarding_case_id;
    DELETE FROM public.shield_policies WHERE worker_id = p.worker_id;
    UPDATE public.workers SET status = 'available', employer_id = NULL, hired_at = NULL WHERE id = p.worker_id AND status = 'deployed';
    UPDATE public.applications SET status = 'hired' WHERE id = (SELECT application_id FROM public.job_offers WHERE id = p.job_offer_id);
  END IF;
  PERFORM public.naya_refresh_placement(p.id);
END $$;


-- Presenter shortcuts, demo only (presentation mode). Confirm steps the way the agencies would.
--   naya_demo_skip_to_balance: steps 1-4 (Indonesian side), stops at "balance due before step 5".
--   naya_demo_skip_to_arrival: steps 5-9 once the balance is paid, so onboarding is complete.
CREATE OR REPLACE FUNCTION public.naya_demo_skip_to_balance(_case uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE oc public.onboarding_cases%ROWTYPE; i int; sd text; n int := 0; pid uuid; bal text;
BEGIN
  SELECT * INTO oc FROM public.onboarding_cases WHERE id = _case;
  IF NOT FOUND THEN RAISE EXCEPTION 'Onboarding case not found'; END IF;
  FOR i IN 0..3 LOOP
    IF NOT EXISTS (SELECT 1 FROM public.onboarding_step_confirmations WHERE onboarding_case_id = _case AND step_index = i AND confirmed_at IS NOT NULL) THEN
      sd := CASE WHEN i = 4 THEN 'destination' ELSE 'origin' END;
      DELETE FROM public.onboarding_step_confirmations WHERE onboarding_case_id = _case AND step_index = i;
      INSERT INTO public.onboarding_step_confirmations(onboarding_case_id, step_index, side, provider_id, note, confirmed_at, created_at, updated_at)
      VALUES (_case, i, sd, CASE WHEN sd = 'origin' THEN oc.origin_provider_id ELSE oc.destination_provider_id END, 'Verified by agency (demo shortcut)', now(), now(), now());
      n := n + 1;
    END IF;
    UPDATE public.onboarding_documents SET status = 'verified', updated_at = now() WHERE onboarding_case_id = _case AND step_index = i AND status <> 'verified';
  END LOOP;
  SELECT p.id, c.status INTO pid, bal FROM public.placements p LEFT JOIN public.collections c ON c.placement_id = p.id AND c.kind = 'balance' WHERE p.onboarding_case_id = _case;
  RETURN jsonb_build_object('skipped', n, 'placement', pid, 'balance', bal);
END $$;

CREATE OR REPLACE FUNCTION public.naya_demo_skip_to_arrival(_case uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
-- Once the balance is paid: confirms steps 5-9 (index 4..8) as the agencies would, so onboarding is complete.
-- Step 8 (index 7) marks the worker as arrived; the case then becomes 'deployed'.
DECLARE oc public.onboarding_cases%ROWTYPE; i int; sd text; n int := 0;
BEGIN
  SELECT * INTO oc FROM public.onboarding_cases WHERE id = _case;
  IF NOT FOUND THEN RAISE EXCEPTION 'Onboarding case not found'; END IF;
  IF EXISTS (SELECT 1 FROM public.placements p JOIN public.collections c ON c.placement_id = p.id AND c.kind = 'balance'
             WHERE p.onboarding_case_id = _case AND c.status IN ('pending', 'failed')) THEN
    RAISE EXCEPTION 'The employer has not paid the balance yet. Step 5 opens once the balance is paid.';
  END IF;
  PERFORM public.naya_demo_skip_to_balance(_case);
  FOR i IN 4..8 LOOP
    IF NOT EXISTS (SELECT 1 FROM public.onboarding_step_confirmations WHERE onboarding_case_id = _case AND step_index = i AND confirmed_at IS NOT NULL) THEN
      sd := public.onboarding_step_side(i);
      DELETE FROM public.onboarding_step_confirmations WHERE onboarding_case_id = _case AND step_index = i;
      INSERT INTO public.onboarding_step_confirmations(onboarding_case_id, step_index, side, provider_id, note, confirmed_at, created_at, updated_at)
      VALUES (_case, i, sd, CASE WHEN sd = 'origin' THEN oc.origin_provider_id ELSE oc.destination_provider_id END, 'Verified by agency (demo shortcut)', now(), now(), now());
      n := n + 1;
    END IF;
    UPDATE public.onboarding_documents SET status = 'verified', updated_at = now() WHERE onboarding_case_id = _case AND step_index = i AND status <> 'verified';
  END LOOP;
  RETURN jsonb_build_object('skipped', n);
END $$;


-- Administration workspace: every back-office account, grouped by back-office site.
CREATE OR REPLACE FUNCTION public.naya_admin_accounts()
RETURNS TABLE(site text, username text, name text, kind text, created_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE WHEN sp.provider_type = 'manpower' THEN 'agency' ELSE 'partner' END,
         split_part(u.email, '@', 1), sp.provider_name,
         CASE sp.provider_type WHEN 'manpower' THEN 'Manpower agency' WHEN 'remittance' THEN 'Remittance' WHEN 'insurance' THEN 'Insurance' WHEN 'loan' THEN 'Lender' ELSE sp.provider_type END,
         sp.created_at
    FROM public.service_providers sp JOIN auth.users u ON u.id = sp.user_id
   WHERE public.naya_is_admin()
  UNION ALL
  SELECT 'admin', split_part(u.email, '@', 1), coalesce(p.full_name, split_part(u.email, '@', 1)),
         CASE WHEN EXISTS (SELECT 1 FROM public.admin_finance_users f WHERE f.user_id = ur.user_id) THEN 'Finance'
              WHEN EXISTS (SELECT 1 FROM public.admin_administration_users a WHERE a.user_id = ur.user_id) THEN 'Administration'
              ELSE 'Operations' END,
         u.created_at
    FROM public.user_roles ur JOIN auth.users u ON u.id = ur.user_id LEFT JOIN public.profiles p ON p.id = ur.user_id
   WHERE ur.role = 'admin' AND public.naya_is_admin()
  ORDER BY 1, 3
$$;


-- Insurance partner: its Naya Shield policies with the latest report and claim on each.
CREATE OR REPLACE FUNCTION public.naya_insurer_book()
RETURNS TABLE(policy_id uuid, worker_name text, employer_name text, salary numeric, policy_status text, activated_at timestamptz,
              report_id uuid, report_status text, report_details text, reported_at timestamptz,
              claim_id uuid, claim_status text, claimed_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT sp.id, w.full_name, coalesce(e.company_name, e.full_name), sp.salary_amount, sp.status, sp.activated_at,
         r.id, r.status, r.report_details, r.submitted_at, NULL::uuid, NULL::text, NULL::timestamptz
    FROM public.shield_policies sp
    JOIN public.workers w ON w.id = sp.worker_id JOIN public.employers e ON e.id = sp.employer_id
    LEFT JOIN LATERAL (SELECT * FROM public.shield_reports x WHERE x.shield_policy_id = sp.id ORDER BY x.submitted_at DESC LIMIT 1) r ON true
   WHERE sp.insurer_id IN (SELECT public.naya_my_provider_ids())
   ORDER BY coalesce(r.submitted_at, sp.activated_at) DESC
$$;

-- Insurance partner moves a report or claim to its next status.
CREATE OR REPLACE FUNCTION public.naya_insurer_set_status(_kind text, _id uuid, _status text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF _kind = 'report' THEN
    IF _status NOT IN ('under_review', 'confirmed', 'denied') THEN RAISE EXCEPTION 'Unknown status'; END IF;
    UPDATE public.shield_reports r SET status = _status FROM public.shield_policies p
     WHERE r.id = _id AND p.id = r.shield_policy_id AND p.insurer_id IN (SELECT public.naya_my_provider_ids());
  ELSE
    RAISE EXCEPTION 'Unknown item';
  END IF;
  IF NOT FOUND THEN RAISE EXCEPTION 'Not found or not yours'; END IF;
END $$;

-- How far a scenario has got, for the demo dock and the step guide.
CREATE OR REPLACE FUNCTION public.naya_scenario_progress(_scenario text) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.placements%ROWTYPE; cs public.employment_cases%ROWTYPE; steps text[]; done int := 0; rp public.placements%ROWTYPE; a public.financial_adjustments%ROWTYPE;
BEGIN
  SELECT * INTO p FROM public.placements WHERE worker_name = CASE _scenario WHEN 'A' THEN 'Maya Sari' WHEN 'B' THEN 'Melati Sari' ELSE 'Nur Aisyah' END AND type = 'original' ORDER BY created_at LIMIT 1;
  IF NOT FOUND AND _scenario <> 'A' THEN RETURN NULL; END IF;
  SELECT * INTO cs FROM public.employment_cases WHERE placement_id = p.id ORDER BY created_at DESC LIMIT 1;
  IF _scenario = 'A' THEN
    steps := ARRAY['Employer pays the deposit (S$1,915)', 'Indonesian agency finishes steps 1-4', 'Employer pays the balance (S$1,955)',
                   'Agencies finish steps 5-8 (permit, flight, arrival)', 'Finance pays on arrival: Indonesian agency S$1,340, Singapore costs S$1,115',
                   'Employer and Maya confirm the first day', 'Finance pays on the first day: Singapore agency S$300, Naya S$150, Shield S$80'];
    IF p.id IS NULL THEN
      RETURN jsonb_build_object('done', 0, 'total', array_length(steps, 1), 'steps', to_jsonb(steps), 'next', steps[1]);
    END IF;
    done := 1 + ((SELECT count(*) FROM public.onboarding_step_confirmations WHERE onboarding_case_id = p.onboarding_case_id AND step_index < 4 AND confirmed_at IS NOT NULL) >= 4)::int
          + (NOT EXISTS (SELECT 1 FROM public.collections WHERE placement_id = p.id AND kind = 'balance' AND status IN ('pending', 'failed')))::int
          + (p.arrived_at IS NOT NULL)::int
          + (NOT EXISTS (SELECT 1 FROM public.partner_settlements WHERE placement_id = p.id AND milestone = 'arrival' AND status <> 'paid'))::int
          + (p.employment_start_at IS NOT NULL)::int
          + (EXISTS (SELECT 1 FROM public.partner_settlements WHERE placement_id = p.id AND milestone = 'start' AND payee IN ('ea', 'naya') AND status = 'paid'))::int;
  ELSIF _scenario = 'B' THEN
    steps := ARRAY['Employer requests a replacement', 'Agency findings and worker account', 'Operations decides', 'Agency shortlists helpers in Singapore', 'Employer reviews, interviews and offers', 'Candidate accepts', 'Agency transfers the work permit', 'New worker starts', 'Original worker settled, case closed'];
    IF cs.id IS NOT NULL THEN
      SELECT * INTO rp FROM public.placements WHERE id = cs.replacement_placement_id;
      done := 1 + (cs.status <> 'submitted' AND cs.status <> 'investigating' OR cs.resolution_type IS NOT NULL)::int + (cs.resolution_type IS NOT NULL)::int
            + (EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = cs.id AND kind = 'candidate'))::int
            + (cs.candidate_offer_id IS NOT NULL OR cs.replacement_placement_id IS NOT NULL)::int + (cs.replacement_placement_id IS NOT NULL)::int
            + coalesce((cs.transfer_steps->>'permit_issued')::boolean, false)::int
            + (rp.employment_start_at IS NOT NULL)::int + (cs.status = 'closed')::int;
    END IF;
  ELSE
    steps := ARRAY['Employer requests a refund', 'Findings, records and worker account', 'Operations decides', 'Finance approves', 'Finance pays, case closed'];
    IF cs.id IS NOT NULL THEN
      SELECT * INTO a FROM public.financial_adjustments WHERE case_id = cs.id AND kind = 'refund' AND status <> 'cancelled' LIMIT 1;
      done := 1 + (cs.status = 'decision_pending' OR cs.resolution_type IS NOT NULL)::int + (cs.resolution_type IS NOT NULL)::int
            + (cs.finance_status = 'approved')::int + (a.status = 'processed')::int;
    END IF;
  END IF;
  RETURN jsonb_build_object('done', least(done, array_length(steps, 1)), 'total', array_length(steps, 1), 'steps', to_jsonb(steps),
                            'next', CASE WHEN done < array_length(steps, 1) THEN steps[done + 1] END);
END $$;

-- Who acts on each step of a case, for the "Case journey" panel (presentation shortcut and plain labels).
CREATE OR REPLACE FUNCTION public.naya_case_journey(_case uuid) RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'employer', jsonb_build_object('user', e.owner_user_id, 'name', coalesce(e.company_name, e.full_name), 'photo', e.logo_url),
    'worker', jsonb_build_object('user', w.user_id, 'name', w.full_name, 'photo', w.logo_url),
    'ea', CASE WHEN ea.id IS NULL THEN NULL ELSE jsonb_build_object('user', ea.user_id, 'name', ea.provider_name, 'photo', ea.logo_url) END,
    'p3mi', CASE WHEN o.id IS NULL THEN NULL ELSE jsonb_build_object('user', o.user_id, 'name', o.provider_name, 'photo', o.logo_url) END,
    'ops', (SELECT ur.user_id FROM public.user_roles ur WHERE ur.role = 'admin' AND NOT EXISTS (SELECT 1 FROM public.admin_finance_users f WHERE f.user_id = ur.user_id)
              AND NOT EXISTS (SELECT 1 FROM public.admin_administration_users a WHERE a.user_id = ur.user_id) LIMIT 1),
    'finance', (SELECT f.user_id FROM public.admin_finance_users f LIMIT 1),
    'candidate', (SELECT jsonb_build_object('user', cw.user_id, 'name', cw.full_name, 'photo', cw.logo_url) FROM public.workers cw WHERE cw.id = c.candidate_worker_id),
    'ea_finding', EXISTS (SELECT 1 FROM public.case_entries x WHERE x.case_id = c.id AND x.kind = 'finding' AND x.author_role = 'ea'),
    'worker_said', EXISTS (SELECT 1 FROM public.case_entries x WHERE x.case_id = c.id AND x.kind = 'statement' AND x.author_role = 'worker'),
    'proposed', EXISTS (SELECT 1 FROM public.case_entries x WHERE x.case_id = c.id AND x.kind = 'candidate'),
    'needs_p3mi', public.naya_case_needs_p3mi(c.id),
    'p3mi_finding', EXISTS (SELECT 1 FROM public.case_entries x WHERE x.case_id = c.id AND x.kind = 'finding' AND x.author_role = 'p3mi'),
    'checklist', c.original_checklist,
    'transfer', c.transfer_steps,
    'shortlist', (SELECT jsonb_build_object('total', count(*), 'open', count(*) FILTER (WHERE coalesce(x.cand_status, 'shortlisted') IN ('shortlisted', 'interview_requested', 'interview_set')),
                    'interview_requested', count(*) FILTER (WHERE x.cand_status = 'interview_requested'))
                    FROM public.case_entries x WHERE x.case_id = c.id AND x.kind = 'candidate'),
    'refund', (SELECT jsonb_build_object('status', a.status, 'amount', a.amount, 'reference', a.reference, 'requested_at', a.requested_at,
                  'approved_at', a.approved_at, 'due_at', a.due_at, 'paid_at', a.paid_at, 'failure_reason', a.failure_reason)
                 FROM public.financial_adjustments a WHERE a.case_id = c.id AND a.kind = 'refund' AND a.status <> 'cancelled' LIMIT 1),
    'replacement', (SELECT jsonb_build_object('id', r.id, 'employer_ok', r.employer_start_confirmed_at IS NOT NULL, 'worker_ok', r.worker_start_confirmed_at IS NOT NULL, 'started', r.employment_start_at IS NOT NULL)
                      FROM public.placements r WHERE r.id = c.replacement_placement_id)
  )
  FROM public.employment_cases c JOIN public.placements p ON p.id = c.placement_id
  JOIN public.employers e ON e.id = p.employer_id JOIN public.workers w ON w.id = p.worker_id
  LEFT JOIN public.service_providers ea ON ea.id = p.destination_provider_id LEFT JOIN public.service_providers o ON o.id = p.origin_provider_id
  WHERE c.id = _case AND public.naya_placement_party(p.id) IS NOT NULL
$$;

GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO authenticated;
`,trustSql=`-- =====================================================================================================
-- NAYA Trust & Safety framework (Draft 3) — post-placement verification, welfare, salary monitoring,
-- incidents, missing-worker protocol, government reporting, Shield linkage and risk scoring.
-- Kept separate from the recruitment / fee / replacement / refund modules (50_finance_cases.sql).
-- Everything external (government checks, consular notices, PDFs, insurer packs) is SIMULATED.
-- =====================================================================================================

-- ------------------------------------------------------------------ country rules & authorities directory
CREATE TABLE IF NOT EXISTS public.ts_country_rules (
  country text PRIMARY KEY,
  authority text NOT NULL,            -- destination government authority
  gov_check text NOT NULL,            -- what the government hiring approval is
  consulate text NOT NULL,            -- Indonesian consular office
  consulate_contact text NOT NULL,
  reporting_method text NOT NULL,
  employer_files_report boolean NOT NULL DEFAULT false,
  missing_deadline_hours int NOT NULL DEFAULT 24,
  consular_target_minutes int NOT NULL DEFAULT 1,
  consular_repeat_hours int NOT NULL DEFAULT 24,
  routes text[] NOT NULL DEFAULT '{}',
  licence_rule text NOT NULL,
  fee_rule text NOT NULL,             -- plain-language legal fee limit
  fee_limit_months numeric,           -- limit expressed in months of salary (NULL = see fee_limit_sgd)
  fee_limit_sgd numeric,              -- fixed limit in SGD (0 = no fee may be charged)
  required_checks text[] NOT NULL DEFAULT '{}',
  legal_confirmed boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------ employers: verification + limits
CREATE TABLE IF NOT EXISTS public.ts_employer_meta (
  employer_id uuid PRIMARY KEY REFERENCES public.employers(id) ON DELETE CASCADE,
  incorporated_on timestamptz,        -- companies: registration date (enhanced checks if < 12 months)
  clean_since timestamptz NOT NULL DEFAULT now(),
  sim_fail text[] NOT NULL DEFAULT '{}',   -- demo: checks that will fail when submitted
  sim_review text[] NOT NULL DEFAULT '{}', -- demo: checks that go to manual review
  appeal_status text,                 -- null | requested | upheld | rejected
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.ts_employer_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  check_key text NOT NULL,
  status text NOT NULL DEFAULT 'not_started',  -- not_started | submitted | passed | failed | manual_review | expired
  detail text,
  evidence text,
  expires_at timestamptz,
  reviewed_by text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (employer_id, check_key)
);

-- ------------------------------------------------------------------ agencies: licences
CREATE TABLE IF NOT EXISTS public.ts_agency_licences (
  provider_id uuid PRIMARY KEY REFERENCES public.service_providers(id) ON DELETE CASCADE,
  licence_no text NOT NULL,
  authority text NOT NULL,
  country text NOT NULL,
  expires_at timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'valid',  -- valid | expiring | expired | suspended | renewal_submitted
  last_checked_at timestamptz,
  note text,
  renewal_evidence text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------ cases
CREATE SEQUENCE IF NOT EXISTS public.ts_case_seq;
CREATE TABLE IF NOT EXISTS public.ts_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE,
  kind text NOT NULL,       -- sos | missing | injured | detained | salary | workplace | contract | illegal_fee | welfare | employer_compliance | agency_compliance
  title text NOT NULL,
  severity text NOT NULL DEFAULT 'medium',   -- critical | high | medium | low
  status text NOT NULL DEFAULT 'open',       -- open | investigating | resolved | closed
  placement_id uuid REFERENCES public.placements(id) ON DELETE SET NULL,
  worker_id uuid,
  employer_id uuid,
  provider_id uuid,
  created_by_role text NOT NULL DEFAULT 'system',
  officer text,
  sla_due_at timestamptz,
  window_started_at timestamptz,
  window_ends_at timestamptz,
  outcome text,             -- missing: A | B | C | D ; others: free text key
  outcome_note text,
  confidential boolean NOT NULL DEFAULT false,
  claim_status text,        -- null | eligible | opened | evidence_sent | not_applicable
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  closed_at timestamptz
);
CREATE TABLE IF NOT EXISTS public.ts_case_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES public.ts_cases(id) ON DELETE CASCADE,
  at timestamptz NOT NULL DEFAULT now(),
  actor_role text NOT NULL DEFAULT 'system',
  actor_name text NOT NULL DEFAULT 'Naya',
  kind text NOT NULL DEFAULT 'event',   -- event | note | contact | evidence | decision | notification | report
  body text NOT NULL,
  visibility text NOT NULL DEFAULT 'naya'   -- naya (Naya only) | parties (also employer/agency/insurer on the case) | worker
);
CREATE TABLE IF NOT EXISTS public.ts_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid REFERENCES public.ts_cases(id) ON DELETE CASCADE,
  recipient text NOT NULL,
  channel text NOT NULL,          -- in_app | email (simulated) | whatsapp (simulated) | portal (simulated)
  is_authority boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'delivered',  -- queued | delivered | acknowledged | no_response | repeated
  sent_at timestamptz NOT NULL DEFAULT now(),
  target_at timestamptz,
  repeat_at timestamptz,
  body text
);
CREATE TABLE IF NOT EXISTS public.ts_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES public.ts_cases(id) ON DELETE CASCADE,
  authority text NOT NULL,
  title text NOT NULL,
  filed_by text NOT NULL DEFAULT 'naya',    -- naya | employer
  deadline_at timestamptz,
  status text NOT NULL DEFAULT 'generated', -- generated | sent | awaiting_employer | filed
  evidence text,
  signature text,
  created_at timestamptz NOT NULL DEFAULT now(),
  filed_at timestamptz
);

-- ------------------------------------------------------------------ worker-side checks
CREATE TABLE IF NOT EXISTS public.ts_workplaces (
  placement_id uuid PRIMARY KEY REFERENCES public.placements(id) ON DELETE CASCADE,
  address text NOT NULL,
  lat numeric NOT NULL,
  lng numeric NOT NULL,
  sleeping_required boolean NOT NULL DEFAULT true
);
CREATE TABLE IF NOT EXISTS public.ts_workplace_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES public.placements(id) ON DELETE CASCADE,
  round int NOT NULL DEFAULT 1,
  reason text NOT NULL DEFAULT 'First working day',
  requested_at timestamptz NOT NULL DEFAULT now(),
  reminded_at timestamptz,
  status text NOT NULL DEFAULT 'requested',  -- requested | matched | mismatch | manual_review | alternative | flagged | accepted
  photos jsonb NOT NULL DEFAULT '{}'::jsonb,
  distance_m int,
  face_score int,
  ai_note text,
  sim_offset_m int,          -- demo: how far away the worker's phone will be
  submitted_at timestamptz,
  reviewed_note text
);
CREATE TABLE IF NOT EXISTS public.ts_welfare (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES public.placements(id) ON DELETE CASCADE,
  kind text NOT NULL,         -- week1_video | monthly
  period text NOT NULL,       -- 'week1' or 'YYYY-MM'
  status text NOT NULL DEFAULT 'due',  -- due | answered | missed
  answer text,                -- well | problem | help
  note text,
  due_at timestamptz NOT NULL,
  answered_at timestamptz,
  reminded_at timestamptz,
  call_slots jsonb,           -- week1_video: times offered after photo approval
  call_at timestamptz,        -- week1_video: time the worker chose
  call_channel text,          -- week1_video: whatsapp | in_app
  UNIQUE (placement_id, kind, period)
);
CREATE TABLE IF NOT EXISTS public.ts_contracts (
  placement_id uuid PRIMARY KEY REFERENCES public.placements(id) ON DELETE CASCADE,
  official jsonb NOT NULL,    -- employer, occupation, workplace, salary, hours, rest_days
  worker jsonb,               -- worker's own answers per field: {field: {same: bool, value: text}}
  confirmed_at timestamptz,
  mismatches text[] NOT NULL DEFAULT '{}'
);
CREATE TABLE IF NOT EXISTS public.ts_salary (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES public.placements(id) ON DELETE CASCADE,
  period text NOT NULL,                 -- 'YYYY-MM' (month worked)
  payday timestamptz NOT NULL,          -- contractual payday
  contract_amount numeric NOT NULL,
  paid_amount numeric,
  deductions numeric NOT NULL DEFAULT 0,
  deduction_note text,
  paid_at timestamptz,
  evidence text,                        -- transfer reference / payslip (employer-provided)
  worker_answer text,                   -- full | partial | none
  worker_received numeric,              -- what the worker says she received (partial)
  worker_answered_at timestamptz,
  UNIQUE (placement_id, period)
);
CREATE TABLE IF NOT EXISTS public.ts_fee_declarations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL REFERENCES public.placements(id) ON DELETE CASCADE,
  items jsonb NOT NULL,       -- [{recipient, purpose, amount, currency, receipt}]
  debt_outstanding numeric NOT NULL DEFAULT 0,
  total_sgd numeric NOT NULL,
  limit_sgd numeric NOT NULL,
  paid_in_indonesia_sgd numeric NOT NULL DEFAULT 0,   -- part of total_sgd paid in Indonesia (limit 0 for domestic workers)
  flagged boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'submitted',   -- submitted | evidence_requested | legal_review | cleared | illegal
  agency_evidence text,
  case_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------ risk + audit
CREATE TABLE IF NOT EXISTS public.ts_risk_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_type text NOT NULL,     -- employer | agency
  subject_id uuid NOT NULL,
  kind text NOT NULL,
  points int NOT NULL,
  immediate_block boolean NOT NULL DEFAULT false,
  case_id uuid,
  note text,
  confirmed_by text,
  confirmed_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT now() + interval '12 months'
);
CREATE TABLE IF NOT EXISTS public.ts_audit (
  id bigserial PRIMARY KEY,
  at timestamptz NOT NULL DEFAULT now(),
  actor text NOT NULL,
  role text NOT NULL,
  action text NOT NULL,
  target text,
  detail text
);

-- Tables are read only through the SECURITY DEFINER functions below (role-filtered).
ALTER TABLE public.ts_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ts_case_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ts_audit ENABLE ROW LEVEL SECURITY;

-- ================================================================== constants
-- Risk points per confirmed violation (Framework Draft 3, section 14).
CREATE OR REPLACE FUNCTION public.ts_points(_kind text) RETURNS int LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE _kind
    WHEN 'late_salary' THEN 5 WHEN 'unusual_deduction' THEN 15 WHEN 'unpaid_salary' THEN 20 WHEN 'upheld_complaint' THEN 20
    WHEN 'protection_outcome_a' THEN 30 WHEN 'false_sos' THEN 30 WHEN 'contract_substitution' THEN 40 WHEN 'illegal_fee' THEN 40
    WHEN 'false_missing_report' THEN 60 ELSE 0 END
$$;
CREATE OR REPLACE FUNCTION public.ts_level(_score int, _blocked boolean) RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE WHEN _blocked OR _score >= 80 THEN 'block' WHEN _score >= 60 THEN 'suspend' WHEN _score >= 40 THEN 'pause'
              WHEN _score >= 20 THEN 'watch' ELSE 'normal' END
$$;
CREATE OR REPLACE FUNCTION public.ts_risk(_type text, _id uuid) RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH live AS (SELECT * FROM public.ts_risk_events WHERE subject_type = _type AND subject_id = _id AND expires_at > now())
  SELECT jsonb_build_object(
    'score', coalesce((SELECT sum(points) FROM live), 0),
    'blocked', EXISTS (SELECT 1 FROM live WHERE immediate_block),
    'level', public.ts_level(coalesce((SELECT sum(points) FROM live), 0)::int, EXISTS (SELECT 1 FROM live WHERE immediate_block)),
    'events', coalesce((SELECT jsonb_agg(jsonb_build_object('id', e.id, 'kind', e.kind, 'points', e.points, 'immediate_block', e.immediate_block, 'note', e.note,
                 'confirmed_at', e.confirmed_at, 'expires_at', e.expires_at, 'expired', e.expires_at <= now(), 'case_id', e.case_id) ORDER BY e.confirmed_at DESC)
                 FROM public.ts_risk_events e WHERE e.subject_type = _type AND e.subject_id = _id), '[]'::jsonb))
$$;

-- ================================================================== helpers
CREATE OR REPLACE FUNCTION public.ts_actor() RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT coalesce((SELECT full_name FROM public.profiles WHERE id = auth.uid()), 'System')
$$;
CREATE OR REPLACE FUNCTION public.ts_role() RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN auth.uid() IS NULL THEN 'system'
    WHEN public.naya_is_admin() THEN 'naya'
    WHEN EXISTS (SELECT 1 FROM public.employers WHERE owner_user_id = auth.uid()) THEN 'employer'
    WHEN EXISTS (SELECT 1 FROM public.workers WHERE user_id = auth.uid()) THEN 'worker'
    WHEN EXISTS (SELECT 1 FROM public.service_providers sp JOIN public.manpower_providers m ON m.service_provider_id = sp.id WHERE sp.user_id = auth.uid() AND m.country_role = 'origin') THEN 'p3mi'
    WHEN EXISTS (SELECT 1 FROM public.service_providers sp JOIN public.manpower_providers m ON m.service_provider_id = sp.id WHERE sp.user_id = auth.uid()) THEN 'ea'
    WHEN EXISTS (SELECT 1 FROM public.service_providers WHERE user_id = auth.uid() AND provider_type = 'insurance') THEN 'insurer'
    ELSE 'other' END
$$;
CREATE OR REPLACE FUNCTION public.ts_log(_action text, _target text, _detail text) RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  INSERT INTO public.ts_audit(actor, role, action, target, detail) VALUES (public.ts_actor(), public.ts_role(), _action, _target, _detail)
$$;
CREATE OR REPLACE FUNCTION public.ts_event(_case uuid, _body text, _vis text DEFAULT 'naya', _kind text DEFAULT 'event') RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  INSERT INTO public.ts_case_events(case_id, actor_role, actor_name, kind, body, visibility)
  VALUES (_case, public.ts_role(), CASE WHEN auth.uid() IS NULL THEN 'Naya (automatic)' ELSE public.ts_actor() END, _kind, _body, _vis)
$$;
-- In-app notification with a Trust & Safety link for the right portal.
CREATE OR REPLACE FUNCTION public.ts_notify_user(_user uuid, _rtype text, _title text, _body text, _link text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF _user IS NULL THEN RETURN; END IF;
  INSERT INTO public.notifications(user_id, recipient_type, category, read, title, body, link)
  VALUES (_user, _rtype, 'safety', false, _title, _body, _link);
END $$;
CREATE OR REPLACE FUNCTION public.ts_notify(_case uuid, _who text[], _title text, _body text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.ts_cases%ROWTYPE; p public.placements%ROWTYPE; u uuid; w text;
BEGIN
  SELECT * INTO c FROM public.ts_cases WHERE id = _case;
  SELECT * INTO p FROM public.placements WHERE id = c.placement_id;
  FOREACH w IN ARRAY _who LOOP
    IF w = 'employer' THEN
      SELECT owner_user_id INTO u FROM public.employers WHERE id = coalesce(c.employer_id, p.employer_id);
      PERFORM public.ts_notify_user(u, 'employer', _title, _body, '/employer/trust');
    ELSIF w = 'worker' THEN
      SELECT user_id INTO u FROM public.workers WHERE id = coalesce(c.worker_id, p.worker_id);
      PERFORM public.ts_notify_user(u, 'worker', _title, _body, '/worker/safety');
    ELSIF w = 'p3mi' THEN
      SELECT user_id INTO u FROM public.service_providers WHERE id = p.origin_provider_id;
      PERFORM public.ts_notify_user(u, 'service_provider', _title, _body, '/provider/trust');
    ELSIF w = 'ea' THEN
      SELECT user_id INTO u FROM public.service_providers WHERE id = p.destination_provider_id;
      PERFORM public.ts_notify_user(u, 'service_provider', _title, _body, '/provider/trust');
    ELSIF w = 'agency' AND c.provider_id IS NOT NULL THEN
      SELECT user_id INTO u FROM public.service_providers WHERE id = c.provider_id;
      PERFORM public.ts_notify_user(u, 'service_provider', _title, _body, '/provider/trust');
    ELSIF w = 'insurer' THEN
      FOR u IN SELECT user_id FROM public.service_providers WHERE provider_type = 'insurance' LOOP
        PERFORM public.ts_notify_user(u, 'service_provider', _title, _body, '/provider/trust');
      END LOOP;
    ELSIF w = 'naya' THEN
      FOR u IN SELECT ur.user_id FROM public.user_roles ur WHERE ur.role = 'admin'
               AND NOT EXISTS (SELECT 1 FROM public.admin_finance_users f WHERE f.user_id = ur.user_id) LOOP
        PERFORM public.ts_notify_user(u, NULL, _title, _body, '/admin/trust/' || _case);
      END LOOP;
    END IF;
  END LOOP;
END $$;

CREATE OR REPLACE FUNCTION public.ts_country_of(_placement uuid) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT coalesce(p.country, e.country, 'Singapore') FROM public.placements p LEFT JOIN public.employers e ON e.id = p.employer_id WHERE p.id = _placement
$$;
CREATE OR REPLACE FUNCTION public.ts_rule(_country text) RETURNS public.ts_country_rules LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT * FROM public.ts_country_rules WHERE country IN (coalesce(_country, 'Singapore'), 'Singapore')
  ORDER BY (country = coalesce(_country, 'Singapore')) DESC LIMIT 1
$$;

-- Officer assignment: alternate between two named officers (demo roster).
CREATE OR REPLACE FUNCTION public.ts_next_officer() RETURNS text LANGUAGE sql STABLE AS $$
  SELECT CASE WHEN (SELECT count(*) FROM public.ts_cases) % 2 = 0 THEN 'Aisyah Rahman' ELSE 'Daniel Tan' END
$$;

-- ================================================================== employer verification
-- Which checks apply to this employer (household vs company; enhanced for companies < 12 months).
CREATE OR REPLACE FUNCTION public.ts_required_checks(_employer uuid) RETURNS text[] LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  -- Account-level checks, run once at sign-up before the first job post. The per-worker government approval
  -- (work permit IPA) and SISKOP2MI job order are agency onboarding steps, not employer checks.
  SELECT ARRAY['identity']
      || CASE WHEN e.employer_type = 'corporate' THEN ARRAY['directors'] ELSE ARRAY[]::text[] END
      || ARRAY['blacklist', 'bank', 'workplace']
      || CASE WHEN e.employer_type = 'corporate' AND m.incorporated_on > now() - interval '12 months' THEN ARRAY['site_inspection', 'business_activity'] ELSE ARRAY[]::text[] END
  FROM public.employers e LEFT JOIN public.ts_employer_meta m ON m.employer_id = e.id WHERE e.id = _employer
$$;
CREATE OR REPLACE FUNCTION public.ts_employer_overall(_employer uuid) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH req AS (SELECT unnest(public.ts_required_checks(_employer)) k),
       st AS (SELECT r.k, CASE WHEN c.status = 'passed' AND c.expires_at IS NOT NULL AND c.expires_at < now() THEN 'expired' ELSE coalesce(c.status, 'not_started') END s
              FROM req r LEFT JOIN public.ts_employer_checks c ON c.employer_id = _employer AND c.check_key = r.k)
  SELECT CASE WHEN EXISTS (SELECT 1 FROM st WHERE s = 'failed') THEN 'failed'
              WHEN NOT EXISTS (SELECT 1 FROM st WHERE s <> 'passed') THEN 'verified'
              WHEN EXISTS (SELECT 1 FROM st WHERE s IN ('submitted', 'manual_review')) THEN 'in_review'
              WHEN EXISTS (SELECT 1 FROM st WHERE s = 'expired') THEN 'expired'
              ELSE 'incomplete' END
$$;
-- Hiring limit from age of clean record: household 1; company 5 (first 6 months), 20 (after 6 clean), unlimited (after 12 clean).
CREATE OR REPLACE FUNCTION public.ts_hiring(_employer uuid) RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH e AS (SELECT e.*, coalesce(m.clean_since, e.created_at) cs FROM public.employers e LEFT JOIN public.ts_employer_meta m ON m.employer_id = e.id WHERE e.id = _employer),
       act AS (SELECT count(*) n FROM public.placements p WHERE p.employer_id = _employer AND p.status IN ('onboarding', 'arrived', 'employed')),
       recent AS (SELECT count(*) n FROM public.placements p WHERE p.employer_id = _employer AND p.created_at > now() - interval '30 days' AND p.status IN ('onboarding', 'arrived', 'employed'))
  SELECT jsonb_build_object(
    'limit', CASE WHEN e.employer_type <> 'corporate' THEN 1 WHEN e.cs > now() - interval '6 months' THEN 5 WHEN e.cs > now() - interval '12 months' THEN 20 ELSE NULL END,
    'tier', CASE WHEN e.employer_type <> 'corporate' THEN 'Household: 1 worker' WHEN e.cs > now() - interval '6 months' THEN 'Company, first 6 months: up to 5 workers'
                 WHEN e.cs > now() - interval '12 months' THEN 'Company, 6+ clean months: up to 20 workers' ELSE 'Company, 12+ clean months: no limit' END,
    'active', (SELECT n FROM act),
    -- Review when headcount more than doubles within 30 days (needs an existing base; a first hire is covered by the limit).
    'growth_review', e.employer_type = 'corporate' AND (SELECT n FROM act) - (SELECT n FROM recent) > 0 AND (SELECT n FROM recent) > (SELECT n FROM act) - (SELECT n FROM recent),
    'clean_since', e.cs)
  FROM e
$$;
-- Can this employer activate (start) a new employment right now?
CREATE OR REPLACE FUNCTION public.ts_employer_block_reason(_employer uuid) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN (public.ts_risk('employer', _employer)->>'level') IN ('block', 'suspend') THEN 'Account ' || (public.ts_risk('employer', _employer)->>'level') || 'ed after confirmed violations'
    WHEN (public.ts_risk('employer', _employer)->>'level') = 'pause' THEN 'New hiring paused after confirmed violations'
    WHEN public.ts_employer_overall(_employer) = 'failed' THEN 'Sign-up checks failed'
    WHEN public.ts_employer_overall(_employer) = 'in_review' THEN 'A Naya officer is reviewing your sign-up checks'
    WHEN public.ts_employer_overall(_employer) <> 'verified' THEN 'Verification is not complete'
    ELSE NULL END
$$;

CREATE OR REPLACE FUNCTION public.ts_check_label(_k text) RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE _k WHEN 'identity' THEN 'Identity (household or business)' WHEN 'gov_approval' THEN 'Government hiring approval for this worker'
    WHEN 'directors' THEN 'Directors and beneficial owners' WHEN 'blacklist' THEN 'Blacklist and related-company check'
    WHEN 'bank' THEN 'Bank account ownership' WHEN 'workplace' THEN 'Workplace address' WHEN 'siskop2mi' THEN 'SISKOP2MI worker and job order'
    WHEN 'terms' THEN 'Employer compliance terms' WHEN 'site_inspection' THEN 'Video or site inspection (enhanced)'
    WHEN 'business_activity' THEN 'Business activity validation (enhanced)' ELSE _k END
$$;

-- Employer submits a check: the simulated result comes back immediately (pass / fail / manual review).
-- One check, run by the system from data sources (simulated). Never triggered by the employer per check.
CREATE OR REPLACE FUNCTION public.ts_run_check(eid uuid, _key text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE m public.ts_employer_meta%ROWTYPE; st text; det text; src text; e public.employers%ROWTYPE; stamp text;
BEGIN
  SELECT * INTO e FROM public.employers WHERE id = eid;
  SELECT * INTO m FROM public.ts_employer_meta WHERE employer_id = eid;
  stamp := to_char(now() AT TIME ZONE 'Asia/Singapore', 'DD Mon HH24:MI');
  src := CASE _key
    WHEN 'identity' THEN CASE WHEN e.employer_type = 'corporate' THEN 'ACRA business registry' ELSE 'Singpass / Myinfo' END
    WHEN 'directors' THEN 'ACRA officers and shareholders' WHEN 'blacklist' THEN 'Naya and MOM blacklists'
    WHEN 'bank' THEN 'Bank penny test' WHEN 'workplace' THEN 'OneMap address lookup' WHEN 'terms' THEN 'Signed in the app'
    WHEN 'site_inspection' THEN 'Video inspection by a Naya officer' WHEN 'business_activity' THEN 'ACRA filings and CPF payroll'
    ELSE 'Naya' END;
  IF _key = ANY(m.sim_fail) THEN
    st := 'failed';
    det := CASE _key
      WHEN 'business_activity' THEN 'No filed accounts or CPF payroll since registration'
      WHEN 'site_inspection' THEN 'No operating premises at the registered address'
      WHEN 'blacklist' THEN 'A related company is on the blacklist'
      ELSE 'Did not match' END;
  ELSIF _key = ANY(m.sim_review) THEN
    st := 'manual_review';
    det := CASE _key WHEN 'site_inspection' THEN 'Video call booked; a Naya officer will decide' ELSE 'Details did not fully match; a Naya officer will decide' END;
  ELSE
    st := 'passed';
    det := CASE _key
      WHEN 'identity' THEN CASE WHEN e.employer_type = 'corporate' THEN 'Company registration matched' ELSE 'Name, NRIC and address matched' END
      WHEN 'directors' THEN 'Directors and owners identified; none flagged'
      WHEN 'blacklist' THEN 'No match for the employer or related companies'
      WHEN 'bank' THEN 'Account holder name matches the employer'
      WHEN 'workplace' THEN 'Address exists and is residential/commercial as declared'
      WHEN 'terms' THEN 'Employer compliance terms accepted'
      WHEN 'site_inspection' THEN 'Premises operating'
      WHEN 'business_activity' THEN 'Trading activity confirmed'
      ELSE 'Verified' END;
  END IF;
  det := det || ' · ' || src || ' · ' || stamp;
  INSERT INTO public.ts_employer_checks(employer_id, check_key, status, detail, evidence, expires_at, updated_at)
  VALUES (eid, _key, st, det, src, CASE WHEN _key = 'terms' THEN NULL ELSE now() + interval '24 months' END, now())
  ON CONFLICT (employer_id, check_key) DO UPDATE SET status = excluded.status, detail = excluded.detail, evidence = excluded.evidence, expires_at = excluded.expires_at, reviewed_by = NULL, updated_at = now();
  RETURN st;
END $$;

-- Runs every account check automatically when the employer submits verification at sign-up.
CREATE OR REPLACE FUNCTION public.naya_ts_run_signup_checks() RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE eid uuid; e public.employers%ROWTYPE; k text; st text; failed text[] := '{}'; cid uuid;
BEGIN
  SELECT id INTO eid FROM public.employers WHERE owner_user_id = auth.uid() LIMIT 1;
  IF eid IS NULL THEN RAISE EXCEPTION 'Only employers'; END IF;
  SELECT * INTO e FROM public.employers WHERE id = eid;
  INSERT INTO public.ts_employer_meta(employer_id, incorporated_on, clean_since)
  VALUES (eid, CASE WHEN e.employer_type = 'corporate' THEN now() - interval '5 years' END, now()) ON CONFLICT DO NOTHING;
  FOREACH k IN ARRAY public.ts_required_checks(eid) LOOP
    st := public.ts_run_check(eid, k);
    IF st = 'failed' THEN failed := failed || k; END IF;
  END LOOP;
  PERFORM public.ts_log('signup_checks_run', e.company_name, public.ts_employer_overall(eid));
  IF public.ts_employer_overall(eid) <> 'verified' AND NOT EXISTS (SELECT 1 FROM public.ts_cases WHERE kind = 'employer_compliance' AND employer_id = eid AND status IN ('open', 'investigating')) THEN
    INSERT INTO public.ts_cases(kind, title, severity, employer_id, created_by_role, officer, sla_due_at, data)
    VALUES ('employer_compliance', CASE WHEN cardinality(failed) > 0 THEN 'Sign-up checks failed: ' ELSE 'Sign-up checks need review: ' END || e.company_name,
            CASE WHEN cardinality(failed) > 0 THEN 'high' ELSE 'medium' END, eid, 'system', public.ts_next_officer(), now() + interval '2 days', jsonb_build_object('failed', failed)) RETURNING id INTO cid;
    PERFORM public.ts_event(cid, 'Automatic sign-up checks: ' || CASE WHEN cardinality(failed) > 0 THEN 'failed ' || array_to_string(failed, ', ') ELSE 'some checks need a Naya officer' END ||
            '. The employer cannot post jobs or send offers until this is resolved.', 'parties');
    PERFORM public.ts_notify(cid, ARRAY['naya'], 'Employer sign-up checks need review', e.company_name);
  END IF;
  RETURN jsonb_build_object('overall', public.ts_employer_overall(eid),
    'checks', (SELECT jsonb_agg(jsonb_build_object('key', k2, 'label', public.ts_check_label(k2), 'status', c.status, 'detail', c.detail) ORDER BY o)
               FROM unnest(public.ts_required_checks(eid)) WITH ORDINALITY t(k2, o) LEFT JOIN public.ts_employer_checks c ON c.employer_id = eid AND c.check_key = t.k2));
END $$;

-- Retired: employers no longer trigger individual checks themselves.
DROP FUNCTION IF EXISTS public.naya_ts_submit_check(text, text);

-- Can this employer post a job or send an offer right now?
CREATE OR REPLACE FUNCTION public.naya_ts_my_block_reason() RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.ts_employer_block_reason((SELECT id FROM public.employers WHERE owner_user_id = auth.uid() LIMIT 1))
$$;

-- Naya compliance officer decides a check under manual review (or overrides one).
CREATE OR REPLACE FUNCTION public.naya_ts_review_check(_employer uuid, _key text, _status text, _note text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE e public.employers%ROWTYPE; cid uuid;
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Only Naya reviews checks'; END IF;
  IF _status NOT IN ('passed', 'failed') THEN RAISE EXCEPTION 'Pass or fail'; END IF;
  IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Write the reason'; END IF;
  SELECT * INTO e FROM public.employers WHERE id = _employer;
  UPDATE public.ts_employer_checks SET status = _status, detail = trim(_note), reviewed_by = public.ts_actor(), updated_at = now()
   WHERE employer_id = _employer AND check_key = _key;
  IF NOT FOUND THEN
    INSERT INTO public.ts_employer_checks(employer_id, check_key, status, detail, reviewed_by) VALUES (_employer, _key, _status, trim(_note), public.ts_actor());
  END IF;
  PERFORM public.ts_log('check_reviewed_' || _status, e.company_name, public.ts_check_label(_key) || ': ' || _note);
  SELECT id INTO cid FROM public.ts_cases WHERE kind = 'employer_compliance' AND employer_id = _employer AND status IN ('open', 'investigating') LIMIT 1;
  IF _status = 'failed' AND cid IS NULL THEN
    INSERT INTO public.ts_cases(kind, title, severity, employer_id, created_by_role, officer, sla_due_at)
    VALUES ('employer_compliance', 'Employer verification failed: ' || e.company_name, 'high', _employer, 'naya', public.ts_actor(), now() + interval '2 days') RETURNING id INTO cid;
  END IF;
  IF cid IS NOT NULL THEN PERFORM public.ts_event(cid, public.ts_check_label(_key) || ' ' || _status || ' on review: ' || _note, 'parties', 'decision'); END IF;
  PERFORM public.ts_notify_user(e.owner_user_id, 'employer', 'Verification ' || CASE WHEN _status = 'passed' THEN 'approved' ELSE 'failed' END,
          public.ts_check_label(_key) || ': ' || _note, '/employer/trust');
  RETURN jsonb_build_object('overall', public.ts_employer_overall(_employer));
END $$;

-- ================================================================== agency licences
-- Daily licence check (simulated): expiring within 30 days -> 'expiring'; past expiry -> 'expired' (blocks the agency).
CREATE OR REPLACE FUNCTION public.ts_check_licences() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE l record; cid uuid;
BEGIN
  FOR l IN SELECT tl.*, sp.provider_name, sp.user_id FROM public.ts_agency_licences tl JOIN public.service_providers sp ON sp.id = tl.provider_id LOOP
    IF l.sim_unavailable AND l.status NOT IN ('verification_unavailable', 'expired', 'revoked', 'suspended') THEN
      UPDATE public.ts_agency_licences SET status = 'verification_unavailable', last_checked_at = now(), note = 'The authority register could not be reached. Licence not shown as verified until a check succeeds.' WHERE provider_id = l.provider_id;
      CONTINUE;
    END IF;
    IF l.status IN ('suspended', 'renewal_submitted', 'revoked', 'verification_unavailable') THEN
      UPDATE public.ts_agency_licences SET last_checked_at = now() WHERE provider_id = l.provider_id;
      CONTINUE;
    END IF;
    IF l.expires_at <= now() AND l.status <> 'expired' THEN
      UPDATE public.ts_agency_licences SET status = 'expired', last_checked_at = now(), note = 'Licence expired on ' || to_char(l.expires_at, 'DD Mon YYYY') || '. Agency blocked automatically.', updated_at = now() WHERE provider_id = l.provider_id;
      INSERT INTO public.ts_cases(kind, title, severity, provider_id, created_by_role, officer, sla_due_at)
      VALUES ('agency_compliance', 'Licence expired: ' || l.provider_name, 'high', l.provider_id, 'system', public.ts_next_officer(), now() + interval '1 day') RETURNING id INTO cid;
      PERFORM public.ts_event(cid, 'Daily licence check: ' || l.licence_no || ' (' || l.authority || ') expired. The agency is blocked from new placements and onboarding steps until a renewed licence is verified.', 'parties');
      PERFORM public.ts_event(cid, 'Review existing workers: ' || coalesce((SELECT string_agg(p.worker_name || ' (' || p.status || ')', ', ') FROM public.placements p
              WHERE (p.origin_provider_id = l.provider_id OR p.destination_provider_id = l.provider_id) AND p.status IN ('onboarding', 'arrived', 'employed')), 'none')
              || '. Their protection continues; only new placement actions are blocked.', 'naya');
      PERFORM public.ts_notify_user(l.user_id, 'service_provider', 'Your licence has expired', 'New placements and onboarding steps are blocked until Naya verifies your renewed licence.', '/provider/trust');
      PERFORM public.ts_notify(cid, ARRAY['naya'], 'Agency licence expired', l.provider_name);
      PERFORM public.ts_log('licence_expired', l.provider_name, l.licence_no);
    ELSIF l.expires_at > now() AND l.expires_at <= now() + interval '30 days' AND l.status = 'valid' THEN
      UPDATE public.ts_agency_licences SET status = 'expiring', last_checked_at = now(), updated_at = now() WHERE provider_id = l.provider_id;
      PERFORM public.ts_notify_user(l.user_id, 'service_provider', 'Licence expires soon', 'Renew before ' || to_char(l.expires_at, 'DD Mon YYYY') || ' to avoid being blocked.', '/provider/trust');
    ELSE
      UPDATE public.ts_agency_licences SET last_checked_at = now() WHERE provider_id = l.provider_id;
    END IF;
  END LOOP;
END $$;
CREATE OR REPLACE FUNCTION public.ts_agency_block_reason(_provider uuid) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN (SELECT status FROM public.ts_agency_licences WHERE provider_id = _provider) IN ('expired', 'suspended', 'renewal_submitted') THEN 'Licence ' ||
         replace((SELECT status FROM public.ts_agency_licences WHERE provider_id = _provider), '_', ' ')
    WHEN (public.ts_risk('agency', _provider)->>'level') IN ('block', 'suspend') THEN 'Agency ' || (public.ts_risk('agency', _provider)->>'level') || 'ed after confirmed violations'
    ELSE NULL END
$$;
-- Blocked agencies cannot confirm onboarding steps (automatic blocking).
CREATE OR REPLACE FUNCTION public.ts_tg_agency_guard() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r text;
BEGIN
  IF auth.uid() IS NULL OR NEW.provider_id IS NULL OR NEW.confirmed_at IS NULL THEN RETURN NEW; END IF;
  r := public.ts_agency_block_reason(NEW.provider_id);
  IF r IS NOT NULL THEN RAISE EXCEPTION 'Blocked by Naya Trust & Safety: %', r; END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS ts_agency_guard ON public.onboarding_step_confirmations;
CREATE TRIGGER ts_agency_guard BEFORE INSERT OR UPDATE ON public.onboarding_step_confirmations FOR EACH ROW EXECUTE FUNCTION public.ts_tg_agency_guard();

CREATE OR REPLACE FUNCTION public.naya_ts_submit_licence(_licence_no text, _expires date, _evidence text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; nm text;
BEGIN
  SELECT id, provider_name INTO pid, nm FROM public.service_providers WHERE user_id = auth.uid() LIMIT 1;
  IF pid IS NULL OR NOT EXISTS (SELECT 1 FROM public.ts_agency_licences WHERE provider_id = pid) THEN RAISE EXCEPTION 'Only licensed agencies'; END IF;
  IF _expires <= current_date THEN RAISE EXCEPTION 'The renewed licence must expire in the future'; END IF;
  UPDATE public.ts_agency_licences SET status = 'renewal_submitted', renewal_evidence = coalesce(nullif(trim(_evidence), ''), 'Licence certificate uploaded'),
         note = 'Renewal ' || _licence_no || ' submitted; waiting for Naya to verify with the authority', licence_no = _licence_no, expires_at = _expires::timestamptz, updated_at = now()
   WHERE provider_id = pid;
  PERFORM public.ts_log('licence_renewal_submitted', nm, _licence_no);
  PERFORM public.ts_event(c.id, nm || ' submitted renewed licence ' || _licence_no || ' (expires ' || to_char(_expires, 'DD Mon YYYY') || ').', 'parties', 'evidence')
     FROM public.ts_cases c WHERE c.kind = 'agency_compliance' AND c.provider_id = pid AND c.status IN ('open', 'investigating');
  PERFORM public.ts_notify_user(u.user_id, NULL, 'Licence renewal to verify', nm, '/admin/trust') FROM public.user_roles u WHERE u.role = 'admin';
  RETURN jsonb_build_object('ok', true);
END $$;
CREATE OR REPLACE FUNCTION public.naya_ts_verify_licence(_provider uuid, _approve boolean, _note text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE nm text; u uuid;
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Only Naya verifies licences'; END IF;
  SELECT provider_name, user_id INTO nm, u FROM public.service_providers WHERE id = _provider;
  UPDATE public.ts_agency_licences SET status = CASE WHEN _approve THEN 'valid' ELSE 'suspended' END, last_checked_at = now(),
         note = coalesce(nullif(trim(_note), ''), CASE WHEN _approve THEN 'Verified with the authority' ELSE 'Suspended' END), updated_at = now()
   WHERE provider_id = _provider;
  UPDATE public.ts_cases SET status = CASE WHEN _approve THEN 'resolved' ELSE status END, outcome = CASE WHEN _approve THEN 'licence_verified' ELSE 'licence_suspended' END,
         outcome_note = _note, updated_at = now(), closed_at = CASE WHEN _approve THEN now() ELSE NULL END
   WHERE kind = 'agency_compliance' AND provider_id = _provider AND status IN ('open', 'investigating');
  PERFORM public.ts_event(c.id, CASE WHEN _approve THEN 'Renewed licence verified. Restrictions lifted.' ELSE 'Licence suspended: ' || _note END, 'parties', 'decision')
     FROM public.ts_cases c WHERE c.kind = 'agency_compliance' AND c.provider_id = _provider ORDER BY c.created_at DESC LIMIT 1;
  PERFORM public.ts_notify_user(u, 'service_provider', CASE WHEN _approve THEN 'Licence verified' ELSE 'Licence suspended' END,
          CASE WHEN _approve THEN 'Restrictions are lifted.' ELSE _note END, '/provider/trust');
  PERFORM public.ts_log(CASE WHEN _approve THEN 'licence_verified' ELSE 'licence_suspended' END, nm, _note);
  RETURN jsonb_build_object('ok', true);
END $$;

-- ================================================================== case creation (incidents, SOS, missing)
CREATE OR REPLACE FUNCTION public.ts_open_case(_kind text, _placement uuid, _title text, _severity text, _role text, _data jsonb, _confidential boolean)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.placements%ROWTYPE; cid uuid; seq int; sla interval;
BEGIN
  SELECT * INTO p FROM public.placements WHERE id = _placement;
  sla := CASE _severity WHEN 'critical' THEN interval '1 hour' WHEN 'high' THEN interval '4 hours' WHEN 'medium' THEN interval '2 days' ELSE interval '5 days' END;
  INSERT INTO public.ts_cases(kind, title, severity, placement_id, worker_id, employer_id, created_by_role, officer, sla_due_at, data, confidential)
  VALUES (_kind, _title, _severity, _placement, p.worker_id, p.employer_id, _role, public.ts_next_officer(), now() + sla, coalesce(_data, '{}'::jsonb), _confidential)
  RETURNING id INTO cid;
  PERFORM public.ts_event(cid, 'Case opened. Case officer assigned: ' || (SELECT officer FROM public.ts_cases WHERE id = cid) || '.', 'naya');
  PERFORM public.ts_log('case_opened', (SELECT code FROM public.ts_cases WHERE id = cid), _title);
  RETURN cid;
END $$;
CREATE OR REPLACE FUNCTION public.ts_tg_case_code() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.code IS NULL THEN NEW.code := 'TS-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('public.ts_case_seq')::text, 4, '0'); END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS ts_case_code ON public.ts_cases;
CREATE TRIGGER ts_case_code BEFORE INSERT ON public.ts_cases FOR EACH ROW EXECUTE FUNCTION public.ts_tg_case_code();

-- Consular notification (Hour 0) + government report records. Nothing leaves the prototype.
CREATE OR REPLACE FUNCTION public.ts_government_notices(_case uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.ts_cases%ROWTYPE; r public.ts_country_rules; wn text;
BEGIN
  SELECT * INTO c FROM public.ts_cases WHERE id = _case;
  r := public.ts_rule(public.ts_country_of(c.placement_id));
  SELECT full_name INTO wn FROM public.workers WHERE id = c.worker_id;
  INSERT INTO public.ts_notifications(case_id, recipient, channel, is_authority, status, sent_at, target_at, repeat_at, body)
  VALUES (_case, r.consulate, 'email + portal (simulated)', true, 'delivered', now() + interval '20 seconds', now() + make_interval(mins => r.consular_target_minutes),
          now() + make_interval(hours => r.consular_repeat_hours), c.title || ' — Indonesian citizen ' || coalesce(wn, '') || '. Case ' || c.code || '.');
  PERFORM public.ts_event(_case, 'Hour 0: ' || r.consulate || ' notified (simulated, delivered in 20 seconds; target ' || r.consular_target_minutes || ' min). Repeat in ' || r.consular_repeat_hours || ' h if no response.', 'naya', 'notification');
  INSERT INTO public.ts_reports(case_id, authority, title, filed_by, deadline_at, status, signature)
  VALUES (_case, r.consulate, 'Consular notification report', 'naya', now() + make_interval(mins => r.consular_target_minutes), 'sent', upper(substr(md5(_case::text || 'consular'), 1, 16)));
  IF c.kind IN ('missing', 'injured', 'detained') AND r.employer_files_report THEN
    INSERT INTO public.ts_reports(case_id, authority, title, filed_by, deadline_at, status)
    VALUES (_case, r.authority, CASE c.kind WHEN 'missing' THEN 'Missing worker report' WHEN 'injured' THEN 'Work injury / death report' ELSE 'Arrest or detention notice' END,
            'employer', now() + make_interval(hours => r.missing_deadline_hours), 'awaiting_employer');
    PERFORM public.ts_event(_case, 'Pre-filled ' || r.authority || ' report generated. The employer must file it through the government portal by ' ||
            to_char(now() + make_interval(hours => r.missing_deadline_hours), 'DD Mon HH24:MI') || ' and upload proof of submission.', 'parties', 'report');
  END IF;
END $$;

-- Employer / agency incident buttons and worker SOS.
CREATE OR REPLACE FUNCTION public.naya_ts_report_incident(_placement uuid, _kind text, _note text, _data jsonb DEFAULT '{}'::jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE party text; p public.placements%ROWTYPE; cid uuid; r public.ts_country_rules; hrs numeric; wn text; title text; dispute boolean; who text[];
BEGIN
  party := public.naya_placement_party(_placement);
  IF party IS NULL OR party = 'worker' THEN RAISE EXCEPTION 'Only the employer, the agencies or Naya can report this'; END IF;
  IF _kind NOT IN ('missing', 'injured', 'died', 'detained') THEN RAISE EXCEPTION 'Unknown incident'; END IF;
  SELECT * INTO p FROM public.placements WHERE id = _placement;
  SELECT full_name INTO wn FROM public.workers WHERE id = p.worker_id;
  IF EXISTS (SELECT 1 FROM public.ts_cases WHERE placement_id = _placement AND kind = CASE WHEN _kind = 'died' THEN 'injured' ELSE _kind END AND status IN ('open', 'investigating')) THEN
    RAISE EXCEPTION 'A case is already open for this worker';
  END IF;
  r := public.ts_rule(public.ts_country_of(_placement));
  IF _kind = 'missing' AND (coalesce(_data->>'last_contact_at', '') = '' OR coalesce(trim(_data->>'last_location'), '') = '' OR coalesce(trim(_data->>'contact_attempts'), '') = '') THEN
    RAISE EXCEPTION 'Add when and where you last had contact, and how you tried to reach the worker';
  END IF;
  IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Describe what happened'; END IF;
  title := CASE _kind WHEN 'missing' THEN 'Worker whereabouts unconfirmed: ' WHEN 'injured' THEN 'Worker injured: ' WHEN 'died' THEN 'Worker died: ' ELSE 'Worker arrested or detained: ' END || coalesce(wn, '');
  dispute := EXISTS (SELECT 1 FROM public.ts_cases WHERE placement_id = _placement AND kind IN ('salary', 'contract', 'illegal_fee') AND status IN ('open', 'investigating'))
          OR EXISTS (SELECT 1 FROM public.ts_salary WHERE placement_id = _placement AND payday < now() AND coalesce(paid_amount, 0) < contract_amount - deductions);
  cid := public.ts_open_case(CASE WHEN _kind = 'died' THEN 'injured' ELSE _kind END, _placement, title, 'critical', party,
                             coalesce(_data, '{}'::jsonb) || jsonb_build_object('reported_by', party, 'note', _note, 'died', _kind = 'died', 'dispute_at_report', dispute), false);
  PERFORM public.ts_event(cid, 'Reported by ' || public.ts_actor() || ' (' || CASE party WHEN 'ea' THEN 'destination agency' WHEN 'p3mi' THEN 'Indonesian agency' ELSE party END || '): ' || trim(_note)
    || CASE WHEN _kind = 'missing' THEN '. Last contact: ' || to_char((_data->>'last_contact_at')::timestamptz AT TIME ZONE 'Asia/Singapore', 'DD Mon HH24:MI') || ' at ' || (_data->>'last_location')
         || '. Contact attempts: ' || (_data->>'contact_attempts')
         || coalesce('. Passport and belongings: ' || nullif(trim(_data->>'passport'), ''), '')
         || coalesce('. Disputes known to the reporter: ' || nullif(trim(_data->>'disputes'), ''), '')
         || coalesce('. Evidence: ' || nullif(trim(_data->>'evidence'), ''), '') ELSE '' END, 'parties', 'evidence');
  IF _kind = 'missing' THEN
    -- Verification Window: 24 h, shortened when the legal reporting deadline is sooner. Never labelled a runaway.
    hrs := 24;  -- internal investigation window; the statutory reporting deadline is tracked separately on the report
    UPDATE public.ts_cases SET window_started_at = now(), window_ends_at = now() + make_interval(hours => hrs::int), status = 'investigating' WHERE id = cid;
    PERFORM public.ts_event(cid, 'Internal verification window started: ' || hrs || ' hours. Hour 0–2: contact the worker. Hour 2–24: review salary, complaints, SOS and risk history. The worker is not labelled as a runaway. The statutory reporting deadline is separate (see Government reporting).', 'parties');
    IF dispute THEN PERFORM public.ts_event(cid, 'Note: an unpaid salary or contract dispute was already open when the employer reported the worker missing.', 'naya'); END IF;
  END IF;
  PERFORM public.ts_government_notices(cid);
  who := ARRAY['naya', 'p3mi', 'ea'];
  IF party <> 'employer' THEN who := who || ARRAY['employer']; END IF;
  IF _kind IN ('injured', 'died') THEN who := who || ARRAY['insurer']; END IF;
  PERFORM public.ts_notify(cid, who, title, 'Case ' || (SELECT code FROM public.ts_cases WHERE id = cid) || ' opened. Officer assigned.');
  RETURN jsonb_build_object('case_id', cid, 'code', (SELECT code FROM public.ts_cases WHERE id = cid));
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_sos(_message text DEFAULT NULL, _voice boolean DEFAULT false, _type text DEFAULT 'other', _share_location boolean DEFAULT false) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE wid uuid; p public.placements%ROWTYPE; cid uuid; wn text;
BEGIN
  wid := public.naya_my_worker_id();
  IF wid IS NULL THEN RAISE EXCEPTION 'Only workers can send an SOS'; END IF;
  SELECT * INTO p FROM public.placements WHERE worker_id = wid AND status IN ('onboarding', 'arrived', 'employed') ORDER BY created_at DESC LIMIT 1;
  SELECT full_name INTO wn FROM public.workers WHERE id = wid;
  -- Confidential: the employer is NOT notified and cannot see the worker's message.
  cid := public.ts_open_case('sos', p.id, 'SOS from ' || wn, 'critical', 'worker',
          jsonb_build_object('message', _message, 'voice', _voice, 'incident_type', _type, 'location_shared_once', _share_location), true);
  UPDATE public.ts_cases SET worker_id = wid WHERE id = cid;
  PERFORM public.ts_event(cid, 'SOS activated by the worker' || CASE WHEN _voice THEN ' with a voice recording' ELSE '' END ||
          coalesce('. Message: “' || nullif(trim(_message), '') || '”', '') || '. Incident: ' || replace(coalesce(_type, 'other'), '_', ' ') || '. ' || CASE WHEN _share_location THEN 'Location sent with the SOS.' ELSE 'Worker chose not to share location.' END, 'naya', 'evidence');
  PERFORM public.ts_event(cid, 'Naya received your SOS. A case officer will call you now. If you are in immediate danger, call 999 (Singapore police).', 'worker', 'contact');
  IF p.id IS NOT NULL THEN PERFORM public.ts_government_notices(cid); END IF;
  PERFORM public.ts_notify(cid, ARRAY['naya', 'p3mi'], 'SOS from a worker', 'Case ' || (SELECT code FROM public.ts_cases WHERE id = cid) || '. Respond within 1 hour.');
  RETURN jsonb_build_object('case_id', cid, 'code', (SELECT code FROM public.ts_cases WHERE id = cid));
END $$;

-- ================================================================== worker: contract, workplace, welfare, payday, fees
CREATE OR REPLACE FUNCTION public.ts_my_placement() RETURNS uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT id FROM public.placements WHERE worker_id = public.naya_my_worker_id() AND status IN ('onboarding', 'arrived', 'employed') ORDER BY created_at DESC LIMIT 1
$$;

CREATE OR REPLACE FUNCTION public.naya_ts_confirm_contract(_answers jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; c public.ts_contracts%ROWTYPE; mm text[] := '{}'; k text; cid uuid;
BEGIN
  pid := public.ts_my_placement();
  IF pid IS NULL THEN RAISE EXCEPTION 'No active employment'; END IF;
  SELECT * INTO c FROM public.ts_contracts WHERE placement_id = pid;
  IF NOT FOUND THEN RAISE EXCEPTION 'Contract not found'; END IF;
  FOR k IN SELECT jsonb_object_keys(c.official) LOOP
    IF coalesce((_answers->k->>'same')::boolean, true) = false THEN mm := mm || k; END IF;
  END LOOP;
  UPDATE public.ts_contracts SET worker = _answers, confirmed_at = now(), mismatches = mm WHERE placement_id = pid;
  PERFORM public.ts_log('contract_confirmed', (SELECT code FROM public.placements WHERE id = pid), CASE WHEN cardinality(mm) = 0 THEN 'All fields match' ELSE 'Mismatch: ' || array_to_string(mm, ', ') END);
  IF cardinality(mm) > 0 THEN
    cid := public.ts_open_case('contract', pid, 'Contract mismatch reported by the worker', 'high', 'worker',
            jsonb_build_object('fields', mm, 'answers', _answers), true);
    PERFORM public.ts_event(cid, 'Three-way check: the worker''s answers differ from the official contract on ' || array_to_string(mm, ', ') || '.', 'naya', 'evidence');
    PERFORM public.ts_event(cid, 'Private contact: a Naya officer will call the worker privately before anyone else is told.', 'naya', 'contact');
    PERFORM public.ts_event(cid, 'Thank you. Some details are different from your contract. A Naya officer will contact you privately; your employer is not told what you said.', 'worker', 'contact');
    PERFORM public.ts_notify(cid, ARRAY['naya'], 'Contract mismatch', 'Worker reported different terms. Contact the worker privately.');
  END IF;
  RETURN jsonb_build_object('mismatches', mm, 'case_id', cid);
END $$;

-- Haversine distance in metres.
CREATE OR REPLACE FUNCTION public.ts_distance(lat1 numeric, lng1 numeric, lat2 numeric, lng2 numeric) RETURNS int LANGUAGE sql IMMUTABLE AS $$
  SELECT round(6371000 * 2 * asin(sqrt(power(sin(radians((lat2 - lat1) / 2)), 2) + cos(radians(lat1)) * cos(radians(lat2)) * power(sin(radians((lng2 - lng1) / 2)), 2))))::int
$$;
-- Worker submits the 3 photos. Capture time + GPS are taken only at the moment each photo is taken (no tracking).
CREATE OR REPLACE FUNCTION public.naya_ts_submit_workplace(_photos jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; chk public.ts_workplace_checks%ROWTYPE; wp public.ts_workplaces%ROWTYPE; lat numeric; lng numeric; d int; face int; st text; note text; cid uuid; off int;
BEGIN
  pid := public.ts_my_placement();
  SELECT * INTO chk FROM public.ts_workplace_checks WHERE placement_id = pid AND status IN ('requested', 'flagged') ORDER BY requested_at DESC LIMIT 1;
  IF NOT FOUND THEN RAISE EXCEPTION 'No photo request is open'; END IF;
  SELECT * INTO wp FROM public.ts_workplaces WHERE placement_id = pid;
  off := coalesce(chk.sim_offset_m, 60);
  -- simulated GPS at capture: offset north-east of the registered address
  lat := wp.lat + (off / 111320.0) * 0.6; lng := wp.lng + (off / 111320.0) * 0.8;
  d := public.ts_distance(wp.lat, wp.lng, lat, lng);
  face := CASE WHEN off > 500 THEN 91 ELSE 96 END;
  IF d <= (public.naya_setting(public.ts_country_of(pid), 'workplace.radius_m'))::text::int THEN
    st := 'matched';
    note := 'AI-assisted review (simulated): entrance photo matches the registered block; room photo shows a bed, window and door lock; selfie matches the worker''s ID photo.';
  ELSE
    st := 'mismatch';
    note := 'AI-assisted review (simulated): street sign reads a different street from the registered address. Photos were taken ' || round(d / 1000.0, 1) || ' km away.';
  END IF;
  UPDATE public.ts_workplace_checks SET status = st, photos = _photos || jsonb_build_object('gps', jsonb_build_object('lat', round(lat, 5), 'lng', round(lng, 5)), 'captured_at', now()),
         distance_m = d, face_score = face, ai_note = note, submitted_at = now() WHERE id = chk.id;
  PERFORM public.ts_log('workplace_photos_' || st, (SELECT code FROM public.placements WHERE id = pid), d || ' m from the registered address');
  IF st = 'mismatch' THEN
    cid := public.ts_open_case('workplace', pid, 'Workplace address mismatch', 'high', 'system',
            jsonb_build_object('check_id', chk.id, 'distance_m', d, 'registered', wp.address), false);
    PERFORM public.ts_event(cid, 'Workplace photos taken ' || d || ' m from the registered address (' || wp.address || '). Face match ' || face || '%. ' || note, 'parties', 'evidence');
    PERFORM public.ts_event(cid, 'Manual review needed: check whether the worker is working at an unregistered address.', 'naya');
    PERFORM public.ts_notify(cid, ARRAY['naya', 'ea'], 'Workplace address mismatch', 'Photos taken ' || round(d / 1000.0, 1) || ' km from the registered workplace.');
  END IF;
  RETURN jsonb_build_object('status', st, 'distance_m', d, 'face_score', face, 'note', note, 'case_id', cid);
END $$;
-- Safe alternative for workers who cannot take photos.
CREATE OR REPLACE FUNCTION public.naya_ts_workplace_alternative(_reason text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; cid uuid;
BEGIN
  pid := public.ts_my_placement();
  UPDATE public.ts_workplace_checks SET status = 'alternative', reviewed_note = _reason, submitted_at = now()
   WHERE placement_id = pid AND status IN ('requested', 'flagged');
  cid := public.ts_open_case('workplace', pid, 'Worker cannot submit workplace photos', 'medium', 'worker', jsonb_build_object('reason', _reason), true);
  PERFORM public.ts_event(cid, 'The worker asked for a safe alternative: ' || coalesce(nullif(trim(_reason), ''), 'no reason given') || '. Arrange a private video call.', 'naya', 'contact');
  PERFORM public.ts_event(cid, 'Thank you. A Naya officer will arrange a private video call with you instead. Your employer is not told.', 'worker', 'contact');
  PERFORM public.ts_notify(cid, ARRAY['naya'], 'Workplace check: safe alternative requested', 'Arrange a private call with the worker.');
  RETURN jsonb_build_object('case_id', cid);
END $$;
-- Photos matched or accepted: release the first-day payouts and NAYA's confirmation of the first salary.
CREATE OR REPLACE FUNCTION public.ts_workplace_passed() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.status IN ('matched', 'accepted') AND OLD.status NOT IN ('matched', 'accepted') THEN
    PERFORM public.naya_refresh_placement(NEW.placement_id);
    PERFORM public.ts_log('first_salary_confirmation_released', (SELECT code FROM public.placements WHERE id = NEW.placement_id), 'Workplace photos ' || NEW.status);
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS ts_workplace_passed ON public.ts_workplace_checks;
CREATE TRIGGER ts_workplace_passed AFTER UPDATE OF status ON public.ts_workplace_checks FOR EACH ROW EXECUTE FUNCTION public.ts_workplace_passed();

CREATE OR REPLACE FUNCTION public.naya_ts_welfare(_kind text, _period text, _answer text, _note text DEFAULT NULL) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; cid uuid; wn text;
BEGIN
  pid := public.ts_my_placement();
  IF _answer NOT IN ('well', 'problem', 'help') THEN RAISE EXCEPTION 'Choose an answer'; END IF;
  UPDATE public.ts_welfare SET status = 'answered', answer = _answer, note = _note, answered_at = now()
   WHERE placement_id = pid AND kind = _kind AND period = _period;
  IF NOT FOUND THEN RAISE EXCEPTION 'No check-in is due'; END IF;
  SELECT full_name INTO wn FROM public.workers WHERE id = public.naya_my_worker_id();
  PERFORM public.ts_log('welfare_' || _answer, wn, _kind || ' ' || _period);
  IF _answer IN ('problem', 'help') THEN
    cid := public.ts_open_case('welfare', pid, CASE WHEN _answer = 'help' THEN 'Worker needs help' ELSE 'Worker reports a problem' END,
            CASE WHEN _answer = 'help' THEN 'high' ELSE 'medium' END, 'worker', jsonb_build_object('check_in', _kind || ' ' || _period, 'note', _note), true);
    PERFORM public.ts_event(cid, 'Welfare check-in (' || _period || '): “' || CASE _answer WHEN 'help' THEN 'I need help' ELSE 'I have a problem' END || '”' ||
            coalesce('. Note: ' || nullif(trim(_note), ''), '') || '. Confidential: not shared with the employer.', 'naya', 'evidence');
    PERFORM public.ts_event(cid, 'Thank you for telling us. A Naya officer will contact you privately.', 'worker', 'contact');
    PERFORM public.ts_notify(cid, ARRAY['naya'], 'Welfare check-in: ' || CASE WHEN _answer = 'help' THEN 'worker needs help' ELSE 'worker has a problem' END, wn);
  END IF;
  RETURN jsonb_build_object('case_id', cid);
END $$;

-- First-week video interview, run by a Naya officer: is she at the registered workplace, doing the job in her contract?
CREATE OR REPLACE FUNCTION public.naya_ts_week1_interview(_placement uuid, _workplace_ok boolean, _job_ok boolean, _note text DEFAULT NULL) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE ok boolean; cid uuid; wn text;
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Only Naya officers record the interview'; END IF;
  ok := coalesce(_workplace_ok, false) AND coalesce(_job_ok, false);
  UPDATE public.ts_welfare SET status = 'answered', answer = CASE WHEN ok THEN 'well' ELSE 'problem' END, note = nullif(trim(coalesce(_note, '')), ''), answered_at = now()
   WHERE placement_id = _placement AND kind = 'week1_video' AND status IN ('due', 'missed');
  IF NOT FOUND THEN RAISE EXCEPTION 'No first-week interview is due for this worker'; END IF;
  SELECT worker_name INTO wn FROM public.placements WHERE id = _placement;
  PERFORM public.ts_log('week1_interview_' || CASE WHEN ok THEN 'ok' ELSE 'problem' END, wn,
          'Workplace ' || CASE WHEN _workplace_ok THEN 'confirmed' ELSE 'NOT confirmed' END || '; job tasks ' || CASE WHEN _job_ok THEN 'confirmed' ELSE 'NOT confirmed' END);
  IF NOT ok THEN
    cid := public.ts_open_case('welfare', _placement, 'First-week interview: ' || CASE WHEN NOT coalesce(_workplace_ok, false) THEN 'not at the registered workplace' ELSE 'job differs from the contract' END,
            'high', 'naya', jsonb_build_object('check_in', 'week1_video', 'note', _note), true);
    PERFORM public.ts_event(cid, 'First-week video interview by a Naya officer. Workplace: ' || CASE WHEN _workplace_ok THEN 'confirmed' ELSE 'not confirmed' END ||
            '. Job tasks: ' || CASE WHEN _job_ok THEN 'as in the contract' ELSE 'different from the contract' END || coalesce('. Note: ' || nullif(trim(_note), ''), '') || '. Confidential: not shared with the employer.', 'naya', 'evidence');
    PERFORM public.ts_notify(cid, ARRAY['naya'], 'First-week interview found a problem', wn);
  END IF;
  RETURN jsonb_build_object('ok', ok, 'case_id', cid);
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_review_workplace(_placement uuid, _decision text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE w public.ts_workplace_checks%ROWTYPE; cid uuid; wn text;
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Only Naya officers review workplace photos'; END IF;
  SELECT * INTO w FROM public.ts_workplace_checks WHERE placement_id = _placement ORDER BY requested_at DESC LIMIT 1;
  IF w.id IS NULL THEN RAISE EXCEPTION 'No workplace check for this worker'; END IF;
  SELECT worker_name INTO wn FROM public.placements WHERE id = _placement;
  IF _decision = 'approve' THEN
    UPDATE public.ts_workplace_checks SET status = 'accepted' WHERE id = w.id;
    PERFORM public.ts_log('workplace_photos_approved', wn, 'Approved by a Naya officer (was ' || w.status || ')');
    UPDATE public.ts_welfare wf SET call_slots = (SELECT jsonb_agg(to_jsonb(d + h) ORDER BY h)
             FROM (SELECT (date_trunc('day', (wf.due_at AT TIME ZONE 'UTC') + interval '8 hours') - interval '8 hours') AT TIME ZONE 'UTC' AS d) b,
                  unnest(ARRAY[interval '10 hours', interval '14 hours', interval '19 hours']) h)
     WHERE wf.placement_id = _placement AND wf.kind = 'week1_video' AND wf.status = 'due' AND wf.call_at IS NULL;
    IF FOUND THEN
      PERFORM public.ts_notify_user((SELECT wk.user_id FROM public.placements p JOIN public.workers wk ON wk.id = p.worker_id WHERE p.id = _placement), 'worker',
              'Choose a time for your video call', 'Your workplace photos are approved. Pick a time for your private first-week video call with Naya.', '/worker/safety');
    END IF;
  ELSIF _decision = 'remind' THEN
    UPDATE public.ts_workplace_checks SET reminded_at = now() WHERE id = w.id;
    PERFORM public.ts_notify_user((SELECT wk.user_id FROM public.placements p JOIN public.workers wk ON wk.id = p.worker_id WHERE p.id = _placement), 'worker',
            'Reminder: take your workplace photos', 'Open Safety & Help and take the 3 photos in the app.', '/worker/safety');
  ELSIF _decision = 'investigate' THEN
    SELECT id INTO cid FROM public.ts_cases WHERE placement_id = _placement AND kind = 'workplace' AND status NOT IN ('closed', 'resolved') ORDER BY created_at DESC LIMIT 1;
    IF cid IS NULL THEN
      cid := public.ts_open_case('workplace', _placement, 'Workplace photos need checking: ' || CASE WHEN w.status = 'flagged' THEN 'no photos after 72 hours' WHEN coalesce(w.distance_m, 0) > 500 THEN 'taken ' || w.distance_m || ' m away' ELSE w.status END,
              'high', 'naya', jsonb_build_object('check_id', w.id), true);
      PERFORM public.ts_event(cid, 'Opened by a Naya officer from the photo review. Contact the worker privately and confirm where she is working. Confidential: not shared with the employer.', 'naya');
    END IF;
  ELSE RAISE EXCEPTION 'Unknown decision'; END IF;
  RETURN jsonb_build_object('ok', true, 'case_id', cid);
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_week1_book(_at timestamptz, _channel text DEFAULT 'in_app') RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE wid uuid; r public.ts_welfare%ROWTYPE; wn text; lt timestamp; u uuid; how text;
BEGIN
  wid := public.naya_my_worker_id();
  IF wid IS NULL THEN RAISE EXCEPTION 'Only workers can book this call'; END IF;
  IF _channel NOT IN ('whatsapp', 'in_app') THEN RAISE EXCEPTION 'Choose WhatsApp or in-app video call'; END IF;
  SELECT wf.* INTO r FROM public.ts_welfare wf JOIN public.placements p ON p.id = wf.placement_id
   WHERE p.worker_id = wid AND wf.kind = 'week1_video' AND wf.status = 'due' AND wf.call_slots IS NOT NULL
   ORDER BY wf.due_at DESC LIMIT 1;
  IF r.id IS NULL THEN RAISE EXCEPTION 'No video call to book'; END IF;
  IF _at IS NULL OR _at < now() + interval '30 minutes' THEN RAISE EXCEPTION 'Please choose a time at least 30 minutes from now'; END IF;
  IF _at > now() + interval '15 days' THEN RAISE EXCEPTION 'Please choose a day in the next 2 weeks'; END IF;
  lt := (_at AT TIME ZONE 'UTC') + interval '8 hours';
  IF extract(hour FROM lt) < 9 OR extract(hour FROM lt) > 21 THEN RAISE EXCEPTION 'Please choose a time between 9 am and 9 pm'; END IF;
  UPDATE public.ts_welfare SET call_at = _at, due_at = _at, call_channel = _channel WHERE id = r.id;
  SELECT worker_name INTO wn FROM public.placements WHERE id = r.placement_id;
  how := CASE WHEN _channel = 'whatsapp' THEN 'WhatsApp video call' ELSE 'in-app video call' END;
  PERFORM public.ts_log('week1_call_booked', wn, 'Video call booked for ' || to_char(lt, 'DD Mon HH24:MI') || ' (SGT), ' || how);
  FOR u IN SELECT ur.user_id FROM public.user_roles ur WHERE ur.role = 'admin'
           AND NOT EXISTS (SELECT 1 FROM public.admin_finance_users f WHERE f.user_id = ur.user_id) LOOP
    PERFORM public.ts_notify_user(u, NULL, 'First-week video call booked: ' || wn,
            wn || ' chose ' || to_char(lt, 'Dy FMDD Mon, FMHH12:MI am') || ' (Singapore time) by ' || how || '. Prepare the private check-in call.', '/admin/trust?tab=checks');
  END LOOP;
  RETURN jsonb_build_object('ok', true, 'call_at', _at, 'channel', _channel);
END $$;

-- After payday: did the worker receive the salary in full, partially, or not at all?
CREATE OR REPLACE FUNCTION public.naya_ts_salary_answer(_period text, _answer text, _received numeric DEFAULT NULL) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; s public.ts_salary%ROWTYPE; cid uuid; due numeric;
BEGIN
  pid := public.ts_my_placement();
  IF _answer NOT IN ('full', 'partial', 'none') THEN RAISE EXCEPTION 'Choose an answer'; END IF;
  IF _answer = 'partial' AND (_received IS NULL OR _received < 0) THEN RAISE EXCEPTION 'Enter how much you received'; END IF;
  UPDATE public.ts_salary SET worker_answer = _answer, worker_answered_at = now(),
         worker_received = CASE _answer WHEN 'full' THEN contract_amount - deductions WHEN 'none' THEN 0 ELSE _received END
   WHERE placement_id = pid AND period = _period RETURNING * INTO s;
  IF NOT FOUND THEN RAISE EXCEPTION 'No salary for that month'; END IF;
  due := s.contract_amount - s.deductions;
  PERFORM public.ts_log('salary_answer_' || _answer, (SELECT code FROM public.placements WHERE id = pid), _period);
  -- First salary: NAYA does not confirm it until the workplace photo check has passed (Framework Draft 3, section 5).
  IF _period = (SELECT min(period) FROM public.ts_salary WHERE placement_id = pid)
     AND NOT EXISTS (SELECT 1 FROM public.ts_workplace_checks w WHERE w.placement_id = pid AND w.status IN ('matched', 'accepted')) THEN
    PERFORM public.ts_log('first_salary_confirmation_held', (SELECT code FROM public.placements WHERE id = pid), _period || ': workplace photos not yet confirmed');
    PERFORM public.ts_notify_user(auth.uid(), 'worker', 'First salary: waiting for your workplace photos',
            'Thank you for your answer. Naya confirms your first salary after your 3 workplace photos are checked.', '/worker/safety');
  END IF;
  SELECT id INTO cid FROM public.ts_cases WHERE placement_id = pid AND kind = 'salary' AND status IN ('open', 'investigating') ORDER BY created_at DESC LIMIT 1;
  IF _answer <> 'full' THEN
    IF cid IS NULL THEN
      cid := public.ts_open_case('salary', pid, 'Salary ' || CASE WHEN _answer = 'none' THEN 'not received' ELSE 'partly received' END || ' (' || _period || ')', 'high', 'worker',
              jsonb_build_object('period', _period), false);
      PERFORM public.ts_notify(cid, ARRAY['naya', 'employer', 'insurer'], 'Salary abnormality', 'Salary for ' || _period || ' reported as ' || CASE WHEN _answer = 'none' THEN 'not received' ELSE 'partly received' END || '.');
    END IF;
    PERFORM public.ts_event(cid, 'Worker confirmation for ' || _period || ': ' || CASE WHEN _answer = 'none' THEN 'salary not received' ELSE 'salary partly received (S$' || coalesce(_received, 0) || ')' END ||
            '. Employer record: ' || CASE WHEN s.paid_amount IS NULL THEN 'no payment recorded' ELSE 'S$' || s.paid_amount || ' recorded' END || '. Three-way check: contract S$' || due || '.', 'parties', 'evidence');
  ELSIF cid IS NOT NULL THEN
    PERFORM public.ts_event(cid, 'Worker confirms the salary for ' || _period || ' was received in full.', 'parties', 'evidence');
  END IF;
  RETURN jsonb_build_object('case_id', cid);
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_declare_fees(_items jsonb, _debt numeric) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; p public.placements%ROWTYPE; r public.ts_country_rules; ri public.ts_country_rules; tot numeric := 0; tot_id numeric := 0; lim numeric; lim_sg numeric; sal numeric; it jsonb; did uuid; cid uuid; flag boolean;
BEGIN
  pid := public.ts_my_placement();
  IF pid IS NULL THEN RAISE EXCEPTION 'No active employment'; END IF;
  SELECT * INTO p FROM public.placements WHERE id = pid;
  r := public.ts_rule(public.ts_country_of(pid));
  ri := public.ts_rule('Indonesia');
  SELECT coalesce(salary_amount, 0) INTO sal FROM public.workers WHERE id = p.worker_id;
  -- Rupiah payments were made on the Indonesian side; SGD payments to the destination agency.
  -- Demo exchange rate: IDR 11,845 = S$1 (configurable later).
  FOR it IN SELECT * FROM jsonb_array_elements(_items) LOOP
    IF it->>'currency' = 'IDR' THEN tot_id := tot_id + coalesce((it->>'amount')::numeric, 0) / 11845.0;
    ELSE tot := tot + coalesce((it->>'amount')::numeric, 0); END IF;
  END LOOP;
  tot_id := round(tot_id, 2);
  -- Limits: Indonesian side 0 for domestic workers (BP2MI Reg. 9/2020);
  --         destination agency per country rule (Singapore: 1 month's salary per contract year, max 2 months).
  lim_sg := coalesce(r.fee_limit_sgd, 0) + coalesce(r.fee_limit_months * sal, 0);
  flag := tot_id > coalesce(ri.fee_limit_sgd, 0) OR tot > lim_sg OR coalesce(_debt, 0) > 0 AND tot_id + tot + _debt > lim_sg + coalesce(ri.fee_limit_sgd, 0);
  tot := round(tot + tot_id, 2);
  lim := lim_sg + coalesce(ri.fee_limit_sgd, 0);
  INSERT INTO public.ts_fee_declarations(placement_id, items, debt_outstanding, total_sgd, limit_sgd, paid_in_indonesia_sgd, flagged, status)
  VALUES (pid, _items, coalesce(_debt, 0), tot, lim, tot_id, flag, CASE WHEN flag THEN 'evidence_requested' ELSE 'submitted' END) RETURNING id INTO did;
  PERFORM public.ts_log('fees_declared', p.code, 'S$' || tot || ' declared, limit S$' || lim);
  IF flag THEN
    cid := public.ts_open_case('illegal_fee', pid, 'Possible illegal placement fee', 'high', 'worker',
            jsonb_build_object('declaration_id', did, 'total_sgd', tot, 'limit_sgd', lim, 'debt', _debt), true);
    UPDATE public.ts_cases SET provider_id = p.origin_provider_id WHERE id = cid;
    UPDATE public.ts_fee_declarations SET case_id = cid WHERE id = did;
    PERFORM public.ts_event(cid, 'Worker declared S$' || tot || ' in recruitment fees: S$' || tot_id || ' paid in Indonesia (limit S$' || coalesce(ri.fee_limit_sgd, 0) || ' for domestic workers) and S$' || (tot - tot_id) || ' to the destination agency (limit S$' || lim_sg || ')' || CASE WHEN coalesce(_debt, 0) > 0 THEN ' and S$' || _debt || ' still owed' ELSE '' END || '. Receipts attached where given.', 'naya', 'evidence');
    PERFORM public.ts_event(cid, 'Evidence requested from the agency: fee breakdown, receipts and the worker''s signed cost statement. Then Legal review.', 'parties');
    PERFORM public.ts_notify(cid, ARRAY['naya', 'agency'], 'Fee evidence requested', 'A worker declared recruitment fees above the legal limit. Upload your fee records.');
    PERFORM public.ts_event(cid, 'Thank you. The fees you declared may be above the legal limit. Naya''s Legal team is reviewing it. You do not need to do anything else now.', 'worker', 'contact');
  END IF;
  RETURN jsonb_build_object('total_sgd', tot, 'limit_sgd', lim, 'flagged', flag, 'case_id', cid);
END $$;

-- Agency uploads fee evidence for Legal review.
CREATE OR REPLACE FUNCTION public.naya_ts_fee_evidence(_case uuid, _evidence text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.ts_cases%ROWTYPE;
BEGIN
  SELECT * INTO c FROM public.ts_cases WHERE id = _case;
  IF c.provider_id IS NULL OR c.provider_id NOT IN (SELECT public.naya_my_provider_ids()) THEN RAISE EXCEPTION 'Not your case'; END IF;
  IF coalesce(trim(_evidence), '') = '' THEN RAISE EXCEPTION 'Describe the evidence'; END IF;
  UPDATE public.ts_fee_declarations SET agency_evidence = _evidence, status = 'legal_review' WHERE case_id = _case;
  UPDATE public.ts_cases SET status = 'investigating', updated_at = now() WHERE id = _case;
  PERFORM public.ts_event(_case, 'Agency evidence: ' || _evidence || '. Sent to Legal review.', 'parties', 'evidence');
  PERFORM public.ts_notify(_case, ARRAY['naya'], 'Fee evidence received', 'Ready for Legal review.');
  PERFORM public.ts_log('fee_evidence', c.code, _evidence);
  RETURN jsonb_build_object('ok', true);
END $$;

-- ================================================================== employer: salary payments + filing
CREATE OR REPLACE FUNCTION public.naya_ts_record_salary(_salary uuid, _paid numeric, _deductions numeric, _deduction_note text, _evidence text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE s public.ts_salary%ROWTYPE; cid uuid; due numeric; late boolean;
BEGIN
  SELECT * INTO s FROM public.ts_salary WHERE id = _salary;
  IF public.naya_placement_party(s.placement_id) NOT IN ('employer', 'admin') THEN RAISE EXCEPTION 'Only the employer records salary payments'; END IF;
  IF _paid IS NULL OR _paid < 0 THEN RAISE EXCEPTION 'Enter the amount paid'; END IF;
  IF coalesce(_deductions, 0) > 0 AND coalesce(trim(_deduction_note), '') = '' THEN RAISE EXCEPTION 'Explain the deduction'; END IF;
  late := now() > s.payday + interval '1 day';
  UPDATE public.ts_salary SET paid_amount = _paid, deductions = coalesce(_deductions, 0), deduction_note = nullif(trim(_deduction_note), ''),
         paid_at = now(), evidence = coalesce(nullif(trim(_evidence), ''), 'Bank transfer (reference not given)') WHERE id = _salary;
  due := s.contract_amount - coalesce(_deductions, 0);
  PERFORM public.ts_log('salary_recorded', s.period, 'S$' || _paid || ' of S$' || due || CASE WHEN late THEN ' (late)' ELSE '' END);
  SELECT id INTO cid FROM public.ts_cases WHERE placement_id = s.placement_id AND kind = 'salary' AND status IN ('open', 'investigating') ORDER BY created_at DESC LIMIT 1;
  IF cid IS NOT NULL THEN
    PERFORM public.ts_event(cid, 'Employer recorded payment for ' || s.period || ': S$' || _paid || CASE WHEN coalesce(_deductions, 0) > 0 THEN ', deduction S$' || _deductions || ' (' || _deduction_note || ')' ELSE '' END ||
            '. Evidence: ' || coalesce(nullif(trim(_evidence), ''), 'none') || '. Waiting for the worker to confirm.', 'parties', 'evidence');
    PERFORM public.ts_notify(cid, ARRAY['worker'], 'Did you receive your salary?', 'Your employer says the ' || s.period || ' salary was paid. Please confirm.');
  END IF;
  -- Deductions above 10% of the salary are reviewed as unusual (demo rule).
  IF coalesce(_deductions, 0) > s.contract_amount * 0.10 AND cid IS NULL THEN
    cid := public.ts_open_case('salary', s.placement_id, 'Unusual salary deduction (' || s.period || ')', 'medium', 'system', jsonb_build_object('period', s.period), false);
    PERFORM public.ts_event(cid, 'Deduction of S$' || _deductions || ' (' || _deduction_note || ') is above 10% of the salary. Review needed.', 'parties', 'evidence');
    PERFORM public.ts_notify(cid, ARRAY['naya'], 'Unusual deduction', s.period);
    PERFORM public.ts_notify(cid, ARRAY['worker'], 'Please check your salary', 'Your employer deducted S$' || _deductions || ' (' || _deduction_note || ') from your ' || s.period || ' salary. Tell Naya if this is not right.');
  END IF;
  RETURN jsonb_build_object('ok', true, 'case_id', cid);
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_file_report(_report uuid, _evidence text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.ts_reports%ROWTYPE; c public.ts_cases%ROWTYPE;
BEGIN
  SELECT * INTO r FROM public.ts_reports WHERE id = _report;
  SELECT * INTO c FROM public.ts_cases WHERE id = r.case_id;
  IF public.naya_placement_party(c.placement_id) NOT IN ('employer', 'admin') THEN RAISE EXCEPTION 'Only the employer files this report'; END IF;
  IF coalesce(trim(_evidence), '') = '' THEN RAISE EXCEPTION 'Upload or enter the submission reference'; END IF;
  UPDATE public.ts_reports SET status = 'filed', evidence = _evidence, filed_at = now() WHERE id = _report;
  PERFORM public.ts_event(r.case_id, r.title || ' filed with ' || r.authority || '. Proof of submission: ' || _evidence ||
          CASE WHEN now() > r.deadline_at THEN ' (after the deadline)' ELSE '' END || '.', 'parties', 'report');
  PERFORM public.ts_log('report_filed', c.code, r.title || ': ' || _evidence);
  RETURN jsonb_build_object('ok', true);
END $$;

-- ================================================================== Naya case officer actions
CREATE OR REPLACE FUNCTION public.naya_ts_case_action(_case uuid, _action text, _note text DEFAULT NULL, _data jsonb DEFAULT '{}'::jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.ts_cases%ROWTYPE; p public.placements%ROWTYPE; v_kind text; pts int; subj_type text; subj uuid; unpaid boolean; lbl text; blk boolean;
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Only Naya case officers'; END IF;
  SELECT * INTO c FROM public.ts_cases WHERE id = _case;
  IF NOT FOUND THEN RAISE EXCEPTION 'Case not found'; END IF;
  SELECT * INTO p FROM public.placements WHERE id = c.placement_id;
  IF _action = 'assign' THEN
    UPDATE public.ts_cases SET officer = coalesce(nullif(trim(_note), ''), public.ts_actor()), updated_at = now() WHERE id = _case;
    PERFORM public.ts_event(_case, 'Assigned to ' || coalesce(nullif(trim(_note), ''), public.ts_actor()) || '.', 'naya');
  ELSIF _action = 'note' THEN
    IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Write a note'; END IF;
    PERFORM public.ts_event(_case, _note, coalesce(_data->>'visibility', 'naya'), 'note');
  ELSIF _action = 'contact' THEN
    -- Hour 0–2 contact attempt: reached / not reached
    PERFORM public.ts_event(_case, 'Contact attempt (' || coalesce(_data->>'channel', 'call') || '): ' ||
            CASE WHEN (_data->>'reached')::boolean THEN 'worker reached' ELSE 'no answer' END || coalesce('. ' || nullif(trim(_note), ''), '') || '.', 'naya', 'contact');
    UPDATE public.ts_cases SET status = 'investigating', data = data || jsonb_build_object('contact_attempts', coalesce((data->>'contact_attempts')::int, 0) + 1,
           'reached', (_data->>'reached')::boolean), updated_at = now() WHERE id = _case;
  ELSIF _action = 'request_employer' THEN
    -- Salary case: Naya asks the employer for proof of payment; the employer replies on its Cases tab.
    IF c.kind <> 'salary' THEN RAISE EXCEPTION 'Only salary cases ask the employer for proof of payment'; END IF;
    IF c.data ? 'employer_asked' THEN RAISE EXCEPTION 'The employer has already been asked'; END IF;
    PERFORM public.ts_event(_case, 'Naya asked the employer for proof of payment' || coalesce(': ' || nullif(trim(_note), ''), '') || '.', 'parties', 'contact');
    UPDATE public.ts_cases SET status = 'investigating', data = data || jsonb_build_object('employer_asked', now()), updated_at = now() WHERE id = _case;
    PERFORM public.ts_notify(_case, ARRAY['employer'], 'Naya needs proof of salary payment', 'Case ' || c.code || ': reply in Trust & Safety → Cases.');
  ELSIF _action = 'consular_response' THEN
    UPDATE public.ts_notifications SET status = 'acknowledged' WHERE case_id = _case AND is_authority;
    PERFORM public.ts_event(_case, 'Consular office acknowledged the notification' || coalesce(': ' || nullif(trim(_note), ''), '') || '.', 'naya', 'notification');
  ELSIF _action = 'outcome' THEN
    -- Missing-worker protocol outcomes A–D (never labelled "runaway").
    IF c.kind <> 'missing' THEN RAISE EXCEPTION 'Outcomes A–D are for missing-worker cases'; END IF;
    IF _data->>'outcome' NOT IN ('A', 'B', 'C', 'D') THEN RAISE EXCEPTION 'Choose A, B, C or D'; END IF;
    IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Write the reason'; END IF;
    unpaid := EXISTS (SELECT 1 FROM public.ts_salary WHERE placement_id = c.placement_id AND payday < now() AND coalesce(paid_amount, 0) < contract_amount - deductions);
    lbl := CASE _data->>'outcome' WHEN 'A' THEN 'A · Worker protection (abuse or unpaid salary)' WHEN 'B' THEN 'B · Left voluntarily (no dispute identified)'
           WHEN 'C' THEN 'C · Unreachable (continue tracing)' ELSE 'D · Immediate danger (urgent police welfare report)' END;
    UPDATE public.ts_cases SET outcome = _data->>'outcome', outcome_note = _note,
           status = CASE WHEN _data->>'outcome' IN ('C', 'D') THEN 'investigating' ELSE 'resolved' END,
           claim_status = CASE WHEN _data->>'outcome' = 'A' AND unpaid THEN 'eligible' WHEN _data->>'outcome' = 'B' THEN 'not_applicable' ELSE claim_status END,
           updated_at = now() WHERE id = _case;
    PERFORM public.ts_event(_case, 'Outcome ' || lbl || ': ' || _note, 'parties', 'decision');
    IF _data->>'outcome' = 'A' THEN
      PERFORM public.ts_event(_case, CASE WHEN unpaid THEN 'Unpaid salary confirmed from the salary history: Shield unpaid-wage claim can be opened.' ELSE 'Worker protection outcome; no unpaid salary on record.' END, 'naya');
      PERFORM public.ts_notify(_case, ARRAY['p3mi', 'ea'], 'Worker protection outcome', 'Case ' || c.code || ': the worker is under Naya protection.');
    ELSIF _data->>'outcome' = 'B' THEN
      PERFORM public.ts_event(_case, 'Salary fully paid and no dispute found: no unpaid-wage claim.', 'parties');
    ELSIF _data->>'outcome' = 'D' THEN
      INSERT INTO public.ts_reports(case_id, authority, title, filed_by, deadline_at, status, signature)
      VALUES (_case, 'Singapore Police Force', 'Urgent police welfare report', 'naya', now() + interval '1 hour', 'sent', upper(substr(md5(_case::text || 'police'), 1, 16)));
      PERFORM public.ts_event(_case, 'Urgent police welfare report generated and sent (simulated).', 'naya', 'report');
    END IF;
    PERFORM public.ts_notify(_case, ARRAY['employer'], 'Missing-worker case update', 'Case ' || c.code || ': ' || split_part(lbl, ' (', 1) || '.');
  ELSIF _action = 'violation' THEN
    -- Confirm a violation: only confirmed violations change risk scores.
    v_kind := _data->>'kind'; subj_type := coalesce(_data->>'subject', 'employer');
    subj := CASE WHEN subj_type = 'employer' THEN coalesce(c.employer_id, p.employer_id) ELSE coalesce(c.provider_id, p.origin_provider_id) END;
    blk := v_kind IN ('forged_documents', 'illegal_recruitment', 'trafficking');
    pts := CASE WHEN blk THEN 0 ELSE public.ts_points(v_kind) END;
    IF pts = 0 AND NOT blk THEN RAISE EXCEPTION 'Unknown violation'; END IF;
    IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Write what was confirmed'; END IF;
    -- One violation, one set of points: the same violation on the same case is never counted twice.
    IF EXISTS (SELECT 1 FROM public.ts_risk_events WHERE subject_type = subj_type AND subject_id = subj AND kind = v_kind AND case_id = _case AND expires_at > now()) THEN
      RAISE EXCEPTION 'This violation is already recorded on this case';
    END IF;
    INSERT INTO public.ts_risk_events(subject_type, subject_id, kind, points, immediate_block, case_id, note, confirmed_by)
    VALUES (subj_type, subj, v_kind, pts, blk, _case, _note, public.ts_actor());
    PERFORM public.ts_event(_case, 'Confirmed violation (' || subj_type || '): ' || replace(v_kind, '_', ' ') || CASE WHEN blk THEN ' — immediate block' ELSE ' +' || pts || ' risk points' END ||
            '. New level: ' || (public.ts_risk(subj_type, subj)->>'level') || ' (' || (public.ts_risk(subj_type, subj)->>'score') || ' points).', 'parties', 'decision');
    PERFORM public.ts_log('violation_confirmed', subj_type || ' ' || subj, v_kind || ' ' || pts);
    IF (public.ts_risk(subj_type, subj)->>'level') IN ('pause', 'suspend', 'block') THEN
      IF subj_type = 'employer' THEN
        PERFORM public.ts_notify_user((SELECT owner_user_id FROM public.employers WHERE id = subj), 'employer', 'Account ' || (public.ts_risk(subj_type, subj)->>'level') ||
                CASE WHEN (public.ts_risk(subj_type, subj)->>'level') = 'pause' THEN 'd' ELSE 'ed' END, 'After confirmed violations your hiring is restricted. You can appeal.', '/employer/trust');
      ELSE
        PERFORM public.ts_notify_user((SELECT user_id FROM public.service_providers WHERE id = subj), 'service_provider', 'Agency restricted', 'After confirmed violations your account is restricted.', '/provider/trust');
      END IF;
    END IF;
  ELSIF _action = 'legal_decision' THEN
    -- Placement-fee case: Legal decides illegal / cleared.
    UPDATE public.ts_fee_declarations SET status = CASE WHEN (_data->>'illegal')::boolean THEN 'illegal' ELSE 'cleared' END WHERE case_id = _case;
    PERFORM public.ts_event(_case, 'Legal review: ' || CASE WHEN (_data->>'illegal')::boolean THEN 'fees are illegal' ELSE 'fees are within the legal limit' END || '. ' || coalesce(_note, ''), 'parties', 'decision');
    IF (_data->>'illegal')::boolean THEN
      INSERT INTO public.ts_risk_events(subject_type, subject_id, kind, points, case_id, note, confirmed_by)
      VALUES ('agency', coalesce(c.provider_id, p.origin_provider_id), 'illegal_fee', 40, _case, _note, public.ts_actor());
      PERFORM public.ts_event(_case, 'Agency risk +40 (illegal placement fee).', 'parties', 'decision');
    END IF;
    UPDATE public.ts_cases SET status = 'resolved', outcome = CASE WHEN (_data->>'illegal')::boolean THEN 'illegal_fee' ELSE 'cleared' END, outcome_note = _note, updated_at = now() WHERE id = _case;
  ELSIF _action = 'workplace_review' THEN
    UPDATE public.ts_workplace_checks SET status = CASE _data->>'decision' WHEN 'accept' THEN 'accepted' WHEN 'retake' THEN 'requested' ELSE 'manual_review' END,
           reviewed_note = _note, requested_at = CASE WHEN _data->>'decision' = 'retake' THEN now() ELSE requested_at END,
           round = CASE WHEN _data->>'decision' = 'retake' THEN round + 1 ELSE round END
     WHERE id = (c.data->>'check_id')::uuid OR (placement_id = c.placement_id AND status IN ('mismatch', 'alternative', 'flagged'));
    PERFORM public.ts_event(_case, 'Photo review: ' || CASE _data->>'decision' WHEN 'accept' THEN 'accepted (explained)' WHEN 'retake' THEN 'worker asked to retake the photos' ELSE 'escalated' END || '. ' || coalesce(_note, ''), 'parties', 'decision');
    IF _data->>'decision' = 'retake' THEN
      PERFORM public.ts_notify(_case, ARRAY['worker'], 'Please retake your workplace photos', 'Take them at your registered workplace.');
    END IF;
    IF _data->>'decision' = 'accept' THEN UPDATE public.ts_cases SET status = 'resolved', outcome = 'explained', outcome_note = _note, updated_at = now() WHERE id = _case; END IF;
  ELSIF _action = 'open_claim' THEN
    IF coalesce(c.claim_status, '') <> 'eligible' AND NOT (c.kind = 'salary' AND c.claim_status IS NULL) THEN RAISE EXCEPTION 'No claim is eligible on this case'; END IF;
    IF NOT EXISTS (SELECT 1 FROM public.ts_salary WHERE placement_id = c.placement_id AND payday < now() AND coalesce(paid_amount, 0) < contract_amount - deductions) THEN
      RAISE EXCEPTION 'Unpaid salary is not confirmed: a missing transfer record alone does not establish non-payment';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.insurance_policies WHERE placement_id = c.placement_id AND status = 'active') THEN
      RAISE EXCEPTION 'No active insurance policy for this placement: there is nothing to claim against';
    END IF;
    IF EXISTS (SELECT 1 FROM public.insurance_claims WHERE ts_case_id = _case AND status NOT IN ('rejected')) THEN RAISE EXCEPTION 'A claim is already open for this case'; END IF;
    INSERT INTO public.insurance_claims(policy_id, ts_case_id, amount)
    SELECT id, _case, public.ts_unpaid_salary(c.placement_id) FROM public.insurance_policies WHERE placement_id = c.placement_id;
    UPDATE public.ts_cases SET claim_status = 'opened', updated_at = now() WHERE id = _case;
    PERFORM public.ts_event(_case, 'Unpaid-wage claim submitted to the insurer for S$' || public.ts_unpaid_salary(c.placement_id) || '. The insurer decides it under the policy terms.', 'parties', 'decision');
    PERFORM public.ts_notify(_case, ARRAY['insurer'], 'Shield claim opened', 'Case ' || c.code || ': unpaid wage claim. Evidence pack to follow.');
  ELSIF _action = 'send_evidence' THEN
    IF coalesce(c.claim_status, '') NOT IN ('opened', 'evidence_sent', 'insurer_review') THEN RAISE EXCEPTION 'Open the claim first'; END IF;
    UPDATE public.ts_cases SET claim_status = 'evidence_sent', updated_at = now() WHERE id = _case;
    UPDATE public.insurance_claims SET status = 'under_review' WHERE ts_case_id = _case AND status IN ('submitted', 'evidence_requested');
    PERFORM public.ts_event(_case, 'Evidence pack sent to the authorised insurer: salary history, worker statement, employer report timing, case timeline.', 'parties', 'evidence');
    PERFORM public.ts_notify(_case, ARRAY['insurer'], 'Evidence pack received', 'Case ' || c.code);
  ELSIF _action = 'close' THEN
    IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Write the closing summary'; END IF;
    IF c.kind = 'missing' AND coalesce(c.outcome, '') NOT IN ('A', 'B') THEN RAISE EXCEPTION 'Record outcome A or B before closing. Outcomes C and D keep the case open.'; END IF;
    IF c.kind IN ('missing', 'salary', 'welfare', 'sos') AND c.placement_id IS NOT NULL AND public.ts_unpaid_salary(c.placement_id) > 0 AND coalesce(c.claim_status, '') NOT IN ('settled') THEN
      RAISE EXCEPTION 'S$% of salary is still unpaid. Resolve it (payment confirmed by the worker, or a settled claim) before closing.', public.ts_unpaid_salary(c.placement_id);
    END IF;
    UPDATE public.ts_cases SET status = 'closed', outcome = coalesce(outcome, _data->>'outcome', 'resolved'), outcome_note = coalesce(outcome_note, _note), closed_at = now(), updated_at = now() WHERE id = _case;
    PERFORM public.ts_event(_case, 'Case closed: ' || _note, 'parties', 'decision');
    PERFORM public.ts_event(_case, 'Your case is closed. You can always contact Naya again from Safety & Help.', 'worker', 'contact');
  ELSE
    RAISE EXCEPTION 'Unknown action';
  END IF;
  PERFORM public.ts_log('case_' || _action, c.code, coalesce(_note, '') || CASE WHEN _data <> '{}'::jsonb THEN ' ' || _data::text ELSE '' END);
  RETURN jsonb_build_object('ok', true);
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_appeal(_note text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE eid uuid;
BEGIN
  SELECT id INTO eid FROM public.employers WHERE owner_user_id = auth.uid() LIMIT 1;
  IF eid IS NULL THEN RAISE EXCEPTION 'Only employers appeal here'; END IF;
  INSERT INTO public.ts_employer_meta(employer_id) VALUES (eid) ON CONFLICT DO NOTHING;
  UPDATE public.ts_employer_meta SET appeal_status = 'requested', updated_at = now() WHERE employer_id = eid;
  PERFORM public.ts_log('appeal_requested', (SELECT company_name FROM public.employers WHERE id = eid), _note);
  PERFORM public.ts_notify_user(u.user_id, NULL, 'Appeal for management and Legal review', (SELECT company_name FROM public.employers WHERE id = eid), '/admin/trust') FROM public.user_roles u WHERE u.role = 'admin';
  RETURN jsonb_build_object('ok', true);
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_update_rule(_country text, _patch jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Only Naya admins'; END IF;
  UPDATE public.ts_country_rules SET
    authority = coalesce(_patch->>'authority', authority), consulate = coalesce(_patch->>'consulate', consulate),
    consulate_contact = coalesce(_patch->>'consulate_contact', consulate_contact), reporting_method = coalesce(_patch->>'reporting_method', reporting_method),
    missing_deadline_hours = coalesce((_patch->>'missing_deadline_hours')::int, missing_deadline_hours),
    fee_rule = coalesce(_patch->>'fee_rule', fee_rule), fee_limit_sgd = CASE WHEN _patch ? 'fee_limit_sgd' THEN (_patch->>'fee_limit_sgd')::numeric ELSE fee_limit_sgd END,
    fee_limit_months = CASE WHEN _patch ? 'fee_limit_months' THEN (_patch->>'fee_limit_months')::numeric ELSE fee_limit_months END,
    licence_rule = coalesce(_patch->>'licence_rule', licence_rule), legal_confirmed = coalesce((_patch->>'legal_confirmed')::boolean, legal_confirmed), updated_at = now()
  WHERE country = _country;
  PERFORM public.ts_log('country_rule_updated', _country, _patch::text);
  RETURN jsonb_build_object('ok', true);
END $$;

-- ================================================================== time-based automation ("tick")
-- Runs whenever a Trust & Safety screen loads. Idempotent.
CREATE OR REPLACE FUNCTION public.naya_ts_tick() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE s record; w record; cid uuid; n record; m record;
BEGIN
  PERFORM public.ts_check_licences();
  -- Day 0: contractual payday missed -> salary abnormality case (no payment recorded and no "received in full").
  FOR s IN SELECT ts.*, p.employer_id FROM public.ts_salary ts JOIN public.placements p ON p.id = ts.placement_id
           WHERE ts.payday < now() AND ts.paid_amount IS NULL AND coalesce(ts.worker_answer, '') <> 'full' AND p.status IN ('employed', 'arrived')
             AND NOT EXISTS (SELECT 1 FROM public.ts_cases c WHERE c.placement_id = ts.placement_id AND c.kind = 'salary' AND c.data->>'period' = ts.period) LOOP
    cid := public.ts_open_case('salary', s.placement_id, 'Payday missed (' || s.period || ')', 'high', 'system', jsonb_build_object('period', s.period, 'day0', true), false);
    PERFORM public.ts_event(cid, 'Day 0: contractual payday ' || to_char(s.payday, 'DD Mon YYYY') || ' passed with no payment recorded. Salary abnormality case opened. ' ||
            'This alone does not establish non-payment: the worker''s confirmation and payment evidence are checked next. Insurance claim eligibility is assessed separately.', 'parties');
    PERFORM public.ts_notify(cid, ARRAY['employer', 'naya', 'insurer'], 'Payday missed', 'Salary for ' || s.period || ' was due on ' || to_char(s.payday, 'DD Mon') || '. Record the payment or explain.');
    PERFORM public.ts_notify(cid, ARRAY['worker'], 'Did you receive your salary?', 'Tell Naya if your salary for ' || s.period || ' was paid.');
  END LOOP;
  -- Workplace photos: reminder after 24 h, flag after 72 h.
  FOR w IN SELECT * FROM public.ts_workplace_checks WHERE status = 'requested' LOOP
    IF w.requested_at < now() - make_interval(hours => (public.naya_setting(public.ts_country_of(w.placement_id), 'workplace.escalate_h'))::text::int) THEN
      UPDATE public.ts_workplace_checks SET status = 'flagged' WHERE id = w.id;
      cid := public.ts_open_case('workplace', w.placement_id, 'Possible illegal deployment: no workplace photos after 72 hours', 'high', 'system', jsonb_build_object('check_id', w.id), false);
      PERFORM public.ts_event(cid, 'Photos not submitted within 72 hours: possible illegal deployment (the worker may be at a different employer or address). Contact the worker privately; offer a safe alternative.', 'naya');
      PERFORM public.ts_notify(cid, ARRAY['naya'], 'Workplace verification incomplete', '72 hours without photos.');
    ELSIF w.requested_at < now() - make_interval(hours => (public.naya_setting(public.ts_country_of(w.placement_id), 'workplace.reminder_h'))::text::int) AND w.reminded_at IS NULL THEN
      UPDATE public.ts_workplace_checks SET reminded_at = now() WHERE id = w.id;
      PERFORM public.ts_notify_user((SELECT wk.user_id FROM public.placements p JOIN public.workers wk ON wk.id = p.worker_id WHERE p.id = w.placement_id), 'worker',
              'Reminder: workplace photos', 'Please take 3 photos at your workplace. It takes 2 minutes.', '/worker/safety');
    END IF;
  END LOOP;
  -- Monthly check-ins: past due -> missed; first miss -> private reminder.
  UPDATE public.ts_welfare SET status = 'missed' WHERE status = 'due' AND kind = 'monthly' AND due_at + interval '7 days' < now();
  FOR m IN SELECT wf.*, wk.user_id FROM public.ts_welfare wf JOIN public.placements p ON p.id = wf.placement_id JOIN public.workers wk ON wk.id = p.worker_id
           WHERE wf.status = 'missed' AND wf.reminded_at IS NULL LOOP
    UPDATE public.ts_welfare SET reminded_at = now() WHERE id = m.id;
    PERFORM public.ts_notify_user(m.user_id, 'worker', 'How are you?', 'You missed your monthly check-in. Tap to answer privately.', '/worker/safety');
  END LOOP;
  -- Two consecutive missed monthly check-ins + missed salary -> Verification Window (welfare concern, not "missing").
  FOR n IN SELECT p.id pid FROM public.placements p WHERE p.status IN ('employed', 'arrived')
           AND (SELECT count(*) FROM (SELECT status FROM public.ts_welfare wf WHERE wf.placement_id = p.id AND wf.kind = 'monthly' AND wf.status <> 'due' ORDER BY wf.period DESC LIMIT 2) x WHERE x.status = 'missed') = 2
           AND EXISTS (SELECT 1 FROM public.ts_salary ts WHERE ts.placement_id = p.id AND ts.payday < now() AND ts.paid_amount IS NULL)
           AND NOT EXISTS (SELECT 1 FROM public.ts_cases c WHERE c.placement_id = p.id AND c.kind IN ('missing', 'welfare') AND c.data->>'trigger' = 'missed_checkins' AND c.status IN ('open', 'investigating')) LOOP
    cid := public.ts_open_case('welfare', n.pid, 'Two missed check-ins and a missed salary', 'high', 'system', jsonb_build_object('trigger', 'missed_checkins'), true);
    UPDATE public.ts_cases SET window_started_at = now(), window_ends_at = now() + interval '24 hours', status = 'investigating' WHERE id = cid;
    PERFORM public.ts_event(cid, 'Verification Window started automatically: two consecutive missed monthly check-ins and a missed salary. Contact the worker privately.', 'naya');
    PERFORM public.ts_notify(cid, ARRAY['naya'], 'Verification Window started', 'Two missed check-ins and a missed salary.');
  END LOOP;
  -- Consular repeat after 24 h without response.
  UPDATE public.ts_notifications SET status = 'repeated', sent_at = now(), repeat_at = now() + interval '24 hours'
   WHERE is_authority AND status = 'delivered' AND repeat_at < now();
END $$;

-- ================================================================== read models (role-filtered)
CREATE OR REPLACE FUNCTION public.ts_case_json(_c public.ts_cases, _vis text[]) RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT to_jsonb(_c) - CASE WHEN 'naya' = ANY(_vis) THEN '' ELSE 'data' END || jsonb_build_object(
    'awaiting_employer_reply', (_c.data ? 'employer_asked') AND NOT (_c.data ? 'employer_response'),
    'employer_reply', _c.data->>'employer_response',
    'worker_name', (SELECT full_name FROM public.workers WHERE id = _c.worker_id),
    'employer_name', (SELECT company_name FROM public.employers WHERE id = _c.employer_id),
    'provider_name', (SELECT provider_name FROM public.service_providers WHERE id = _c.provider_id),
    'placement_code', (SELECT code FROM public.placements WHERE id = _c.placement_id),
    'country', public.ts_country_of(_c.placement_id),
    'events', coalesce((SELECT jsonb_agg(to_jsonb(e) ORDER BY e.at) FROM public.ts_case_events e WHERE e.case_id = _c.id AND e.visibility = ANY(_vis)), '[]'::jsonb),
    'notices', CASE WHEN 'naya' = ANY(_vis) OR 'parties' = ANY(_vis) THEN coalesce((SELECT jsonb_agg(to_jsonb(n) ORDER BY n.sent_at) FROM public.ts_notifications n WHERE n.case_id = _c.id), '[]'::jsonb) ELSE '[]'::jsonb END,
    'reports', CASE WHEN 'naya' = ANY(_vis) OR 'parties' = ANY(_vis) THEN coalesce((SELECT jsonb_agg(to_jsonb(r) ORDER BY r.created_at) FROM public.ts_reports r WHERE r.case_id = _c.id), '[]'::jsonb) ELSE '[]'::jsonb END)
$$;

CREATE OR REPLACE FUNCTION public.ts_placement_json(_pid uuid, _for text) RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'id', p.id, 'code', p.code, 'status', p.status, 'worker_id', p.worker_id, 'worker_name', p.worker_name, 'worker_photo', p.worker_photo,
    'employer_id', p.employer_id, 'employer_name', p.employer_name, 'job_title', p.job_title, 'employment_start_at', p.employment_start_at, 'arrived_at', p.arrived_at,
    'country', public.ts_country_of(p.id),
    -- Protection is activated once employment starts, which needs a verified employer. A later restriction on the
    -- employer or an agency limits them, never the worker's protection.
    -- Employers are verified before they can post a job, so protection starts on the first working day.
    'protection', CASE WHEN p.employment_start_at IS NOT NULL THEN 'active' ELSE 'pending' END,
    'protection_reason', CASE WHEN p.employment_start_at IS NULL THEN 'Starts on your first working day' END,
    'workplace', (SELECT to_jsonb(w) FROM public.ts_workplaces w WHERE w.placement_id = p.id),
    'workplace_check', (SELECT to_jsonb(x) - CASE WHEN _for IN ('naya', 'worker') THEN '' ELSE 'photos' END FROM public.ts_workplace_checks x WHERE x.placement_id = p.id ORDER BY x.requested_at DESC LIMIT 1),
    'contract', CASE WHEN _for IN ('naya', 'worker') THEN (SELECT to_jsonb(c) FROM public.ts_contracts c WHERE c.placement_id = p.id)
                     ELSE (SELECT jsonb_build_object('official', c.official, 'confirmed_at', c.confirmed_at) FROM public.ts_contracts c WHERE c.placement_id = p.id) END,
    'salary', coalesce((SELECT jsonb_agg(to_jsonb(s) ORDER BY s.period DESC) FROM public.ts_salary s WHERE s.placement_id = p.id), '[]'::jsonb),
    'welfare', CASE WHEN _for IN ('naya', 'worker') THEN coalesce((SELECT jsonb_agg(to_jsonb(wf) ORDER BY wf.due_at DESC) FROM public.ts_welfare wf WHERE wf.placement_id = p.id), '[]'::jsonb)
                    ELSE coalesce((SELECT jsonb_agg(jsonb_build_object('period', wf.period, 'kind', wf.kind, 'status', CASE WHEN wf.status = 'missed' THEN 'missed' WHEN wf.status = 'due' THEN 'due' ELSE 'answered' END) ORDER BY wf.due_at DESC)
                                   FROM public.ts_welfare wf WHERE wf.placement_id = p.id), '[]'::jsonb) END,
    'fees', CASE WHEN _for IN ('naya', 'worker') THEN coalesce((SELECT jsonb_agg(to_jsonb(f) ORDER BY f.created_at DESC) FROM public.ts_fee_declarations f WHERE f.placement_id = p.id), '[]'::jsonb) ELSE '[]'::jsonb END)
  FROM public.placements p WHERE p.id = _pid
$$;

CREATE OR REPLACE FUNCTION public.naya_ts_employer_view() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE eid uuid; e public.employers%ROWTYPE; m public.ts_employer_meta%ROWTYPE;
BEGIN
  PERFORM public.naya_ts_tick();
  SELECT id INTO eid FROM public.employers WHERE owner_user_id = auth.uid() LIMIT 1;
  IF eid IS NULL THEN RETURN NULL; END IF;
  SELECT * INTO e FROM public.employers WHERE id = eid;
  SELECT * INTO m FROM public.ts_employer_meta WHERE employer_id = eid;
  RETURN jsonb_build_object(
    'employer', jsonb_build_object('id', e.id, 'name', e.company_name, 'type', e.employer_type, 'country', e.country, 'incorporated_on', m.incorporated_on,
                                   'enhanced', e.employer_type = 'corporate' AND m.incorporated_on > now() - interval '12 months', 'appeal_status', m.appeal_status),
    'rule', to_jsonb(public.ts_rule(e.country)),
    'checks', (SELECT jsonb_agg(jsonb_build_object('key', k, 'label', public.ts_check_label(k), 'status',
                 CASE WHEN c.status = 'passed' AND c.expires_at < now() THEN 'expired' ELSE coalesce(c.status, 'not_started') END,
                 'detail', c.detail, 'expires_at', c.expires_at, 'updated_at', c.updated_at) ORDER BY o)
               FROM unnest(public.ts_required_checks(eid)) WITH ORDINALITY AS t(k, o) LEFT JOIN public.ts_employer_checks c ON c.employer_id = eid AND c.check_key = t.k),
    'overall', public.ts_employer_overall(eid),
    'status', public.ts_employer_status(eid),
    'block_reason', public.ts_employer_block_reason(eid),
    'hiring', public.ts_hiring(eid),
    'exception_request', (SELECT to_jsonb(x) FROM public.ts_limit_exceptions x WHERE x.employer_id = eid ORDER BY x.requested_at DESC LIMIT 1),
    'risk', public.ts_risk('employer', eid),
    'placements', coalesce((SELECT jsonb_agg(public.ts_placement_json(p.id, 'employer') ORDER BY p.created_at DESC) FROM public.placements p
                            WHERE p.employer_id = eid AND p.status IN ('onboarding', 'arrived', 'employed')), '[]'::jsonb),
    -- Employers see cases about their placements except confidential worker cases.
    'cases', coalesce((SELECT jsonb_agg(public.ts_case_json(c, ARRAY['parties']) ORDER BY c.created_at DESC) FROM public.ts_cases c
                       WHERE (c.employer_id = eid) AND NOT c.confidential), '[]'::jsonb));
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_worker_view() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE wid uuid; pid uuid;
BEGIN
  PERFORM public.naya_ts_tick();
  wid := public.naya_my_worker_id();
  IF wid IS NULL THEN RETURN NULL; END IF;
  pid := public.ts_my_placement();
  RETURN jsonb_build_object(
    'worker_id', wid,
    'placement', CASE WHEN pid IS NULL THEN NULL ELSE public.ts_placement_json(pid, 'worker') END,
    'rule', CASE WHEN pid IS NULL THEN NULL ELSE to_jsonb(public.ts_rule(public.ts_country_of(pid))) END,
    'cases', coalesce((SELECT jsonb_agg(jsonb_build_object('id', c.id, 'code', c.code, 'kind', c.kind, 'title', c.title, 'status', c.status, 'created_at', c.created_at,
                 'events', coalesce((SELECT jsonb_agg(jsonb_build_object('at', e.at, 'body', e.body) ORDER BY e.at) FROM public.ts_case_events e WHERE e.case_id = c.id AND e.visibility = 'worker'), '[]'::jsonb)) ORDER BY c.created_at DESC)
               FROM public.ts_cases c WHERE c.worker_id = wid AND c.created_by_role = 'worker'), '[]'::jsonb));
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_agency_view() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; sp public.service_providers%ROWTYPE; role text;
BEGIN
  PERFORM public.naya_ts_tick();
  SELECT * INTO sp FROM public.service_providers WHERE user_id = auth.uid() LIMIT 1;
  IF NOT FOUND THEN RETURN NULL; END IF;
  pid := sp.id; role := public.ts_role();
  IF role = 'insurer' THEN
    RETURN jsonb_build_object('role', 'insurer', 'name', sp.provider_name,
      'policies', (SELECT count(*) FROM public.placements WHERE status IN ('arrived', 'employed')),
      'cases', coalesce((SELECT jsonb_agg(public.ts_case_json(c, ARRAY['parties']) ORDER BY c.created_at DESC) FROM public.ts_cases c
                         WHERE c.kind IN ('salary', 'injured') OR c.claim_status IS NOT NULL), '[]'::jsonb),
      'salary', coalesce((SELECT jsonb_agg(jsonb_build_object('case_id', c.id, 'rows', (SELECT jsonb_agg(to_jsonb(s) ORDER BY s.period DESC) FROM public.ts_salary s WHERE s.placement_id = c.placement_id)))
                          FROM public.ts_cases c WHERE c.claim_status IN ('opened', 'evidence_sent')), '[]'::jsonb));
  END IF;
  RETURN jsonb_build_object('role', role, 'name', sp.provider_name, 'provider_id', pid,
    'licence', (SELECT to_jsonb(l) FROM public.ts_agency_licences l WHERE l.provider_id = pid),
    'block_reason', public.ts_agency_block_reason(pid),
    'risk', public.ts_risk('agency', pid),
    'placements', coalesce((SELECT jsonb_agg(public.ts_placement_json(p.id, 'agency') ORDER BY p.created_at DESC) FROM public.placements p
                            WHERE (p.origin_provider_id = pid OR p.destination_provider_id = pid) AND p.status IN ('onboarding', 'arrived', 'employed')), '[]'::jsonb),
    'cases', coalesce((SELECT jsonb_agg(public.ts_case_json(c, ARRAY['parties']) ORDER BY c.created_at DESC) FROM public.ts_cases c
                       LEFT JOIN public.placements p ON p.id = c.placement_id
                       WHERE (c.provider_id = pid OR p.origin_provider_id = pid OR p.destination_provider_id = pid)
                         AND (NOT c.confidential OR c.kind IN ('sos', 'illegal_fee') AND (c.provider_id = pid OR p.origin_provider_id = pid))), '[]'::jsonb));
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_admin_view() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Naya only'; END IF;
  PERFORM public.naya_ts_tick();
  RETURN jsonb_build_object(
    'cases', coalesce((SELECT jsonb_agg(public.ts_case_json(c, ARRAY['naya', 'parties', 'worker']) ORDER BY
                 CASE c.status WHEN 'open' THEN 0 WHEN 'investigating' THEN 1 ELSE 2 END, CASE c.severity WHEN 'critical' THEN 0 WHEN 'high' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END, c.created_at DESC)
               FROM public.ts_cases c), '[]'::jsonb),
    'employers', coalesce((SELECT jsonb_agg(jsonb_build_object('id', e.id, 'name', e.company_name, 'type', e.employer_type, 'country', e.country,
                 'overall', public.ts_employer_overall(e.id), 'status', public.ts_employer_status(e.id), 'block_reason', public.ts_employer_block_reason(e.id), 'hiring', public.ts_hiring(e.id),
                 'exception_request', (SELECT to_jsonb(x) FROM public.ts_limit_exceptions x WHERE x.employer_id = e.id AND x.status = 'requested' LIMIT 1),
                 'risk', public.ts_risk('employer', e.id), 'appeal_status', (SELECT appeal_status FROM public.ts_employer_meta WHERE employer_id = e.id),
                 'enhanced', e.employer_type = 'corporate' AND (SELECT incorporated_on FROM public.ts_employer_meta WHERE employer_id = e.id) > now() - interval '12 months',
                 'checks', (SELECT jsonb_agg(jsonb_build_object('key', k, 'label', public.ts_check_label(k), 'status', CASE WHEN c.status = 'passed' AND c.expires_at < now() THEN 'expired' ELSE coalesce(c.status, 'not_started') END, 'detail', c.detail) ORDER BY o)
                            FROM unnest(public.ts_required_checks(e.id)) WITH ORDINALITY AS t(k, o) LEFT JOIN public.ts_employer_checks c ON c.employer_id = e.id AND c.check_key = t.k))
               ORDER BY public.ts_employer_overall(e.id) = 'verified', e.company_name) FROM public.employers e WHERE e.owner_user_id IN (SELECT id FROM auth.users)), '[]'::jsonb),
    'agencies', coalesce((SELECT jsonb_agg(jsonb_build_object('id', sp.id, 'name', sp.provider_name, 'licence', to_jsonb(l), 'block_reason', public.ts_agency_block_reason(sp.id),
                 'risk', public.ts_risk('agency', sp.id)) ORDER BY sp.provider_name) FROM public.ts_agency_licences l JOIN public.service_providers sp ON sp.id = l.provider_id), '[]'::jsonb),
    'placements', coalesce((SELECT jsonb_agg(public.ts_placement_json(p.id, 'naya') ORDER BY p.employment_start_at DESC NULLS LAST) FROM public.placements p WHERE p.status IN ('arrived', 'employed')), '[]'::jsonb),
    'rules', coalesce((SELECT jsonb_agg(to_jsonb(r) ORDER BY r.country = 'Indonesia' DESC, r.country) FROM public.ts_country_rules r), '[]'::jsonb),
    'notices', coalesce((SELECT jsonb_agg(to_jsonb(n) || jsonb_build_object('case_code', c.code) ORDER BY n.sent_at DESC) FROM public.ts_notifications n JOIN public.ts_cases c ON c.id = n.case_id), '[]'::jsonb),
    'reports', coalesce((SELECT jsonb_agg(to_jsonb(r) || jsonb_build_object('case_code', c.code, 'case_title', c.title) ORDER BY r.created_at DESC) FROM public.ts_reports r JOIN public.ts_cases c ON c.id = r.case_id), '[]'::jsonb),
    'risk_events', coalesce((SELECT jsonb_agg(to_jsonb(r) || jsonb_build_object('subject_name', coalesce((SELECT company_name FROM public.employers WHERE id = r.subject_id), (SELECT provider_name FROM public.service_providers WHERE id = r.subject_id)))
                 ORDER BY r.confirmed_at DESC) FROM public.ts_risk_events r), '[]'::jsonb),
    'audit', coalesce((SELECT jsonb_agg(to_jsonb(a) ORDER BY a.id DESC) FROM (SELECT * FROM public.ts_audit ORDER BY id DESC LIMIT 200) a), '[]'::jsonb));
END $$;

CREATE OR REPLACE FUNCTION public.naya_ts_case(_id uuid) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.ts_cases%ROWTYPE;
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Naya only'; END IF;
  PERFORM public.naya_ts_tick();
  SELECT * INTO c FROM public.ts_cases WHERE id = _id;
  IF NOT FOUND THEN RETURN NULL; END IF;
  PERFORM public.ts_log('case_viewed', c.code, NULL);
  RETURN public.ts_case_json(c, ARRAY['naya', 'parties', 'worker']) || jsonb_build_object(
    'placement', CASE WHEN c.placement_id IS NULL THEN NULL ELSE public.ts_placement_json(c.placement_id, 'naya') END,
    'employer_risk', CASE WHEN coalesce(c.employer_id, (SELECT employer_id FROM public.placements WHERE id = c.placement_id)) IS NULL THEN NULL
                          ELSE public.ts_risk('employer', coalesce(c.employer_id, (SELECT employer_id FROM public.placements WHERE id = c.placement_id))) END,
    'agency_risk', CASE WHEN coalesce(c.provider_id, (SELECT origin_provider_id FROM public.placements WHERE id = c.placement_id)) IS NULL THEN NULL
                        ELSE public.ts_risk('agency', coalesce(c.provider_id, (SELECT origin_provider_id FROM public.placements WHERE id = c.placement_id))) END,
    'violations', coalesce((SELECT jsonb_agg(jsonb_build_object('id', r.id, 'subject_type', r.subject_type, 'kind', r.kind, 'points', r.points, 'immediate_block', r.immediate_block,
                      'note', r.note, 'confirmed_by', r.confirmed_by, 'confirmed_at', r.confirmed_at) ORDER BY r.confirmed_at)
                      FROM public.ts_risk_events r WHERE r.case_id = c.id), '[]'::jsonb),
    'other_cases', coalesce((SELECT jsonb_agg(jsonb_build_object('id', x.id, 'code', x.code, 'kind', x.kind, 'title', x.title, 'status', x.status, 'created_at', x.created_at) ORDER BY x.created_at DESC)
                             FROM public.ts_cases x WHERE x.placement_id = c.placement_id AND x.id <> c.id), '[]'::jsonb));
END $$;

-- ================================================================== hiring gate
-- Verification happens at sign-up. An unverified or restricted employer cannot post a job or send an offer.
-- Workers already hired are never affected.
DROP TRIGGER IF EXISTS ts_activation_guard ON public.placements;
DROP FUNCTION IF EXISTS public.ts_tg_activation_guard();
CREATE OR REPLACE FUNCTION public.ts_tg_hiring_guard() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r text; eid uuid;
BEGIN
  IF auth.uid() IS NULL THEN RETURN NEW; END IF;
  IF TG_TABLE_NAME = 'jobs' THEN eid := NEW.employer_id;
  ELSE SELECT j.employer_id INTO eid FROM public.applications a JOIN public.jobs j ON j.id = a.job_id WHERE a.id = NEW.application_id; END IF;
  IF eid IS NULL OR NOT EXISTS (SELECT 1 FROM public.employers WHERE id = eid AND owner_user_id = auth.uid()) THEN RETURN NEW; END IF;
  r := public.ts_employer_block_reason(eid);
  IF r IS NOT NULL THEN RAISE EXCEPTION 'You can''t % yet: %.', CASE TG_TABLE_NAME WHEN 'jobs' THEN 'post a job' ELSE 'send an offer' END, r; END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS ts_hiring_guard ON public.jobs;
CREATE TRIGGER ts_hiring_guard BEFORE INSERT ON public.jobs FOR EACH ROW EXECUTE FUNCTION public.ts_tg_hiring_guard();
DROP TRIGGER IF EXISTS ts_hiring_guard ON public.job_offers;
CREATE TRIGGER ts_hiring_guard BEFORE INSERT ON public.job_offers FOR EACH ROW EXECUTE FUNCTION public.ts_tg_hiring_guard();

-- New placements get a contract snapshot, workplace and a first-day photo request when work starts.
CREATE OR REPLACE FUNCTION public.ts_prepare_placement(_pid uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.placements%ROWTYPE; l jsonb; e public.employers%ROWTYPE; base record;
BEGIN
  SELECT * INTO p FROM public.placements WHERE id = _pid;
  SELECT * INTO e FROM public.employers WHERE id = p.employer_id;
  SELECT o.letter INTO l FROM public.job_offers o WHERE o.id = p.job_offer_id;
  INSERT INTO public.ts_contracts(placement_id, official) VALUES (_pid, jsonb_build_object(
    'employer', coalesce(e.company_name, p.employer_name), 'occupation', coalesce(l->>'jobTitle', p.job_title), 'workplace', coalesce(l->>'workLocation', e.city || ', ' || e.country),
    'salary', coalesce(l->>'salary', 'SGD ' || (SELECT salary_amount FROM public.workers WHERE id = p.worker_id) || ' per month'),
    'hours', coalesce(l->>'workingHours', '10 hours per day with rest breaks'), 'rest_days', coalesce(l->>'offDays', '4 rest days per month')))
  ON CONFLICT DO NOTHING;
  SELECT * INTO base FROM (VALUES
    ('Bukit Timah', 'Blk 12 Toh Tuck Road, Bukit Timah, Singapore 596700', 1.3394, 103.7699),
    ('Tampines', 'Blk 455 Tampines Street 42, Singapore 520455', 1.3592, 103.9547),
    ('Serangoon', 'Blk 238 Serangoon Avenue 2, Singapore 550238', 1.3566, 103.8738),
    ('Bishan', 'Blk 152 Bishan Street 11, Singapore 570152', 1.3466, 103.8526),
    ('Changi', '20 Airport Boulevard, Singapore 819659', 1.3554, 103.9874)) v(city, addr, lat, lng)
  WHERE v.city = e.city;
  INSERT INTO public.ts_workplaces(placement_id, address, lat, lng)
  VALUES (_pid, coalesce(base.addr, coalesce(e.city, '') || ', ' || coalesce(e.country, '')), coalesce(base.lat, 1.3521), coalesce(base.lng, 103.8198))
  ON CONFLICT DO NOTHING;
END $$;
CREATE OR REPLACE FUNCTION public.ts_tg_placement() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE sal numeric; m int; per timestamptz;
BEGIN
  PERFORM public.ts_prepare_placement(NEW.id);
  IF NEW.employment_start_at IS NOT NULL AND (TG_OP = 'INSERT' OR OLD.employment_start_at IS NULL) THEN
    -- First working day: 3 photos; week-1 video check-in; first salary month.
    INSERT INTO public.ts_workplace_checks(placement_id, round, reason, requested_at) VALUES (NEW.id, 1, 'First working day', NEW.employment_start_at);
    INSERT INTO public.ts_welfare(placement_id, kind, period, due_at) VALUES (NEW.id, 'week1_video', 'week1', NEW.employment_start_at + interval '7 days') ON CONFLICT DO NOTHING;
    SELECT coalesce(salary_amount, 820) INTO sal FROM public.workers WHERE id = NEW.worker_id;
    per := date_trunc('month', NEW.employment_start_at);
    INSERT INTO public.ts_salary(placement_id, period, payday, contract_amount)
    VALUES (NEW.id, to_char(per, 'YYYY-MM'), per + interval '1 month' + interval '6 days', sal) ON CONFLICT DO NOTHING;
    -- The first monthly check-in opens only after a full month of work.
    INSERT INTO public.ts_welfare(placement_id, kind, period, due_at) VALUES (NEW.id, 'monthly', to_char(per, 'YYYY-MM'), NEW.employment_start_at + interval '1 month') ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS ts_placement ON public.placements;
CREATE TRIGGER ts_placement AFTER INSERT OR UPDATE OF employment_start_at ON public.placements FOR EACH ROW EXECUTE FUNCTION public.ts_tg_placement();

-- ================================================================== seed (country rules, licences, demo history)
INSERT INTO public.ts_country_rules(country, authority, gov_check, consulate, consulate_contact, reporting_method, employer_files_report, missing_deadline_hours, routes, licence_rule, fee_rule, fee_limit_months, fee_limit_sgd, required_checks, legal_confirmed) VALUES
 ('Singapore', 'Ministry of Manpower (MOM)', 'MOM work permit In-Principle Approval (IPA)', 'KBRI Singapore (Embassy of Indonesia)', 'Consular section: protection desk (simulated contact)',
  'Employer files through the MOM portal; Naya notifies the embassy', true, 24, ARRAY['P3MI → Singapore EA (government-to-private)'], 'EA licence from MOM; P3MI licence (SIP3MI) from the Ministry of Manpower of Indonesia',
  'Singapore EA may charge the worker at most 1 month''s salary per year of contract, up to 2 months (Employment Agencies Rules).', 2, NULL,
  ARRAY['identity','gov_approval','blacklist','bank','workplace','siskop2mi'], true),
 ('Indonesia', 'BP2MI / Ministry of Manpower (SISKOP2MI)', 'SISKOP2MI worker ID and job order', 'Ministry of Manpower (Kemnaker) / BP2MI', 'BP2MI crisis centre (simulated contact)',
  'Origin-side records in SISKOP2MI', false, 24, ARRAY['P3MI placement', 'Government-to-government'], 'P3MI licence (SIP3MI) must be valid',
  'Domestic workers may not be charged placement costs (BP2MI Regulation 9/2020): limit S$0 for Indonesian-side charges.', NULL, 0,
  ARRAY['siskop2mi'], true),
 ('Taiwan', 'Ministry of Labor (MOL)', 'MOL recruitment permit', 'KDEI Taipei (Indonesian Economic and Trade Office)', 'Protection desk (simulated contact)',
  'Employer notifies MOL through the online system', true, 72, ARRAY['P3MI → Taiwan broker'], 'Taiwan broker licence from MOL',
  'Broker service fee caps apply — demo value, Legal to confirm.', NULL, 0, ARRAY['identity','gov_approval','bank','workplace','siskop2mi'], false),
 ('Hong Kong', 'Immigration Department', 'Employment visa approval', 'KJRI Hong Kong (Consulate General)', 'Protection desk (simulated contact)',
  'Employer informs the Immigration Department', true, 24, ARRAY['P3MI → Hong Kong EA'], 'EA licence from the Labour Department',
  'Hong Kong EAs may charge job seekers at most 10% of the first month''s wages.', 0.1, NULL, ARRAY['identity','gov_approval','bank','workplace','siskop2mi'], true),
 ('Malaysia', 'Labour Department (JTKSM)', 'JTKSM approval', 'KBRI Kuala Lumpur', 'Protection desk (simulated contact)',
  'Employer reports to JTKSM — demo value, Legal to confirm', true, 24, ARRAY['P3MI → Malaysian agency'], 'Private Employment Agency licence (JTKSM)',
  'Fee limit — demo value, Legal to confirm.', NULL, 0, ARRAY['identity','gov_approval','bank','workplace','siskop2mi'], false),
 ('Saudi Arabia', 'Musaned (Ministry of Human Resources)', 'Musaned contract and visa', 'KBRI Riyadh / KJRI Jeddah', 'Protection desk (simulated contact)',
  'Employer reports through Musaned — demo value, Legal to confirm', true, 24, ARRAY['P3MI → Saudi recruitment office'], 'Saudi recruitment office licence',
  'Fee limit — demo value, Legal to confirm.', NULL, 0, ARRAY['identity','gov_approval','bank','workplace','siskop2mi'], false)
ON CONFLICT (country) DO NOTHING;

-- Called once by the demo story after placements exist.
CREATE OR REPLACE FUNCTION public.naya_ts_seed() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE e record; k text; p record; per timestamptz; i int; months int;
BEGIN
  -- Every demo employer starts fully verified (scenarios change this).
  FOR e IN SELECT * FROM public.employers WHERE is_id_verified LOOP
    INSERT INTO public.ts_employer_meta(employer_id, incorporated_on, clean_since)
    VALUES (e.id, CASE WHEN e.employer_type = 'corporate' THEN now() - interval '6 years' ELSE NULL END, now() - interval '14 months') ON CONFLICT DO NOTHING;
    FOREACH k IN ARRAY public.ts_required_checks(e.id) LOOP
      INSERT INTO public.ts_employer_checks(employer_id, check_key, status, detail, expires_at, updated_at)
      VALUES (e.id, k, 'passed', 'Verified at onboarding (demo)', CASE WHEN k = 'terms' THEN NULL ELSE now() + interval '10 months' END, now() - interval '100 days') ON CONFLICT DO NOTHING;
    END LOOP;
  END LOOP;
  -- Agency licences.
  INSERT INTO public.ts_agency_licences(provider_id, licence_no, authority, country, expires_at, status, last_checked_at)
  SELECT sp.id, CASE WHEN m.country_role = 'origin' THEN 'SIP3MI-2023-0418' ELSE 'EA 19C8712' END,
         CASE WHEN m.country_role = 'origin' THEN 'Ministry of Manpower (Indonesia)' ELSE 'Ministry of Manpower (Singapore)' END,
         CASE WHEN m.country_role = 'origin' THEN 'Indonesia' ELSE 'Singapore' END, now() + interval '400 days', 'valid', now()
  FROM public.service_providers sp JOIN public.manpower_providers m ON m.service_provider_id = sp.id
  ON CONFLICT DO NOTHING;
  -- Placements already working: contract, workplace, salary history (paid on time), check-ins answered.
  FOR p IN SELECT * FROM public.placements WHERE status IN ('onboarding', 'arrived', 'employed') LOOP
    PERFORM public.ts_prepare_placement(p.id);
    IF p.employment_start_at IS NOT NULL THEN
      DELETE FROM public.ts_workplace_checks WHERE placement_id = p.id;
      UPDATE public.ts_contracts SET confirmed_at = p.employment_start_at + interval '1 day',
             worker = (SELECT jsonb_object_agg(k2, jsonb_build_object('same', true)) FROM jsonb_object_keys(official) k2) WHERE placement_id = p.id;
      INSERT INTO public.ts_workplace_checks(placement_id, round, reason, requested_at, status, distance_m, face_score, ai_note, submitted_at, photos)
      VALUES (p.id, 1, 'First working day', p.employment_start_at, 'matched', 48, 97, 'AI-assisted review (simulated): all three photos consistent with the registered address.', p.employment_start_at + interval '3 hours',
              '{"entrance":{"sample":true},"room":{"sample":true},"selfie":{"sample":true}}'::jsonb);
      INSERT INTO public.ts_welfare(placement_id, kind, period, status, answer, due_at, answered_at)
      VALUES (p.id, 'week1_video', 'week1', 'answered', 'well', p.employment_start_at + interval '7 days', p.employment_start_at + interval '5 days')
      ON CONFLICT (placement_id, kind, period) DO UPDATE SET status = 'answered', answer = 'well', answered_at = excluded.answered_at;
      months := (extract(year FROM age(date_trunc('month', now()), date_trunc('month', p.employment_start_at))) * 12 + extract(month FROM age(date_trunc('month', now()), date_trunc('month', p.employment_start_at))))::int;
      FOR i IN 0..months LOOP
        per := date_trunc('month', p.employment_start_at) + make_interval(months => i);
        INSERT INTO public.ts_salary(placement_id, period, payday, contract_amount, paid_amount, paid_at, evidence, worker_answer, worker_answered_at)
        SELECT p.id, to_char(per, 'YYYY-MM'), per + interval '1 month' + interval '6 days', coalesce(w.salary_amount, 820),
               CASE WHEN per + interval '1 month' + interval '6 days' < now() THEN coalesce(w.salary_amount, 820) END,
               CASE WHEN per + interval '1 month' + interval '6 days' < now() THEN per + interval '1 month' + interval '5 days' END,
               CASE WHEN per + interval '1 month' + interval '6 days' < now() THEN 'Naya payroll · REF ' || upper(substr(md5(p.id::text || i), 1, 8)) END,
               CASE WHEN per + interval '1 month' + interval '6 days' < now() THEN 'full' END,
               CASE WHEN per + interval '1 month' + interval '6 days' < now() THEN per + interval '1 month' + interval '7 days' END
        FROM public.workers w WHERE w.id = p.worker_id
        ON CONFLICT (placement_id, period) DO UPDATE SET contract_amount = excluded.contract_amount, payday = excluded.payday, paid_amount = excluded.paid_amount, paid_at = excluded.paid_at, evidence = excluded.evidence,
          worker_answer = excluded.worker_answer, worker_answered_at = excluded.worker_answered_at;
        INSERT INTO public.ts_welfare(placement_id, kind, period, status, answer, due_at, answered_at)
        VALUES (p.id, 'monthly', to_char(per, 'YYYY-MM'),
                CASE WHEN per + interval '1 month' < now() THEN 'answered' ELSE 'due' END, CASE WHEN per + interval '1 month' < now() THEN 'well' END,
                per + interval '1 month' - interval '1 day', CASE WHEN per + interval '1 month' < now() THEN per + interval '1 month' - interval '3 days' END)
        ON CONFLICT (placement_id, kind, period) DO UPDATE SET status = excluded.status, answer = excluded.answer, answered_at = excluded.answered_at;
      END LOOP;
    END IF;
  END LOOP;
  -- Scenario A and B employers start unverified.
  IF EXISTS (SELECT 1 FROM public.employers WHERE company_name = 'Rahman Household') THEN PERFORM public.naya_ts_demo('A'); END IF;
  IF EXISTS (SELECT 1 FROM public.employers WHERE company_name = 'Harbourline Facilities Pte Ltd') THEN PERFORM public.naya_ts_demo('B'); END IF;
  DELETE FROM public.ts_audit;
  INSERT INTO public.ts_audit(actor, role, action, target, detail) VALUES ('System', 'system', 'trust_safety_enabled', 'Framework Draft 3', 'Demo data prepared');
END $$;

-- ================================================================== demo scenarios A–I (presenter set-up)
-- Run directly against the local database (no user context). Each resets only what its story needs.
CREATE OR REPLACE FUNCTION public.naya_ts_demo(_scenario text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE emp uuid; pid uuid; prov uuid; k text; per timestamptz; sid uuid; cid uuid;
BEGIN
  IF _scenario IN ('A', 'B') THEN
    -- A: a new household (Rahman) signs up; B: a 4-month-old company (Harbourline). Both start unverified.
    -- Find the employer by its sign-in email: the verification pages rename the company, so the name is not stable.
    SELECT e.id INTO emp FROM public.employers e JOIN auth.users u ON u.id = e.owner_user_id
     WHERE u.email = CASE WHEN _scenario = 'A' THEN 'rahman.household@demo.naya.asia' ELSE 'hr.harbourline@demo.naya.asia' END;
    IF emp IS NULL THEN RAISE EXCEPTION 'Scenario % employer account not found', _scenario; END IF;
    -- Undo anything entered on the verification pages.
    DELETE FROM public.corporate_employer_details WHERE employer_id = emp;
    DELETE FROM public.domestic_employer_details WHERE employer_id = emp;
    UPDATE public.employers SET
      company_name = CASE WHEN _scenario = 'A' THEN 'Rahman Household' ELSE 'Harbourline Facilities Pte Ltd' END,
      employer_type = CASE WHEN _scenario = 'A' THEN 'household' ELSE 'corporate' END,
      city = CASE WHEN _scenario = 'A' THEN 'Bedok' ELSE 'Jurong' END,
      country = 'Singapore', currency = 'SGD', logo_url = NULL, address = NULL
     WHERE id = emp;
    DELETE FROM public.ts_limit_exceptions WHERE employer_id = emp;
    DELETE FROM public.ts_cases WHERE employer_id = emp;
    DELETE FROM public.ts_employer_checks WHERE employer_id = emp;
    DELETE FROM public.ts_risk_events WHERE subject_id = emp;
    DELETE FROM public.jobs WHERE employer_id = emp;
    DELETE FROM public.identity_verification_requests WHERE user_id = (SELECT owner_user_id FROM public.employers WHERE id = emp);
    UPDATE public.employers SET verified = false, is_id_verified = false, is_business_verified = false WHERE id = emp;
    INSERT INTO public.ts_employer_meta(employer_id) VALUES (emp) ON CONFLICT DO NOTHING;
    IF _scenario = 'A' THEN
      UPDATE public.ts_employer_meta SET incorporated_on = NULL, clean_since = now(), sim_fail = '{}', sim_review = '{}', appeal_status = NULL WHERE employer_id = emp;
      RETURN jsonb_build_object('employer', 'rahman.household@demo.naya.asia');
    END IF;
    UPDATE public.ts_employer_meta SET incorporated_on = now() - interval '4 months', clean_since = now() - interval '4 months',
           sim_fail = ARRAY['business_activity'], sim_review = ARRAY['site_inspection'], appeal_status = NULL WHERE employer_id = emp;
    RETURN jsonb_build_object('employer', 'hr.harbourline@demo.naya.asia');
  ELSIF _scenario = 'C' THEN
    -- Nur (Lee family): the workplace address changed, so a new photo round is requested; her phone will be far away.
    SELECT id INTO pid FROM public.placements WHERE worker_name = 'Nur Aisyah' AND status = 'employed' LIMIT 1;
    DELETE FROM public.ts_cases WHERE placement_id = pid AND kind = 'workplace';
    DELETE FROM public.ts_workplace_checks WHERE placement_id = pid AND round > 1;
    INSERT INTO public.ts_workplace_checks(placement_id, round, reason, requested_at, sim_offset_m)
    VALUES (pid, 2, 'Workplace address changed by the employer', now() - interval '26 hours', 2300);
    UPDATE public.ts_workplace_checks SET reminded_at = NULL WHERE placement_id = pid AND round = 2;
    RETURN jsonb_build_object('worker', '+6281234560009');
  ELSIF _scenario IN ('D', 'F') THEN
    SELECT id INTO pid FROM public.placements WHERE worker_name = 'Melati Sari' AND status = 'employed' LIMIT 1;
    SELECT employer_id INTO emp FROM public.placements WHERE id = pid;
    DELETE FROM public.ts_cases WHERE placement_id = pid;
    DELETE FROM public.insurance_claims WHERE policy_id IN (SELECT id FROM public.insurance_policies WHERE placement_id = pid);
    DELETE FROM public.ts_risk_events WHERE subject_id = emp;
    UPDATE public.ts_employer_checks SET status = 'passed' WHERE employer_id = emp;
    per := date_trunc('month', now()) - interval '1 month';
    -- Last month's salary: payday was yesterday (D) or 9 days ago (F); nothing recorded.
    UPDATE public.ts_salary SET payday = now() - CASE WHEN _scenario = 'D' THEN interval '1 day' ELSE interval '9 days' END,
           paid_amount = NULL, paid_at = NULL, evidence = NULL, deductions = 0, deduction_note = NULL,
           worker_answer = CASE WHEN _scenario = 'F' THEN 'none' END, worker_answered_at = CASE WHEN _scenario = 'F' THEN now() - interval '8 days' END
     WHERE placement_id = pid AND period = to_char(per, 'YYYY-MM');
    UPDATE public.ts_welfare SET status = 'answered', answer = 'well', reminded_at = NULL WHERE placement_id = pid AND kind = 'monthly' AND status <> 'due';
    IF _scenario = 'F' THEN
      UPDATE public.ts_welfare SET status = 'missed', answer = NULL, answered_at = NULL, reminded_at = now() - interval '20 days'
       WHERE placement_id = pid AND kind = 'monthly' AND period IN (to_char(per, 'YYYY-MM'), to_char(per - interval '1 month', 'YYYY-MM'));
      cid := public.ts_open_case('salary', pid, 'Salary not received (' || to_char(per, 'YYYY-MM') || ')', 'high', 'worker', jsonb_build_object('period', to_char(per, 'YYYY-MM')), false);
      UPDATE public.ts_cases SET created_at = now() - interval '8 days', status = 'investigating' WHERE id = cid;
      UPDATE public.ts_case_events SET at = now() - interval '8 days' WHERE case_id = cid;
      PERFORM public.ts_event(cid, 'Worker confirmation: salary for ' || to_char(per, 'YYYY-MM') || ' not received. No payment recorded by the employer.', 'parties', 'evidence');
      UPDATE public.ts_case_events SET at = now() - interval '8 days' WHERE case_id = cid;
    END IF;
    RETURN jsonb_build_object('employer', 'lim.family@demo.naya.asia', 'worker', '+6281234560006');
  ELSIF _scenario IN ('E', 'G') THEN
    IF NOT EXISTS (SELECT 1 FROM public.placements WHERE worker_name = 'Nur Aisyah' AND status = 'employed') THEN
      -- An earlier story (refund, replacement) moved Nur on: put her back in her original job first.
      PERFORM public.naya_reset_scenario('Nur Aisyah');
      SELECT id INTO pid FROM public.placements WHERE worker_name = 'Nur Aisyah' AND type = 'original' ORDER BY created_at LIMIT 1;
      IF pid IS NOT NULL THEN PERFORM public.naya_journey_clean(pid); UPDATE public.placements SET status = 'employed' WHERE id = pid AND status <> 'employed'; END IF;
    END IF;
    SELECT id INTO pid FROM public.placements WHERE worker_name = 'Nur Aisyah' AND status = 'employed' LIMIT 1;
    IF pid IS NULL THEN RAISE EXCEPTION 'Nur''s job is missing from the demo data. Use Reset demo in the demo panel.'; END IF;
    SELECT employer_id INTO emp FROM public.placements WHERE id = pid;
    DELETE FROM public.ts_cases WHERE placement_id = pid AND kind IN ('sos', 'missing', 'salary', 'welfare');
    UPDATE public.ts_welfare SET status = 'answered', answer = coalesce(answer, 'well'), answered_at = coalesce(answered_at, due_at - interval '2 days') WHERE placement_id = pid AND kind = 'week1_video';
    DELETE FROM public.insurance_claims WHERE policy_id IN (SELECT id FROM public.insurance_policies WHERE placement_id = pid);
    DELETE FROM public.ts_risk_events WHERE subject_id = emp;
    UPDATE public.ts_employer_checks SET status = 'passed' WHERE employer_id = emp;
    UPDATE public.ts_salary SET paid_amount = contract_amount, paid_at = payday - interval '1 day', worker_answer = 'full',
           evidence = coalesce(evidence, 'Naya payroll'), worker_answered_at = payday WHERE placement_id = pid AND payday < now();
    RETURN jsonb_build_object('employer', 'lee.family@demo.naya.asia', 'worker', '+6281234560009');
  ELSIF _scenario = 'H' THEN
    SELECT sp.id INTO prov FROM public.service_providers sp JOIN public.manpower_providers m ON m.service_provider_id = sp.id WHERE m.country_role = 'origin' LIMIT 1;
    DELETE FROM public.ts_cases WHERE provider_id = prov AND kind = 'agency_compliance';
    UPDATE public.ts_agency_licences SET licence_no = 'SIP3MI-2023-0418', expires_at = now() - interval '2 hours', status = 'valid', note = NULL, renewal_evidence = NULL,
           last_checked_at = now() - interval '1 day' WHERE provider_id = prov;
    RETURN jsonb_build_object('agency', 'idmanpower');
  ELSIF _scenario = 'I' THEN
    -- Lim family: two earlier confirmed violations (35 points = Watch) and an open contract-substitution case.
    SELECT id INTO pid FROM public.placements WHERE worker_name = 'Melati Sari' AND status = 'employed' LIMIT 1;
    SELECT employer_id INTO emp FROM public.placements WHERE id = pid;
    DELETE FROM public.ts_cases WHERE placement_id = pid;
    DELETE FROM public.ts_risk_events WHERE subject_id = emp;
    UPDATE public.ts_employer_checks SET status = 'passed' WHERE employer_id = emp;
    INSERT INTO public.ts_risk_events(subject_type, subject_id, kind, points, note, confirmed_by, confirmed_at, expires_at) VALUES
      ('employer', emp, 'unpaid_salary', 20, 'Salary for 3 months ago confirmed unpaid until Naya intervened', 'Aisyah Rahman', now() - interval '80 days', now() - interval '80 days' + interval '12 months'),
      ('employer', emp, 'unusual_deduction', 15, 'S$200 "food" deduction not in the contract', 'Daniel Tan', now() - interval '40 days', now() - interval '40 days' + interval '12 months'),
      ('employer', emp, 'late_salary', 5, 'Expired example: late salary over a year ago', 'Daniel Tan', now() - interval '400 days', now() - interval '400 days' + interval '12 months');
    UPDATE public.ts_contracts SET worker = (SELECT jsonb_object_agg(k2, jsonb_build_object('same', k2 NOT IN ('hours', 'rest_days'), 'value',
             CASE k2 WHEN 'hours' THEN '14 hours a day' WHEN 'rest_days' THEN '1 rest day per month' ELSE NULL END)) FROM jsonb_object_keys(official) k2),
           mismatches = ARRAY['hours', 'rest_days'], confirmed_at = now() - interval '3 days' WHERE placement_id = pid;
    cid := public.ts_open_case('contract', pid, 'Contract substitution suspected', 'high', 'worker', jsonb_build_object('fields', ARRAY['hours', 'rest_days']), true);
    PERFORM public.ts_event(cid, 'Worker confirmation differs from the official contract: hours (14 a day vs 10) and rest days (1 vs 4 per month). A second, different contract was found in the worker''s photos.', 'naya', 'evidence');
    PERFORM public.ts_event(cid, 'Private call with the worker completed: she confirms she was asked to sign a new contract after arrival.', 'naya', 'contact');
    RETURN jsonb_build_object('admin', 'admin');
  END IF;
  IF _scenario IN ('W1', 'W2') THEN
    -- Nur (Lee family). W1: her first-week video check-in is open. W2: week 1 done, this month's check-in is open.
    SELECT id INTO pid FROM public.placements WHERE worker_name = 'Nur Aisyah' AND status = 'employed' LIMIT 1;
    DELETE FROM public.ts_cases WHERE placement_id = pid AND kind = 'welfare';
    per := date_trunc('month', now());
    UPDATE public.ts_welfare SET status = 'answered', answer = 'well', note = NULL, reminded_at = NULL,
           answered_at = coalesce(answered_at, due_at - interval '2 days')
     WHERE placement_id = pid AND (kind = 'week1_video' OR period < to_char(per, 'YYYY-MM'));
    INSERT INTO public.ts_welfare(placement_id, kind, period, due_at) VALUES (pid, 'week1_video', 'week1', now() + interval '6 days') ON CONFLICT DO NOTHING;
    INSERT INTO public.ts_welfare(placement_id, kind, period, due_at)
    VALUES (pid, 'monthly', to_char(per, 'YYYY-MM'), per + interval '1 month' - interval '1 day') ON CONFLICT DO NOTHING;
    UPDATE public.ts_welfare SET status = 'due', answer = NULL, note = NULL, answered_at = NULL, reminded_at = NULL,
           due_at = CASE WHEN _scenario = 'W2' THEN now() - interval '1 hour' ELSE due_at END
     WHERE placement_id = pid AND kind = 'monthly' AND period = to_char(per, 'YYYY-MM');
    IF _scenario = 'W1' THEN
      UPDATE public.ts_welfare SET status = 'due', answer = NULL, note = NULL, answered_at = NULL, due_at = now() + interval '6 days'
       WHERE placement_id = pid AND kind = 'week1_video';
    END IF;
    RETURN jsonb_build_object('worker', '+6281234560009');
  END IF;
  IF _scenario = 'K' THEN RETURN public.naya_demo_kl(_scenario); END IF;
  RAISE EXCEPTION 'Unknown scenario';
END $$;
`,amendSql=`-- =====================================================================================================
-- Product audit amendments (17 Dec 2026)
--   * configurable policy settings per market (nothing here is an approved commercial or legal figure)
--   * insurance separated from the hiring payment: employer pays the premium directly to the insurer
--   * insurance policies and claims (salary case ≠ claim)
--   * employer status model, enforced hiring limits, approved exceptions
--   * agency licence statuses, missing-worker report details, SOS types, worker safety reports
-- =====================================================================================================

-- ------------------------------------------------------------------ settings
CREATE TABLE IF NOT EXISTS public.naya_settings (
  market text NOT NULL,           -- 'ALL' | 'Singapore' | 'Taiwan' | ...
  key text NOT NULL,
  value jsonb NOT NULL,
  label text NOT NULL,
  source text NOT NULL,           -- where the default comes from
  confirmed boolean NOT NULL DEFAULT false,
  updated_by text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (market, key)
);
ALTER TABLE public.naya_settings ENABLE ROW LEVEL SECURITY;
INSERT INTO public.naya_settings(market, key, value, label, source, confirmed) VALUES
 ('ALL', 'hiring.household_limit', '1', 'Household employer: workers allowed at first', 'Trust & Safety Framework Draft 3', false),
 ('ALL', 'hiring.corporate_first6', '5', 'Company, first 6 months: workers allowed', 'Trust & Safety Framework Draft 3', false),
 ('ALL', 'hiring.corporate_after6', '20', 'Company after 6 clean months: workers allowed', 'Trust & Safety Framework Draft 3', false),
 ('ALL', 'hiring.corporate_after12', 'null', 'Company after 12 clean months (null = no limit, subject to approval)', 'Trust & Safety Framework Draft 3', false),
 ('ALL', 'hiring.spike_factor', '2', 'Flag when headcount grows more than this many times in 30 days', 'Trust & Safety Framework Draft 3', false),
 ('ALL', 'workplace.radius_m', '500', 'Workplace photo location match radius (metres)', 'Trust & Safety Framework Draft 3', false),
 ('ALL', 'workplace.reminder_h', '24', 'Remind the worker after (hours)', 'Trust & Safety Framework Draft 3', false),
 ('ALL', 'workplace.escalate_h', '72', 'Escalate to Naya after (hours)', 'Trust & Safety Framework Draft 3', false),
 ('ALL', 'vacancy.expiry_days', '30', 'Vacancy expiry (days)', 'Platform Description', false),
 ('ALL', 'operating.matching_enabled', 'true', 'Naya lists vacancies and matches workers (pending legal confirmation)', 'Conflict between Business Proposal and Platform Description', false),
 ('Singapore', 'insurance.premium', '80', 'Insurance premium per placement (demo, paid by the employer to the insurer)', 'Previous demo bill; not an approved premium', false),
 ('Singapore', 'insurance.commission_pct', '15', 'Insurer commission to Naya (% of premium, demo)', 'Placeholder for the agreed commission', false),
 ('Singapore', 'refund.amount', '725', 'Refund of retained fee components (demo)', 'Previous demo business model', false)
ON CONFLICT DO NOTHING;

CREATE OR REPLACE FUNCTION public.naya_setting(_market text, _key text) RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT value FROM public.naya_settings WHERE key = _key AND market IN (coalesce(_market, 'ALL'), 'ALL') ORDER BY (market = 'ALL') LIMIT 1
$$;
CREATE OR REPLACE FUNCTION public.naya_settings_list() RETURNS SETOF public.naya_settings LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT * FROM public.naya_settings ORDER BY market = 'ALL' DESC, market, key
$$;
CREATE OR REPLACE FUNCTION public.naya_settings_update(_market text, _key text, _value jsonb) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Only Naya admins'; END IF;
  UPDATE public.naya_settings SET value = _value, updated_by = public.ts_actor(), updated_at = now() WHERE market = _market AND key = _key;
  IF NOT FOUND THEN RAISE EXCEPTION 'Unknown setting'; END IF;
  PERFORM public.ts_log('setting_changed', _market || ' ' || _key, _value::text);
END $$;

-- ------------------------------------------------------------------ hiring-limit exceptions (approved, audited)
CREATE TABLE IF NOT EXISTS public.ts_limit_exceptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid NOT NULL REFERENCES public.employers(id) ON DELETE CASCADE,
  new_limit int NOT NULL,
  reason text NOT NULL,
  status text NOT NULL DEFAULT 'requested',   -- requested | approved | rejected
  requested_at timestamptz NOT NULL DEFAULT now(),
  approved_by text, approved_at timestamptz, expires_at timestamptz, decision_note text
);
-- Settings now drive the workplace and hiring rules.
CREATE OR REPLACE FUNCTION public.ts_hiring(_employer uuid) RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH e AS (SELECT e.*, coalesce(m.clean_since, e.created_at) cs FROM public.employers e LEFT JOIN public.ts_employer_meta m ON m.employer_id = e.id WHERE e.id = _employer),
       -- A worker being replaced does not use up a place: the replacement takes it over.
       working AS (SELECT count(*) n FROM public.placements p WHERE p.employer_id = _employer AND p.status IN ('arrived', 'employed')
                     AND NOT EXISTS (SELECT 1 FROM public.employment_cases c WHERE c.placement_id = p.id AND (c.resolution_type = 'replacement' OR c.preferred_outcome = 'replacement') AND c.status <> 'closed')),
       joining AS (SELECT count(*) n FROM public.placements p WHERE p.employer_id = _employer AND p.status = 'onboarding'),
       recent AS (SELECT count(*) n FROM public.placements p WHERE p.employer_id = _employer AND p.created_at > now() - interval '30 days' AND p.status IN ('onboarding', 'arrived', 'employed')),
       base AS (SELECT CASE
                  WHEN e.employer_type <> 'corporate' THEN (public.naya_setting(e.country, 'hiring.household_limit'))::text::int
                  WHEN e.cs > now() - interval '6 months' THEN (public.naya_setting(e.country, 'hiring.corporate_first6'))::text::int
                  WHEN e.cs > now() - interval '12 months' THEN (public.naya_setting(e.country, 'hiring.corporate_after6'))::text::int
                  ELSE nullif(public.naya_setting(e.country, 'hiring.corporate_after12')::text, 'null')::int END AS lim FROM e),
       ex AS (SELECT * FROM public.ts_limit_exceptions x WHERE x.employer_id = _employer AND x.status = 'approved' AND (x.expires_at IS NULL OR x.expires_at > now()) ORDER BY x.approved_at DESC LIMIT 1)
  SELECT jsonb_build_object(
    'limit', coalesce((SELECT new_limit FROM ex), (SELECT lim FROM base)),
    'base_limit', (SELECT lim FROM base),
    'exception', (SELECT jsonb_build_object('limit', new_limit, 'reason', reason, 'approved_by', approved_by, 'approved_at', approved_at, 'expires_at', expires_at) FROM ex),
    'tier', CASE WHEN e.employer_type <> 'corporate' THEN 'Household' WHEN e.cs > now() - interval '6 months' THEN 'Company, first 6 months'
                 WHEN e.cs > now() - interval '12 months' THEN 'Company, 6+ clean months' ELSE 'Company, 12+ clean months' END,
    'working', (SELECT n FROM working), 'joining', (SELECT n FROM joining),
    'active', (SELECT n FROM working) + (SELECT n FROM joining),
    'full', coalesce((SELECT new_limit FROM ex), (SELECT lim FROM base)) IS NOT NULL AND (SELECT n FROM working) + (SELECT n FROM joining) >= coalesce((SELECT new_limit FROM ex), (SELECT lim FROM base)),
    'growth_review', e.employer_type = 'corporate' AND (SELECT n FROM working) + (SELECT n FROM joining) - (SELECT n FROM recent) > 0
                     AND ((SELECT n FROM working) + (SELECT n FROM joining))::numeric > (public.naya_setting(e.country, 'hiring.spike_factor'))::text::numeric * ((SELECT n FROM working) + (SELECT n FROM joining) - (SELECT n FROM recent)),
    'clean_since', e.cs)
  FROM e
$$;

CREATE OR REPLACE FUNCTION public.naya_ts_request_exception(_new_limit int, _reason text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE eid uuid;
BEGIN
  SELECT id INTO eid FROM public.employers WHERE owner_user_id = auth.uid() LIMIT 1;
  IF eid IS NULL THEN RAISE EXCEPTION 'Only employers'; END IF;
  IF coalesce(trim(_reason), '') = '' THEN RAISE EXCEPTION 'Explain why you need more workers'; END IF;
  IF EXISTS (SELECT 1 FROM public.ts_limit_exceptions WHERE employer_id = eid AND status = 'requested') THEN RAISE EXCEPTION 'A request is already waiting for Naya'; END IF;
  INSERT INTO public.ts_limit_exceptions(employer_id, new_limit, reason) VALUES (eid, _new_limit, trim(_reason));
  PERFORM public.ts_log('limit_exception_requested', (SELECT company_name FROM public.employers WHERE id = eid), _new_limit || ': ' || _reason);
  RETURN jsonb_build_object('ok', true);
END $$;
CREATE OR REPLACE FUNCTION public.naya_ts_decide_exception(_id uuid, _approve boolean, _note text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE x public.ts_limit_exceptions%ROWTYPE;
BEGIN
  IF NOT public.naya_is_admin() THEN RAISE EXCEPTION 'Only Naya'; END IF;
  IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Write the reason for the decision'; END IF;
  UPDATE public.ts_limit_exceptions SET status = CASE WHEN _approve THEN 'approved' ELSE 'rejected' END, approved_by = public.ts_actor(), approved_at = now(),
         expires_at = CASE WHEN _approve THEN now() + interval '12 months' END, decision_note = trim(_note)
   WHERE id = _id AND status = 'requested' RETURNING * INTO x;
  IF NOT FOUND THEN RAISE EXCEPTION 'Request not found'; END IF;
  PERFORM public.ts_log(CASE WHEN _approve THEN 'limit_exception_approved' ELSE 'limit_exception_rejected' END, (SELECT company_name FROM public.employers WHERE id = x.employer_id), x.new_limit || ': ' || _note);
  PERFORM public.ts_notify_user((SELECT owner_user_id FROM public.employers WHERE id = x.employer_id), 'employer',
    CASE WHEN _approve THEN 'Hiring limit raised' ELSE 'Hiring limit request declined' END, _note, '/employer/trust');
  RETURN jsonb_build_object('ok', true);
END $$;

-- ------------------------------------------------------------------ employer status (one label for every portal)
CREATE OR REPLACE FUNCTION public.ts_employer_status(_employer uuid) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN (public.ts_risk('employer', _employer)->>'level') = 'block' THEN 'blocked'
    WHEN (public.ts_risk('employer', _employer)->>'level') = 'suspend' THEN 'suspended'
    WHEN (public.ts_risk('employer', _employer)->>'level') = 'pause' THEN 'restricted'
    WHEN public.ts_employer_overall(_employer) = 'failed' THEN 'restricted'
    WHEN public.ts_employer_overall(_employer) = 'expired' THEN 'expired'
    WHEN public.ts_employer_overall(_employer) = 'in_review' THEN 'pending'
    WHEN public.ts_employer_overall(_employer) = 'verified' THEN 'verified'
    ELSE 'unverified' END
$$;

-- Posting jobs, opening worker profiles and sending offers: verified, not restricted, within the hiring limit.
CREATE OR REPLACE FUNCTION public.ts_tg_hiring_guard() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r text; eid uuid; h jsonb;
BEGIN
  IF auth.uid() IS NULL THEN RETURN NEW; END IF;
  IF TG_TABLE_NAME = 'jobs' THEN eid := NEW.employer_id;
  ELSE SELECT j.employer_id INTO eid FROM public.applications a JOIN public.jobs j ON j.id = a.job_id WHERE a.id = NEW.application_id; END IF;
  IF eid IS NULL OR NOT EXISTS (SELECT 1 FROM public.employers WHERE id = eid AND owner_user_id = auth.uid()) THEN RETURN NEW; END IF;
  r := public.ts_employer_block_reason(eid);
  IF r IS NOT NULL THEN RAISE EXCEPTION 'You can''t % yet: %.', CASE TG_TABLE_NAME WHEN 'jobs' THEN 'post a job' ELSE 'send an offer' END, r; END IF;
  IF TG_TABLE_NAME = 'job_offers' THEN
    h := public.ts_hiring(eid);
    IF (h->>'full')::boolean THEN
      RAISE EXCEPTION 'Hiring limit reached: % working and % joining of % allowed. Ask Naya to raise your limit.', h->>'working', h->>'joining', h->>'limit';
    END IF;
  END IF;
  RETURN NEW;
END $$;

-- ------------------------------------------------------------------ insurance (paid directly to the insurer)
CREATE SEQUENCE IF NOT EXISTS public.insurance_policy_seq START 1001;
CREATE TABLE IF NOT EXISTS public.insurance_policies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement_id uuid NOT NULL UNIQUE REFERENCES public.placements(id) ON DELETE CASCADE,
  insurer_id uuid REFERENCES public.service_providers(id),
  policy_no text,
  product text NOT NULL,
  policyholder text NOT NULL,
  beneficiary text NOT NULL,
  payer text NOT NULL DEFAULT 'Employer (paid directly to the insurer)',
  coverage text NOT NULL,
  limit_text text NOT NULL,
  exclusions text[] NOT NULL DEFAULT '{}',
  premium numeric NOT NULL,
  currency text NOT NULL,
  premium_status text NOT NULL DEFAULT 'unpaid',     -- unpaid | paid | failed
  premium_ref text,
  premium_paid_at timestamptz,
  commission_pct numeric NOT NULL,
  commission_amount numeric NOT NULL,
  commission_status text NOT NULL DEFAULT 'not_due', -- not_due | due | received
  commission_ref text,
  status text NOT NULL DEFAULT 'quoted',              -- quoted | active | expired | cancelled
  effective_from timestamptz,
  expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE SEQUENCE IF NOT EXISTS public.insurance_claim_seq START 1;
CREATE TABLE IF NOT EXISTS public.insurance_claims (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE,
  policy_id uuid NOT NULL REFERENCES public.insurance_policies(id) ON DELETE CASCADE,
  ts_case_id uuid REFERENCES public.ts_cases(id) ON DELETE SET NULL,
  claim_type text NOT NULL DEFAULT 'unpaid_wages',
  amount numeric NOT NULL,
  status text NOT NULL DEFAULT 'submitted',   -- submitted | evidence_requested | under_review | approved | rejected | settled
  decision_reason text,
  payment_ref text,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  decided_at timestamptz,
  settled_at timestamptz
);
ALTER TABLE public.insurance_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insurance_claims ENABLE ROW LEVEL SECURITY;

-- Quote (or the existing policy) for a placement.
CREATE OR REPLACE FUNCTION public.naya_insurance_for(_placement uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p public.placements%ROWTYPE; pol public.insurance_policies%ROWTYPE; prem numeric; pct numeric; ins uuid; party text;
BEGIN
  party := public.naya_placement_party(_placement);
  IF party IS NULL AND NOT EXISTS (SELECT 1 FROM public.service_providers WHERE user_id = auth.uid() AND provider_type = 'insurance') THEN RAISE EXCEPTION 'Not your placement'; END IF;
  SELECT * INTO p FROM public.placements WHERE id = _placement;
  SELECT * INTO pol FROM public.insurance_policies WHERE placement_id = _placement;
  IF NOT FOUND THEN
    prem := (public.naya_setting(p.country, 'insurance.premium'))::text::numeric;
    pct := (public.naya_setting(p.country, 'insurance.commission_pct'))::text::numeric;
    SELECT id INTO ins FROM public.service_providers WHERE provider_type = 'insurance' ORDER BY created_at LIMIT 1;
    INSERT INTO public.insurance_policies(placement_id, insurer_id, product, policyholder, beneficiary, coverage, limit_text, exclusions, premium, currency, commission_pct, commission_amount)
    VALUES (_placement, ins, 'Unpaid wage protection (demo product)', p.employer_name, p.worker_name,
            'Unpaid salary of the insured worker, assessed against the policy terms after Naya''s investigation',
            'Up to 3 months of contract salary (demo, to be set by the insurer)',
            ARRAY['Salary paid in full (confirmed by the worker)', 'Deductions allowed by the contract and law', 'Periods after the employment ended', 'Claims without an investigation outcome'],
            prem, p.currency, pct, round(prem * pct / 100, 2))
    RETURNING * INTO pol;
  END IF;
  RETURN to_jsonb(pol) || jsonb_build_object('insurer_name', (SELECT provider_name FROM public.service_providers WHERE id = pol.insurer_id),
    'claims', coalesce((SELECT jsonb_agg(to_jsonb(c) ORDER BY c.submitted_at DESC) FROM public.insurance_claims c WHERE c.policy_id = pol.id), '[]'::jsonb));
END $$;

-- Employer pays the premium directly to the insurer (simulated). Naya does not receive this money.
CREATE OR REPLACE FUNCTION public.naya_pay_premium(_placement uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pol public.insurance_policies%ROWTYPE; uid uuid;
BEGIN
  IF public.naya_placement_party(_placement) NOT IN ('employer', 'admin') THEN RAISE EXCEPTION 'Only the employer pays the premium'; END IF;
  PERFORM public.naya_insurance_for(_placement);
  SELECT * INTO pol FROM public.insurance_policies WHERE placement_id = _placement;
  IF pol.premium_status = 'paid' THEN RAISE EXCEPTION 'The premium is already paid (receipt %)', pol.premium_ref; END IF;
  UPDATE public.insurance_policies SET premium_status = 'paid', premium_paid_at = now(),
         premium_ref = 'INS-PAY-' || upper(substr(md5(random()::text), 1, 8)),
         policy_no = 'KSK-UWP-' || to_char(now(), 'YYYY') || '-' || nextval('public.insurance_policy_seq'),
         status = 'active', effective_from = now(), expires_at = now() + interval '24 months', commission_status = 'due'
   WHERE id = pol.id RETURNING * INTO pol;
  SELECT user_id INTO uid FROM public.service_providers WHERE id = pol.insurer_id;
  PERFORM public.ts_notify_user(uid, 'service_provider', 'Premium received (simulated)', pol.policyholder || ' · ' || pol.policy_no, '/provider/trust');
  PERFORM public.ts_log('premium_paid_to_insurer', pol.policy_no, pol.currency || ' ' || pol.premium || ' · ' || pol.premium_ref);
  RETURN to_jsonb(pol);
END $$;

-- Insurer pays Naya its commission on a paid premium.
CREATE OR REPLACE FUNCTION public.naya_insurer_pay_commission(_policy uuid) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pol public.insurance_policies%ROWTYPE;
BEGIN
  SELECT * INTO pol FROM public.insurance_policies WHERE id = _policy AND insurer_id IN (SELECT public.naya_my_provider_ids());
  IF NOT FOUND THEN RAISE EXCEPTION 'Not your policy'; END IF;
  IF pol.commission_status <> 'due' THEN RAISE EXCEPTION 'No commission is due on this policy'; END IF;
  UPDATE public.insurance_policies SET commission_status = 'received', commission_ref = 'COM-' || upper(substr(md5(random()::text), 1, 8)) WHERE id = _policy RETURNING * INTO pol;
  PERFORM public.ts_log('commission_received', pol.policy_no, pol.currency || ' ' || pol.commission_amount || ' · ' || pol.commission_ref);
  RETURN to_jsonb(pol);
END $$;

-- Insurer portal view.
CREATE OR REPLACE FUNCTION public.naya_insurer_view() RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.service_providers WHERE user_id = auth.uid() AND provider_type = 'insurance') THEN RETURN NULL; END IF;
  RETURN jsonb_build_object(
    'policies', coalesce((SELECT jsonb_agg(to_jsonb(p) || jsonb_build_object('placement_code', pl.code, 'placement_status', pl.status,
                  'claims', coalesce((SELECT jsonb_agg(to_jsonb(c) ORDER BY c.submitted_at DESC) FROM public.insurance_claims c WHERE c.policy_id = p.id), '[]'::jsonb)) ORDER BY p.created_at DESC)
                FROM public.insurance_policies p JOIN public.placements pl ON pl.id = p.placement_id WHERE p.insurer_id IN (SELECT public.naya_my_provider_ids())), '[]'::jsonb),
    'claims', coalesce((SELECT jsonb_agg(to_jsonb(c) || jsonb_build_object('policy_no', p.policy_no, 'beneficiary', p.beneficiary, 'policyholder', p.policyholder, 'currency', p.currency,
                  'case_code', tc.code, 'case_title', tc.title, 'case_outcome', tc.outcome,
                  'salary', (SELECT jsonb_agg(to_jsonb(s) ORDER BY s.period DESC) FROM public.ts_salary s WHERE s.placement_id = p.placement_id),
                  'events', (SELECT jsonb_agg(jsonb_build_object('at', e.at, 'body', e.body) ORDER BY e.at) FROM public.ts_case_events e WHERE e.case_id = tc.id AND e.visibility = 'parties'))
                  ORDER BY c.submitted_at DESC)
                FROM public.insurance_claims c JOIN public.insurance_policies p ON p.id = c.policy_id LEFT JOIN public.ts_cases tc ON tc.id = c.ts_case_id
               WHERE p.insurer_id IN (SELECT public.naya_my_provider_ids())), '[]'::jsonb),
    'salary_cases', coalesce((SELECT jsonb_agg(jsonb_build_object('code', c.code, 'title', c.title, 'status', c.status, 'created_at', c.created_at, 'claim_status', c.claim_status) ORDER BY c.created_at DESC)
                FROM public.ts_cases c WHERE c.kind = 'salary' AND c.status IN ('open', 'investigating')), '[]'::jsonb));
END $$;

-- Insurer decides a claim.
CREATE OR REPLACE FUNCTION public.naya_insurer_claim_action(_claim uuid, _action text, _note text, _ref text DEFAULT NULL) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.insurance_claims%ROWTYPE; pol public.insurance_policies%ROWTYPE; nxt text; msg text;
BEGIN
  SELECT c2.* INTO c FROM public.insurance_claims c2 JOIN public.insurance_policies p ON p.id = c2.policy_id
   WHERE c2.id = _claim AND p.insurer_id IN (SELECT public.naya_my_provider_ids());
  IF NOT FOUND THEN RAISE EXCEPTION 'Not your claim'; END IF;
  SELECT * INTO pol FROM public.insurance_policies WHERE id = c.policy_id;
  nxt := CASE _action WHEN 'request_evidence' THEN 'evidence_requested' WHEN 'review' THEN 'under_review' WHEN 'approve' THEN 'approved'
                      WHEN 'reject' THEN 'rejected' WHEN 'settle' THEN 'settled' END;
  IF nxt IS NULL THEN RAISE EXCEPTION 'Unknown action'; END IF;
  IF c.status IN ('rejected', 'settled') THEN RAISE EXCEPTION 'This claim is closed'; END IF;
  IF _action = 'settle' AND c.status <> 'approved' THEN RAISE EXCEPTION 'Approve the claim before settling it'; END IF;
  IF _action IN ('approve', 'reject', 'request_evidence') AND coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Write the reason'; END IF;
  IF _action = 'settle' AND coalesce(trim(_ref), '') = '' THEN RAISE EXCEPTION 'Enter the payment reference'; END IF;
  UPDATE public.insurance_claims SET status = nxt, decision_reason = coalesce(nullif(trim(_note), ''), decision_reason),
         payment_ref = CASE WHEN _action = 'settle' THEN trim(_ref) ELSE payment_ref END,
         decided_at = CASE WHEN _action IN ('approve', 'reject') THEN now() ELSE decided_at END,
         settled_at = CASE WHEN _action = 'settle' THEN now() ELSE settled_at END WHERE id = _claim;
  msg := 'Insurer: claim ' || c.code || ' ' || replace(nxt, '_', ' ') || coalesce(' · ' || nullif(trim(_note), ''), '') || CASE WHEN _action = 'settle' THEN ' · payment ref ' || _ref || ' (simulated)' ELSE '' END || '.';
  IF c.ts_case_id IS NOT NULL THEN
    UPDATE public.ts_cases SET claim_status = CASE WHEN nxt = 'settled' THEN 'settled' WHEN nxt = 'rejected' THEN 'rejected' WHEN nxt = 'approved' THEN 'approved' ELSE 'insurer_review' END, updated_at = now() WHERE id = c.ts_case_id;
    PERFORM public.ts_event(c.ts_case_id, msg, 'parties', 'decision');
    PERFORM public.ts_notify(c.ts_case_id, ARRAY['naya'], 'Claim ' || replace(nxt, '_', ' '), c.code);
    IF nxt = 'settled' THEN
      PERFORM public.ts_event(c.ts_case_id, 'Your unpaid salary claim was paid by the insurer. Reference ' || _ref || '.', 'worker', 'contact');
      PERFORM public.ts_notify(c.ts_case_id, ARRAY['worker'], 'Unpaid salary claim paid', 'Reference ' || _ref);
    END IF;
  END IF;
  PERFORM public.ts_log('claim_' || nxt, c.code, coalesce(_note, '') || coalesce(' ' || _ref, ''));
  RETURN jsonb_build_object('status', nxt);
END $$;
CREATE OR REPLACE FUNCTION public.ts_tg_claim_code() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.code IS NULL THEN NEW.code := 'CLM-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('public.insurance_claim_seq')::text, 4, '0'); END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS ts_claim_code ON public.insurance_claims;
CREATE TRIGGER ts_claim_code BEFORE INSERT ON public.insurance_claims FOR EACH ROW EXECUTE FUNCTION public.ts_tg_claim_code();

-- ------------------------------------------------------------------ agency licences: more statuses, issue date, documents
ALTER TABLE public.ts_agency_licences ADD COLUMN IF NOT EXISTS issued_at timestamptz;
ALTER TABLE public.ts_agency_licences ADD COLUMN IF NOT EXISTS documents text[] NOT NULL DEFAULT '{}';
ALTER TABLE public.ts_agency_licences ADD COLUMN IF NOT EXISTS sim_unavailable boolean NOT NULL DEFAULT false;
-- status values now: valid | expiring | expired | suspended | revoked | verification_unavailable | renewal_submitted

CREATE OR REPLACE FUNCTION public.ts_agency_block_reason(_provider uuid) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN (SELECT status FROM public.ts_agency_licences WHERE provider_id = _provider) IN ('expired', 'suspended', 'revoked', 'renewal_submitted') THEN 'Licence ' ||
         replace((SELECT status FROM public.ts_agency_licences WHERE provider_id = _provider), '_', ' ')
    WHEN (public.ts_risk('agency', _provider)->>'level') IN ('block', 'suspend') THEN 'Agency ' || (public.ts_risk('agency', _provider)->>'level') || 'ed after confirmed violations'
    ELSE NULL END
$$;

-- ------------------------------------------------------------------ missing-worker report: full details + neutral wording + closure guard
CREATE OR REPLACE FUNCTION public.ts_unpaid_salary(_placement uuid) RETURNS numeric LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT coalesce(sum(contract_amount - deductions - coalesce(paid_amount, 0)), 0) FROM public.ts_salary
   WHERE placement_id = _placement AND payday < now() AND coalesce(paid_amount, 0) < contract_amount - deductions
$$;

-- ------------------------------------------------------------------ worker safety reports (confidential)
CREATE OR REPLACE FUNCTION public.naya_ts_worker_report(_type text, _note text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid; cid uuid; lbl text; sev text;
BEGIN
  pid := public.ts_my_placement();
  IF pid IS NULL THEN RAISE EXCEPTION 'No active employment'; END IF;
  lbl := CASE _type WHEN 'unsafe_workplace' THEN 'Unsafe workplace' WHEN 'deductions' THEN 'Excessive salary deductions' WHEN 'abuse' THEN 'Abuse'
                    WHEN 'passport' THEN 'Passport kept by someone else' WHEN 'contract' THEN 'Different contract or job' ELSE NULL END;
  IF lbl IS NULL THEN RAISE EXCEPTION 'Choose what happened'; END IF;
  sev := CASE WHEN _type IN ('abuse', 'passport') THEN 'high' ELSE 'medium' END;
  cid := public.ts_open_case(CASE WHEN _type = 'contract' THEN 'contract' ELSE 'welfare' END, pid, 'Worker report: ' || lbl, sev, 'worker',
                             jsonb_build_object('report_type', _type, 'note', _note), true);
  PERFORM public.ts_event(cid, 'Worker reported: ' || lbl || coalesce('. “' || nullif(trim(_note), '') || '”', '') || '. Confidential: not shared with the employer. A report alone never counts against anyone until it is confirmed.', 'naya', 'evidence');
  PERFORM public.ts_event(cid, 'Thank you. A Naya officer will contact you privately. Your employer is not told.', 'worker', 'contact');
  PERFORM public.ts_notify(cid, ARRAY['naya'], 'Worker report: ' || lbl, 'Confidential. Contact the worker privately.');
  RETURN jsonb_build_object('case_id', cid);
END $$;

-- ------------------------------------------------------------------ demo data for these amendments (called by the story after naya_ts_seed)
CREATE OR REPLACE FUNCTION public.naya_amend_seed() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE p record; ins uuid; prem numeric; pct numeric;
BEGIN
  SELECT id INTO ins FROM public.service_providers WHERE provider_type = 'insurance' ORDER BY created_at LIMIT 1;
  FOR p IN SELECT * FROM public.placements WHERE status IN ('arrived', 'employed') LOOP
    prem := (public.naya_setting(p.country, 'insurance.premium'))::text::numeric;
    pct := (public.naya_setting(p.country, 'insurance.commission_pct'))::text::numeric;
    INSERT INTO public.insurance_policies(placement_id, insurer_id, policy_no, product, policyholder, beneficiary, coverage, limit_text, exclusions, premium, currency,
           premium_status, premium_ref, premium_paid_at, commission_pct, commission_amount, commission_status, commission_ref, status, effective_from, expires_at)
    VALUES (p.id, ins, 'KSK-UWP-2026-' || nextval('public.insurance_policy_seq'), 'Unpaid wage protection (demo product)', p.employer_name, p.worker_name,
            'Unpaid salary of the insured worker, assessed against the policy terms after Naya''s investigation',
            'Up to 3 months of contract salary (demo, to be set by the insurer)',
            ARRAY['Salary paid in full (confirmed by the worker)', 'Deductions allowed by the contract and law', 'Periods after the employment ended', 'Claims without an investigation outcome'],
            prem, p.currency, 'paid', 'INS-PAY-' || upper(substr(md5(p.id::text), 1, 8)), coalesce(p.arrived_at, p.created_at),
            pct, round(prem * pct / 100, 2), 'received', 'COM-' || upper(substr(md5(p.id::text || 'c'), 1, 8)), 'active', coalesce(p.arrived_at, p.created_at), coalesce(p.arrived_at, p.created_at) + interval '24 months')
    ON CONFLICT (placement_id) DO NOTHING;
  END LOOP;
  -- The Lim household employs Melati and is preparing Bambang: an approved, audited exception to the household limit of 1.
  INSERT INTO public.ts_limit_exceptions(employer_id, new_limit, reason, status, requested_at, approved_by, approved_at, expires_at, decision_note)
  SELECT e.id, 2, 'Second helper to care for an elderly parent living with the family', 'approved', now() - interval '40 days', 'Aisyah Rahman (Naya Ops)', now() - interval '38 days', now() + interval '11 months',
         'Home visit report and household income checked; space for a second helper confirmed'
    FROM public.employers e WHERE e.company_name = 'Lim Family'
     AND NOT EXISTS (SELECT 1 FROM public.ts_limit_exceptions x WHERE x.employer_id = e.id);
  -- Workers already matched or placed hold a verified BNSP certificate (recorded by their P3MI); job seekers start untrained.
  INSERT INTO public.worker_certification(worker_id, occupation, skkni_units, bnsp_certified, cert_no, job_scheme, issued_at, expires_at, upload_name,
         verification_status, verified_by, verified_at, training_status, training_provider)
  SELECT w.id, 'Domestic worker (Penata Laksana Rumah Tangga)', ARRAY['Clean and tidy the house', 'Prepare simple meals', 'Care for children and the elderly'], true,
         'BNSP-PLRT-' || upper(substr(md5(w.id::text), 1, 8)), 'Penata Laksana Rumah Tangga', current_date - 200, current_date + 900, 'bnsp-certificate.pdf',
         'verified', 'Recruit First Indonesia', now() - interval '150 days', 'certified', 'Recruit First training centre'
    FROM public.workers w
   WHERE EXISTS (SELECT 1 FROM public.applications a JOIN public.job_offers o ON o.application_id = a.id WHERE a.worker_id = w.id)
      OR EXISTS (SELECT 1 FROM public.placements px WHERE px.worker_id = w.id)
  ON CONFLICT DO NOTHING;
  -- Workers with a placement have the consents their onboarding needs (fixes "active employment, consent not given").
  INSERT INTO public.consent_records(worker_id, consent_type, granted, granted_at, purpose)
  SELECT DISTINCT ON (pl.worker_id, t.ct) pl.worker_id, t.ct, true, pl.created_at, t.purpose FROM public.placements pl
   CROSS JOIN (VALUES ('core_account', 'account and identity'), ('onboarding_documents', 'sharing placement documents with the manpower agencies'), ('service_insurance', 'insurance policy bought by the employer')) t(ct, purpose)
   WHERE NOT EXISTS (SELECT 1 FROM public.consent_records c WHERE c.worker_id = pl.worker_id AND c.consent_type = t.ct)
  ON CONFLICT DO NOTHING;
  UPDATE public.ts_agency_licences SET issued_at = expires_at - interval '3 years', documents = ARRAY['Licence certificate (PDF)', 'Authority register extract']
   WHERE issued_at IS NULL;
  INSERT INTO public.ts_audit(actor, role, action, target, detail)
  SELECT 'Aisyah Rahman', 'naya', 'limit_exception_approved', 'Lim Family', '2: household space and income checked' WHERE EXISTS (SELECT 1 FROM public.employers WHERE company_name = 'Lim Family');
END $$;

-- ------------------------------------------------------------------ skills & certification (SKKNI / BNSP)
-- Naya records and tracks; the P3MI handles training and official BNSP certification.
CREATE TABLE IF NOT EXISTS public.worker_certification (
  worker_id uuid PRIMARY KEY REFERENCES public.workers(id) ON DELETE CASCADE,
  occupation text,
  skkni_units text[] NOT NULL DEFAULT '{}',
  bnsp_certified boolean NOT NULL DEFAULT false,
  cert_no text, job_scheme text, issued_at date, expires_at date, upload_name text,
  verification_status text NOT NULL DEFAULT 'not_submitted',   -- not_submitted | pending | verified | rejected
  verified_by text, verified_at timestamptz,
  training_status text NOT NULL DEFAULT 'not_started',         -- not_started | ready | assigned | in_training | completed | cert_pending | certified | expired
  training_provider text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.worker_certification ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.naya_cert_view(_worker uuid DEFAULT NULL) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE wid uuid; r public.worker_certification%ROWTYPE;
BEGIN
  wid := coalesce(_worker, public.naya_my_worker_id());
  IF wid IS NULL THEN RETURN NULL; END IF;
  IF _worker IS NOT NULL AND wid <> coalesce(public.naya_my_worker_id(), '00000000-0000-0000-0000-000000000000') AND NOT public.naya_is_admin()
     AND NOT EXISTS (SELECT 1 FROM public.service_providers sp JOIN public.manpower_providers m ON m.service_provider_id = sp.id WHERE sp.user_id = auth.uid()) THEN
    RAISE EXCEPTION 'Not allowed';
  END IF;
  INSERT INTO public.worker_certification(worker_id) VALUES (wid) ON CONFLICT DO NOTHING;
  SELECT * INTO r FROM public.worker_certification WHERE worker_id = wid;
  IF r.expires_at IS NOT NULL AND r.expires_at < current_date AND r.training_status = 'certified' THEN
    UPDATE public.worker_certification SET training_status = 'expired' WHERE worker_id = wid RETURNING * INTO r;
  END IF;
  RETURN to_jsonb(r) || jsonb_build_object('worker_name', (SELECT full_name FROM public.workers WHERE id = wid),
    'deployable', r.training_status = 'certified' AND r.verification_status = 'verified');
END $$;

-- Worker records her own skills and certificate details (Naya does not certify anything).
CREATE OR REPLACE FUNCTION public.naya_cert_save(_d jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE wid uuid; bnsp boolean;
BEGIN
  wid := public.naya_my_worker_id();
  IF wid IS NULL THEN RAISE EXCEPTION 'Only workers'; END IF;
  bnsp := coalesce((_d->>'bnsp_certified')::boolean, false);
  IF bnsp AND (coalesce(trim(_d->>'cert_no'), '') = '' OR coalesce(_d->>'expires_at', '') = '') THEN RAISE EXCEPTION 'Add the certificate number and expiry date'; END IF;
  INSERT INTO public.worker_certification(worker_id) VALUES (wid) ON CONFLICT DO NOTHING;
  UPDATE public.worker_certification SET
    occupation = nullif(_d->>'occupation', ''),
    skkni_units = coalesce(ARRAY(SELECT jsonb_array_elements_text(_d->'skkni_units')), '{}'),
    bnsp_certified = bnsp,
    cert_no = CASE WHEN bnsp THEN trim(_d->>'cert_no') END, job_scheme = CASE WHEN bnsp THEN nullif(_d->>'job_scheme', '') END,
    issued_at = CASE WHEN bnsp THEN nullif(_d->>'issued_at', '')::date END, expires_at = CASE WHEN bnsp THEN nullif(_d->>'expires_at', '')::date END,
    upload_name = CASE WHEN bnsp THEN nullif(_d->>'upload_name', '') END,
    verification_status = CASE WHEN bnsp THEN 'pending' ELSE 'not_submitted' END, verified_by = NULL, verified_at = NULL,
    training_status = CASE WHEN bnsp THEN 'cert_pending' WHEN training_status IN ('not_started', 'certified', 'cert_pending', 'expired') THEN 'ready' ELSE training_status END,
    updated_at = now()
   WHERE worker_id = wid;
  RETURN public.naya_cert_view(NULL);
END $$;

-- The P3MI moves training forward and verifies the official BNSP certificate.
CREATE OR REPLACE FUNCTION public.naya_cert_p3mi(_worker uuid, _action text, _d jsonb DEFAULT '{}'::jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE nm text;
BEGIN
  SELECT sp.provider_name INTO nm FROM public.service_providers sp JOIN public.manpower_providers m ON m.service_provider_id = sp.id
   WHERE sp.user_id = auth.uid() AND m.country_role = 'origin' LIMIT 1;
  IF nm IS NULL THEN RAISE EXCEPTION 'Only the Indonesian agency (P3MI) handles training and certification'; END IF;
  IF public.ts_agency_block_reason((SELECT id FROM public.service_providers WHERE user_id = auth.uid() LIMIT 1)) IS NOT NULL THEN RAISE EXCEPTION 'Your agency is blocked: %', public.ts_agency_block_reason((SELECT id FROM public.service_providers WHERE user_id = auth.uid() LIMIT 1)); END IF;
  INSERT INTO public.worker_certification(worker_id) VALUES (_worker) ON CONFLICT DO NOTHING;
  IF _action = 'assign' THEN UPDATE public.worker_certification SET training_status = 'assigned', training_provider = coalesce(_d->>'provider', nm || ' training centre'), updated_at = now() WHERE worker_id = _worker;
  ELSIF _action = 'start' THEN UPDATE public.worker_certification SET training_status = 'in_training', updated_at = now() WHERE worker_id = _worker;
  ELSIF _action = 'complete' THEN UPDATE public.worker_certification SET training_status = 'completed', updated_at = now() WHERE worker_id = _worker;
  ELSIF _action = 'exam' THEN UPDATE public.worker_certification SET training_status = 'cert_pending', updated_at = now() WHERE worker_id = _worker;
  ELSIF _action = 'certify' THEN
    IF coalesce(trim(_d->>'cert_no'), '') = '' THEN RAISE EXCEPTION 'Enter the BNSP certificate number'; END IF;
    UPDATE public.worker_certification SET training_status = 'certified', bnsp_certified = true, cert_no = trim(_d->>'cert_no'), job_scheme = coalesce(_d->>'job_scheme', job_scheme, occupation),
           issued_at = current_date, expires_at = current_date + interval '3 years', verification_status = 'verified', verified_by = nm, verified_at = now(), updated_at = now() WHERE worker_id = _worker;
  ELSIF _action = 'verify' THEN
    UPDATE public.worker_certification SET verification_status = 'verified', training_status = 'certified', verified_by = nm, verified_at = now(), updated_at = now() WHERE worker_id = _worker AND bnsp_certified;
    IF NOT FOUND THEN RAISE EXCEPTION 'No certificate to verify'; END IF;
  ELSIF _action = 'reject' THEN
    UPDATE public.worker_certification SET verification_status = 'rejected', training_status = 'ready', verified_by = nm, verified_at = now(), updated_at = now() WHERE worker_id = _worker;
  ELSE RAISE EXCEPTION 'Unknown action'; END IF;
  PERFORM public.ts_log('certification_' || _action, (SELECT full_name FROM public.workers WHERE id = _worker), nm);
  PERFORM public.ts_notify_user((SELECT user_id FROM public.workers WHERE id = _worker), 'worker', 'Training and certification update', 'Your status changed: ' || _action, '/worker/profile/certification');
  RETURN public.naya_cert_view(_worker);
END $$;

CREATE OR REPLACE FUNCTION public.naya_cert_queue() RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT coalesce(jsonb_agg(to_jsonb(c) || jsonb_build_object('worker_name', w.full_name) ORDER BY c.updated_at DESC), '[]'::jsonb)
    FROM public.worker_certification c JOIN public.workers w ON w.id = c.worker_id
   WHERE c.training_status <> 'not_started' AND NOT (c.training_status = 'certified' AND c.verification_status = 'verified')
$$;

-- Deployment cannot skip certification: the training & competency step needs a verified BNSP certificate.
CREATE OR REPLACE FUNCTION public.ts_tg_cert_guard() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE wid uuid;
BEGIN
  IF auth.uid() IS NULL OR NEW.confirmed_at IS NULL OR NEW.step_index <> 2 THEN RETURN NEW; END IF;
  SELECT a.worker_id INTO wid FROM public.onboarding_cases oc JOIN public.job_offers o ON o.id = oc.job_offer_id JOIN public.applications a ON a.id = o.application_id WHERE oc.id = NEW.onboarding_case_id;
  IF wid IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.worker_certification WHERE worker_id = wid AND training_status = 'certified' AND verification_status = 'verified') THEN
    RAISE EXCEPTION 'Step 3 needs a verified BNSP certificate for this worker. The P3MI records it under Trust & Safety → Certification.';
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS ts_cert_guard ON public.onboarding_step_confirmations;
CREATE TRIGGER ts_cert_guard BEFORE INSERT OR UPDATE ON public.onboarding_step_confirmations FOR EACH ROW EXECUTE FUNCTION public.ts_tg_cert_guard();

-- Demo set-up for K (BNSP training), added alongside naya_ts_demo.
CREATE OR REPLACE FUNCTION public.naya_demo_kl(_s text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE wid uuid;
BEGIN
  IF _s = 'K' THEN
    SELECT id INTO wid FROM public.workers WHERE full_name = 'Siti Nurhaliza';
    DELETE FROM public.worker_certification WHERE worker_id = wid;
    RETURN jsonb_build_object('worker', 'Siti');
  END IF;
  RAISE EXCEPTION 'Unknown scenario';
END $$;
`,journeySql=`-- Presentation journeys (Demo controls → Present NAYA). Demo data only.
-- Each journey starts from a known state of the shared demo data; the presenter bar calls this on Start and Restart.
--   hire     Maya Sari + Goh Household: the offer is waiting for Maya's signature.
--   salary   Melati Sari + Lim Family: last month's salary paid by bank transfer, waiting for Melati to confirm.
--   protect  Melati Sari + Lim Family: payday passed, nothing recorded, Melati has not answered yet.
--   replace  Melati Sari + Lim Family: employed, everything paid, no open cases.
--   refund   Nur Aisyah + Lee Family: employed, everything paid, no open cases.

-- Remove Trust & Safety activity for one placement and put its salary and check-ins back to normal.
CREATE OR REPLACE FUNCTION public.naya_journey_clean(_pid uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE emp uuid;
BEGIN
  SELECT employer_id INTO emp FROM public.placements WHERE id = _pid;
  DELETE FROM public.insurance_claims WHERE policy_id IN (SELECT id FROM public.insurance_policies WHERE placement_id = _pid);
  DELETE FROM public.ts_cases WHERE placement_id = _pid;
  DELETE FROM public.ts_risk_events WHERE subject_id = emp;
  UPDATE public.ts_employer_checks SET status = 'passed' WHERE employer_id = emp;
  UPDATE public.ts_welfare SET status = 'answered', answer = 'well', reminded_at = NULL WHERE placement_id = _pid AND status <> 'due';
  UPDATE public.ts_salary SET paid_amount = contract_amount, paid_at = payday - interval '1 day', worker_answer = 'full', deductions = 0, deduction_note = NULL,
         evidence = coalesce(evidence, 'Bank transfer'), worker_answered_at = payday
   WHERE placement_id = _pid AND payday < now();
END $$;

CREATE OR REPLACE FUNCTION public.naya_journey_setup(_j text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _offer uuid; pid uuid; per text; wid uuid;
BEGIN
  IF _j = 'hire' THEN
    PERFORM public.naya_reset_scenario('Maya Sari');
    SELECT o.id INTO _offer FROM public.job_offers o JOIN public.applications a ON a.id = o.application_id
      JOIN public.workers w ON w.id = a.worker_id WHERE w.full_name = 'Maya Sari' AND o.letter->>'replacementFor' IS NULL ORDER BY o.offered_at LIMIT 1;
    IF _offer IS NULL THEN RAISE EXCEPTION 'Maya''s offer is missing from the demo data'; END IF;
    -- Back to "offer sent, waiting for Maya": no signature yet.
    UPDATE public.job_offers SET status = 'pending', offered_at = now() - interval '1 day', expires_at = now() + interval '6 days', updated_at = now(),
           letter = letter - 'candidateSignature' - 'signedAt' WHERE id = _offer;
    UPDATE public.applications SET status = 'offered', updated_at = now() WHERE id = (SELECT application_id FROM public.job_offers WHERE id = _offer);
    RETURN jsonb_build_object('offer', _offer);
  ELSIF _j IN ('salary', 'protect', 'replace') THEN
    PERFORM public.naya_reset_scenario('Melati Sari');
    SELECT id, worker_id INTO pid, wid FROM public.placements WHERE worker_name = 'Melati Sari' AND type = 'original' ORDER BY created_at LIMIT 1;
    IF pid IS NULL THEN RAISE EXCEPTION 'Melati''s placement is missing from the demo data'; END IF;
    PERFORM public.naya_journey_clean(pid);
    DELETE FROM public.remittance_cases WHERE worker_id = wid AND recipient_name = 'Siti Aminah';
    per := to_char(date_trunc('month', now()) - interval '1 month', 'YYYY-MM');
    IF _j = 'salary' THEN
      -- The employer paid last month's salary to Melati's bank yesterday; she has not confirmed it yet.
      UPDATE public.ts_salary SET payday = now() - interval '1 day', paid_amount = contract_amount, paid_at = now() - interval '1 day',
             evidence = 'Bank transfer DBS FAST · ref FAST-' || to_char(now(), 'MMDD') || '-0820', worker_answer = NULL, worker_answered_at = NULL
       WHERE placement_id = pid AND period = per;
    ELSIF _j = 'protect' THEN
      -- Payday was yesterday; nothing recorded; Melati has not answered.
      UPDATE public.ts_salary SET payday = now() - interval '1 day', paid_amount = NULL, paid_at = NULL, evidence = NULL, worker_answer = NULL, worker_answered_at = NULL
       WHERE placement_id = pid AND period = per;
    END IF;
    RETURN jsonb_build_object('placement', pid);
  ELSIF _j = 'refund' THEN
    PERFORM public.naya_reset_scenario('Nur Aisyah');
    SELECT id INTO pid FROM public.placements WHERE worker_name = 'Nur Aisyah' AND type = 'original' ORDER BY created_at LIMIT 1;
    IF pid IS NULL THEN RAISE EXCEPTION 'Nur''s placement is missing from the demo data'; END IF;
    PERFORM public.naya_journey_clean(pid);
    UPDATE public.ts_workplace_checks SET status = 'matched' WHERE placement_id = pid AND status NOT IN ('matched', 'accepted');
    RETURN jsonb_build_object('placement', pid);
  END IF;
  RAISE EXCEPTION 'Unknown journey %', _j;
END $$;

-- Salary case: the employer answers Naya's request for proof of payment. Shown on the employer's Trust & Safety → Cases.
CREATE OR REPLACE FUNCTION public.naya_ts_employer_respond(_case uuid, _answer text, _note text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.ts_cases%ROWTYPE; emp uuid;
BEGIN
  SELECT * INTO c FROM public.ts_cases WHERE id = _case;
  IF NOT FOUND THEN RAISE EXCEPTION 'Case not found'; END IF;
  emp := coalesce(c.employer_id, (SELECT employer_id FROM public.placements WHERE id = c.placement_id));
  IF NOT EXISTS (SELECT 1 FROM public.employers WHERE id = emp AND owner_user_id = auth.uid()) THEN RAISE EXCEPTION 'Only the employer on this case can reply'; END IF;
  IF c.confidential THEN RAISE EXCEPTION 'Case not found'; END IF;
  IF c.status IN ('closed', 'resolved') THEN RAISE EXCEPTION 'This case is closed'; END IF;
  IF _answer NOT IN ('paid', 'not_paid', 'disputed') THEN RAISE EXCEPTION 'Choose an answer'; END IF;
  IF coalesce(trim(_note), '') = '' THEN RAISE EXCEPTION 'Add a short explanation'; END IF;
  IF c.data ? 'employer_response' THEN RAISE EXCEPTION 'You have already replied on this case'; END IF;
  UPDATE public.ts_cases SET data = data || jsonb_build_object('employer_response', _answer, 'employer_response_at', now()), updated_at = now() WHERE id = _case;
  PERFORM public.ts_event(_case, 'Employer reply: ' || CASE _answer WHEN 'paid' THEN 'says the salary was paid' WHEN 'not_paid' THEN 'confirms the salary was not paid' ELSE 'disputes the claim' END ||
          '. "' || trim(_note) || '"', 'parties', 'evidence');
  PERFORM public.ts_notify(_case, ARRAY['naya'], 'Employer replied', 'Case ' || c.code || ': ' || replace(_answer, '_', ' '));
  PERFORM public.ts_log('employer_reply', c.code, _answer);
  RETURN jsonb_build_object('ok', true);
END $$;
GRANT EXECUTE ON FUNCTION public.naya_ts_employer_respond(uuid, text, text) TO authenticated;
`,patches={"20260727100731":"ALTER TABLE public.employers ADD COLUMN IF NOT EXISTS about text;"};var commonjsGlobal=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function getDefaultExportFromCjs(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var react={exports:{}},react_production={};var hasRequiredReact_production;function requireReact_production(){if(hasRequiredReact_production)return react_production;hasRequiredReact_production=1;var e=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),Hn=Symbol.for("react.strict_mode"),$n=Symbol.for("react.profiler"),qn=Symbol.for("react.consumer"),Xn=Symbol.for("react.context"),Yn=Symbol.for("react.forward_ref"),Kn=Symbol.for("react.suspense"),Jn=Symbol.for("react.memo"),Zn=Symbol.for("react.lazy"),tr=Symbol.for("react.activity"),lr=Symbol.iterator;function dr(mr){return mr===null||typeof mr!="object"?null:(mr=lr&&mr[lr]||mr["@@iterator"],typeof mr=="function"?mr:null)}var _r={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},br=Object.assign,Sr={};function hr(mr,gr,Lr){this.props=mr,this.context=gr,this.refs=Sr,this.updater=Lr||_r}hr.prototype.isReactComponent={},hr.prototype.setState=function(mr,gr){if(typeof mr!="object"&&typeof mr!="function"&&mr!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,mr,gr,"setState")},hr.prototype.forceUpdate=function(mr){this.updater.enqueueForceUpdate(this,mr,"forceUpdate")};function rr(){}rr.prototype=hr.prototype;function ir(mr,gr,Lr){this.props=mr,this.context=gr,this.refs=Sr,this.updater=Lr||_r}var fr=ir.prototype=new rr;fr.constructor=ir,br(fr,hr.prototype),fr.isPureReactComponent=!0;var yr=Array.isArray;function Ar(){}var Or={H:null,A:null,T:null,S:null},Ir=Object.prototype.hasOwnProperty;function Mr(mr,gr,Lr){var wr=Lr.ref;return{$$typeof:e,type:mr,key:gr,ref:wr!==void 0?wr:null,props:Lr}}function kr(mr,gr){return Mr(mr.type,gr,mr.props)}function Pr(mr){return typeof mr=="object"&&mr!==null&&mr.$$typeof===e}function Fr(mr){var gr={"=":"=0",":":"=2"};return"$"+mr.replace(/[=:]/g,function(Lr){return gr[Lr]})}var Ur=/\/+/g;function Dr(mr,gr){return typeof mr=="object"&&mr!==null&&mr.key!=null?Fr(""+mr.key):gr.toString(36)}function $r(mr){switch(mr.status){case"fulfilled":return mr.value;case"rejected":throw mr.reason;default:switch(typeof mr.status=="string"?mr.then(Ar,Ar):(mr.status="pending",mr.then(function(gr){mr.status==="pending"&&(mr.status="fulfilled",mr.value=gr)},function(gr){mr.status==="pending"&&(mr.status="rejected",mr.reason=gr)})),mr.status){case"fulfilled":return mr.value;case"rejected":throw mr.reason}}throw mr}function Gr(mr,gr,Lr,wr,Cr){var vr=typeof mr;(vr==="undefined"||vr==="boolean")&&(mr=null);var xr=!1;if(mr===null)xr=!0;else switch(vr){case"bigint":case"string":case"number":xr=!0;break;case"object":switch(mr.$$typeof){case e:case r:xr=!0;break;case Zn:return xr=mr._init,Gr(xr(mr._payload),gr,Lr,wr,Cr)}}if(xr)return Cr=Cr(mr),xr=wr===""?"."+Dr(mr,0):wr,yr(Cr)?(Lr="",xr!=null&&(Lr=xr.replace(Ur,"$&/")+"/"),Gr(Cr,gr,Lr,"",function(aa){return aa})):Cr!=null&&(Pr(Cr)&&(Cr=kr(Cr,Lr+(Cr.key==null||mr&&mr.key===Cr.key?"":(""+Cr.key).replace(Ur,"$&/")+"/")+xr)),gr.push(Cr)),1;xr=0;var Jr=wr===""?".":wr+":";if(yr(mr))for(var zr=0;zr<mr.length;zr++)wr=mr[zr],vr=Jr+Dr(wr,zr),xr+=Gr(wr,gr,Lr,vr,Cr);else if(zr=dr(mr),typeof zr=="function")for(mr=zr.call(mr),zr=0;!(wr=mr.next()).done;)wr=wr.value,vr=Jr+Dr(wr,zr++),xr+=Gr(wr,gr,Lr,vr,Cr);else if(vr==="object"){if(typeof mr.then=="function")return Gr($r(mr),gr,Lr,wr,Cr);throw gr=String(mr),Error("Objects are not valid as a React child (found: "+(gr==="[object Object]"?"object with keys {"+Object.keys(mr).join(", ")+"}":gr)+"). If you meant to render a collection of children, use an array instead.")}return xr}function Qr(mr,gr,Lr){if(mr==null)return mr;var wr=[],Cr=0;return Gr(mr,wr,"","",function(vr){return gr.call(Lr,vr,Cr++)}),wr}function na(mr){if(mr._status===-1){var gr=mr._result;gr=gr(),gr.then(function(Lr){(mr._status===0||mr._status===-1)&&(mr._status=1,mr._result=Lr)},function(Lr){(mr._status===0||mr._status===-1)&&(mr._status=2,mr._result=Lr)}),mr._status===-1&&(mr._status=0,mr._result=gr)}if(mr._status===1)return mr._result.default;throw mr._result}var ta=typeof reportError=="function"?reportError:function(mr){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var gr=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof mr=="object"&&mr!==null&&typeof mr.message=="string"?String(mr.message):String(mr),error:mr});if(!window.dispatchEvent(gr))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",mr);return}console.error(mr)},ra={map:Qr,forEach:function(mr,gr,Lr){Qr(mr,function(){gr.apply(this,arguments)},Lr)},count:function(mr){var gr=0;return Qr(mr,function(){gr++}),gr},toArray:function(mr){return Qr(mr,function(gr){return gr})||[]},only:function(mr){if(!Pr(mr))throw Error("React.Children.only expected to receive a single React element child.");return mr}};return react_production.Activity=tr,react_production.Children=ra,react_production.Component=hr,react_production.Fragment=M,react_production.Profiler=$n,react_production.PureComponent=ir,react_production.StrictMode=Hn,react_production.Suspense=Kn,react_production.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Or,react_production.__COMPILER_RUNTIME={__proto__:null,c:function(mr){return Or.H.useMemoCache(mr)}},react_production.cache=function(mr){return function(){return mr.apply(null,arguments)}},react_production.cacheSignal=function(){return null},react_production.cloneElement=function(mr,gr,Lr){if(mr==null)throw Error("The argument must be a React element, but you passed "+mr+".");var wr=br({},mr.props),Cr=mr.key;if(gr!=null)for(vr in gr.key!==void 0&&(Cr=""+gr.key),gr)!Ir.call(gr,vr)||vr==="key"||vr==="__self"||vr==="__source"||vr==="ref"&&gr.ref===void 0||(wr[vr]=gr[vr]);var vr=arguments.length-2;if(vr===1)wr.children=Lr;else if(1<vr){for(var xr=Array(vr),Jr=0;Jr<vr;Jr++)xr[Jr]=arguments[Jr+2];wr.children=xr}return Mr(mr.type,Cr,wr)},react_production.createContext=function(mr){return mr={$$typeof:Xn,_currentValue:mr,_currentValue2:mr,_threadCount:0,Provider:null,Consumer:null},mr.Provider=mr,mr.Consumer={$$typeof:qn,_context:mr},mr},react_production.createElement=function(mr,gr,Lr){var wr,Cr={},vr=null;if(gr!=null)for(wr in gr.key!==void 0&&(vr=""+gr.key),gr)Ir.call(gr,wr)&&wr!=="key"&&wr!=="__self"&&wr!=="__source"&&(Cr[wr]=gr[wr]);var xr=arguments.length-2;if(xr===1)Cr.children=Lr;else if(1<xr){for(var Jr=Array(xr),zr=0;zr<xr;zr++)Jr[zr]=arguments[zr+2];Cr.children=Jr}if(mr&&mr.defaultProps)for(wr in xr=mr.defaultProps,xr)Cr[wr]===void 0&&(Cr[wr]=xr[wr]);return Mr(mr,vr,Cr)},react_production.createRef=function(){return{current:null}},react_production.forwardRef=function(mr){return{$$typeof:Yn,render:mr}},react_production.isValidElement=Pr,react_production.lazy=function(mr){return{$$typeof:Zn,_payload:{_status:-1,_result:mr},_init:na}},react_production.memo=function(mr,gr){return{$$typeof:Jn,type:mr,compare:gr===void 0?null:gr}},react_production.startTransition=function(mr){var gr=Or.T,Lr={};Or.T=Lr;try{var wr=mr(),Cr=Or.S;Cr!==null&&Cr(Lr,wr),typeof wr=="object"&&wr!==null&&typeof wr.then=="function"&&wr.then(Ar,ta)}catch(vr){ta(vr)}finally{gr!==null&&Lr.types!==null&&(gr.types=Lr.types),Or.T=gr}},react_production.unstable_useCacheRefresh=function(){return Or.H.useCacheRefresh()},react_production.use=function(mr){return Or.H.use(mr)},react_production.useActionState=function(mr,gr,Lr){return Or.H.useActionState(mr,gr,Lr)},react_production.useCallback=function(mr,gr){return Or.H.useCallback(mr,gr)},react_production.useContext=function(mr){return Or.H.useContext(mr)},react_production.useDebugValue=function(){},react_production.useDeferredValue=function(mr,gr){return Or.H.useDeferredValue(mr,gr)},react_production.useEffect=function(mr,gr){return Or.H.useEffect(mr,gr)},react_production.useEffectEvent=function(mr){return Or.H.useEffectEvent(mr)},react_production.useId=function(){return Or.H.useId()},react_production.useImperativeHandle=function(mr,gr,Lr){return Or.H.useImperativeHandle(mr,gr,Lr)},react_production.useInsertionEffect=function(mr,gr){return Or.H.useInsertionEffect(mr,gr)},react_production.useLayoutEffect=function(mr,gr){return Or.H.useLayoutEffect(mr,gr)},react_production.useMemo=function(mr,gr){return Or.H.useMemo(mr,gr)},react_production.useOptimistic=function(mr,gr){return Or.H.useOptimistic(mr,gr)},react_production.useReducer=function(mr,gr,Lr){return Or.H.useReducer(mr,gr,Lr)},react_production.useRef=function(mr){return Or.H.useRef(mr)},react_production.useState=function(mr){return Or.H.useState(mr)},react_production.useSyncExternalStore=function(mr,gr,Lr){return Or.H.useSyncExternalStore(mr,gr,Lr)},react_production.useTransition=function(){return Or.H.useTransition()},react_production.version="19.2.5",react_production}var hasRequiredReact;function requireReact(){return hasRequiredReact||(hasRequiredReact=1,react.exports=requireReact_production()),react.exports}var reactExports=requireReact();const React=getDefaultExportFromCjs(reactExports),React$1=_mergeNamespaces({__proto__:null,default:React},[reactExports]),KEY="naya:presentation-mode";let mem=null;const listeners=new Set;function read(){if(mem!==null)return mem;try{mem=localStorage.getItem(KEY)==="1"}catch{mem=!1}return mem}function isPresentationMode(){return read()}function setPresentationMode(e){mem=e;try{localStorage.setItem(KEY,e?"1":"0")}catch{}listeners.forEach(r=>r());try{window.parent?.postMessage({type:"naya:presentation",on:e},location.origin);for(let r=0;r<window.frames.length;r++)window.frames[r].postMessage({type:"naya:presentation",on:e},location.origin)}catch{}}typeof window<"u"&&window.addEventListener("message",e=>{if(!(e.origin!==location.origin||e.data?.type!=="naya:presentation")&&read()!==!!e.data.on){mem=!!e.data.on;try{localStorage.setItem(KEY,mem?"1":"0")}catch{}listeners.forEach(r=>r())}});function usePresentationMode(){return reactExports.useSyncExternalStore(e=>(listeners.add(e),()=>listeners.delete(e)),read,()=>!1)}const presentationMode=Object.freeze(Object.defineProperty({__proto__:null,isPresentationMode,setPresentationMode,usePresentationMode},Symbol.toStringTag,{value:"Module"})),STORY_VERSION="story-21",supabaseMigrations=Object.assign({"../../supabase/migrations/20260709033242_32f67b62-31e2-4df5-a6a1-2d003bc1a295.sql":__vite_glob_0_0,"../../supabase/migrations/20260709033336_74ff5cb7-20cf-4a1b-b289-0f3c8e687aa0.sql":__vite_glob_0_1,"../../supabase/migrations/20260709035723_eba3e703-666c-4727-873f-870a88d64d7d.sql":__vite_glob_0_2,"../../supabase/migrations/20260709035748_ba0495ec-d91b-47c0-8e5d-5e5e061e7a34.sql":__vite_glob_0_3,"../../supabase/migrations/20260720082935_314b69d9-3670-4684-945c-704ea6ed9f9d.sql":__vite_glob_0_4,"../../supabase/migrations/20260720084101_6bd85e0f-52e8-4f94-ae62-00441ecc230d.sql":__vite_glob_0_5,"../../supabase/migrations/20260720084433_74f17837-a107-4f79-baef-a5e0847f5865.sql":__vite_glob_0_6,"../../supabase/migrations/20260723092219_a5123d14-abba-4b73-9c1d-d0f49afa2524.sql":__vite_glob_0_7,"../../supabase/migrations/20260723102135_879ad1ec-f9e4-453c-b41f-0f1487305ab2.sql":__vite_glob_0_8,"../../supabase/migrations/20260723131409_50fe0253-ecf9-4f8c-a0ec-b9cd9605570a.sql":__vite_glob_0_9,"../../supabase/migrations/20260723132723_8fcb959f-089e-442e-a4bd-ca5f0918c7d2.sql":__vite_glob_0_10,"../../supabase/migrations/20260724023228_dbc30da3-3905-4ae5-9cab-19ee681bec06.sql":__vite_glob_0_11,"../../supabase/migrations/20260724024148_87b999d4-226f-4d9a-b0f6-14b1fd4b976d.sql":__vite_glob_0_12,"../../supabase/migrations/20260724025154_07223ddb-5f45-4fff-9a45-70acf68d405c.sql":__vite_glob_0_13,"../../supabase/migrations/20260727032430_d6da4fb4-93c5-40d0-b855-3318e0dbe84b.sql":__vite_glob_0_14,"../../supabase/migrations/20260727041005_5eacd46a-756a-414a-96e6-cd3fb83ecac0.sql":__vite_glob_0_15,"../../supabase/migrations/20260727042525_09572889-7248-4fae-aec9-1c9d3ca1bac0.sql":__vite_glob_0_16,"../../supabase/migrations/20260727054246_88b64417-56cb-48fd-8881-b26b9d5c4bf1.sql":__vite_glob_0_17,"../../supabase/migrations/20260727060715_ea31f254-5066-4b30-909e-5fdb8d79e288.sql":__vite_glob_0_18,"../../supabase/migrations/20260727062146_9ec71a5d-83b2-4e12-960e-81bd0a5a4ae7.sql":__vite_glob_0_19,"../../supabase/migrations/20260727065838_b8515136-8889-4d74-be80-852b14571fb6.sql":__vite_glob_0_20,"../../supabase/migrations/20260727071151_27667b16-d667-49ee-8d80-9ad324007edd.sql":__vite_glob_0_21,"../../supabase/migrations/20260727081105_d9beb9dd-1a89-430c-b30a-70de3fa7b97b.sql":__vite_glob_0_22,"../../supabase/migrations/20260727084124_22b51bcf-f359-44e1-8f46-9c4a249937b6.sql":__vite_glob_0_23,"../../supabase/migrations/20260727091938_181df830-8d36-4d20-a56a-190fdf29434f.sql":__vite_glob_0_24,"../../supabase/migrations/20260727100637_c4a5074b-4f0f-4b3a-a562-31dec2803f92.sql":__vite_glob_0_25,"../../supabase/migrations/20260727100731_8ee6d46e-5d2c-42fc-9ca8-dc4ecf1c9c78.sql":__vite_glob_0_26,"../../supabase/migrations/20260727110333_54051076-7e21-4cfb-8325-35c415ba6efd.sql":__vite_glob_0_27,"../../supabase/migrations/20260728024347_c056222c-0428-4a88-a869-1d7259895497.sql":__vite_glob_0_28,"../../supabase/migrations/20260728055226_7d2add68-784b-49e4-83b2-cbabbdec945e.sql":__vite_glob_0_29,"../../supabase/migrations/20260728092654_55c9c860-94a8-412f-a4e5-715b1aacc0d5.sql":__vite_glob_0_30,"../../supabase/migrations/20260729032046_5e514810-71df-472f-8c5a-3340a680fab6.sql":__vite_glob_0_31,"../../supabase/migrations/20260729061231_04a5b553-f0ed-4043-81f0-7a5a2a6b6009.sql":__vite_glob_0_32,"../../supabase/migrations/20260730134111_cb8b8829-789a-47a5-af18-95eab9b11d44.sql":__vite_glob_0_33,"../../supabase/migrations/20260730144948_2075056c-5de1-4d9b-93ce-e28ad5509d4d.sql":__vite_glob_0_34,"../../supabase/migrations/20260730160651_9e13ecc4-498c-4463-8a03-d88191545f5d.sql":__vite_glob_0_35,"../../supabase/migrations/20260731155546_a0dcf8c8-1684-4e19-8782-4be8a781c873.sql":__vite_glob_0_36,"../../supabase/migrations/20260803132857_e86db4fb-1c8d-4561-9511-4737681904eb.sql":__vite_glob_0_37,"../../supabase/migrations/20260804131952_6ce1c0bc-c1b6-4e7a-b7e6-aeb417434638.sql":__vite_glob_0_38,"../../supabase/migrations/20260804180835_988ae3a3-8119-44ec-80cc-f9b407860325.sql":__vite_glob_0_39,"../../supabase/migrations/20260804181832_19152645-505f-46da-a353-7ec29cddf6be.sql":__vite_glob_0_40,"../../supabase/migrations/20260805111502_e505ea11-28ee-4291-8bdd-b3c83571a7c4.sql":__vite_glob_0_41,"../../supabase/migrations/20260805132523_70d294b7-decc-48b6-bc8e-027d644f9488.sql":__vite_glob_0_42,"../../supabase/migrations/20260805155715_925f6790-6199-4911-9092-21deb22cef6c.sql":__vite_glob_0_43,"../../supabase/migrations/20260805161826_1706f20e-9e27-483f-9504-1ea9fc5dba43.sql":__vite_glob_0_44,"../../supabase/migrations/20260805163543_cb2d1d8e-53f6-489f-9135-90327a6d9738.sql":__vite_glob_0_45,"../../supabase/migrations/20260805173117_141183fb-f289-4b38-b695-f269c784beac.sql":__vite_glob_0_46,"../../supabase/migrations/20260805185303_0a5a7c16-07db-4129-8cf2-d48d1db98dff.sql":__vite_glob_0_47,"../../supabase/migrations/20260806135251_b5bc326f-662d-45c1-84a3-416821bab8a6.sql":__vite_glob_0_48,"../../supabase/migrations/20260806143933_d07d93a0-b66e-4ac6-92a1-bdad98392537.sql":__vite_glob_0_49,"../../supabase/migrations/20260807141509_c1f8bdf1-6e89-4a80-891d-c78a7f852a46.sql":__vite_glob_0_50,"../../supabase/migrations/20260807165857_70b8d280-bb52-40bd-baa5-6246534d8814.sql":__vite_glob_0_51,"../../supabase/migrations/20260807172031_ea45de7a-bef1-4759-aedb-94fa0abd569b.sql":__vite_glob_0_52,"../../supabase/migrations/20260810151110_f81f56b4-f93d-4823-89a6-19500a663e6b.sql":__vite_glob_0_53,"../../supabase/migrations/20260810175537_e6d57d98-7241-48bd-93cf-1981073aa3d7.sql":__vite_glob_0_54,"../../supabase/migrations/20260810175616_374781ce-add8-4f16-8064-692b347d4ce5.sql":__vite_glob_0_55,"../../supabase/migrations/20260812102210_436a70c3-4d8f-480b-b548-0646c46f0f27.sql":__vite_glob_0_56,"../../supabase/migrations/20260812182006_a2fe34d0-94f5-4b43-90b9-71a3cf9dd898.sql":__vite_glob_0_57,"../../supabase/migrations/20260813171015_ec77793c-a01a-4d90-b849-d29bd0f3b28f.sql":__vite_glob_0_58,"../../supabase/migrations/20260814140417_933fff48-4364-4481-8c55-48b8853c9302.sql":__vite_glob_0_59,"../../supabase/migrations/20260814150149_64dec186-bbdb-41b3-aaf5-366050bf878e.sql":__vite_glob_0_60,"../../supabase/migrations/20260814162410_5d8a44e7-6354-4565-801e-f6f1e97388d2.sql":__vite_glob_0_61,"../../supabase/migrations/20260821200257_3bf59e45-a3f2-4fe1-9d87-aa2ee61d4211.sql":__vite_glob_0_62,"../../supabase/migrations/20260821202505_17557b3c-1fb0-45d5-aab7-93ed4686a56c.sql":__vite_glob_0_63,"../../supabase/migrations/20260903134558_8a868ae4-600c-4499-b9cc-b0e65efcd45a.sql":__vite_glob_0_64,"../../supabase/migrations/20260903134704_9e350bcd-287b-4712-874b-47d3728f5412.sql":__vite_glob_0_65,"../../supabase/migrations/20260925123024_26526d68-e295-42c3-8431-ad58d28aa507.sql":__vite_glob_0_66}),drizzleMigrations=Object.assign({"../../drizzle/migrations/0000_lender_product_terms.sql":__vite_glob_1_0,"../../drizzle/migrations/0001_remittance_rates_fees_sync.sql":__vite_glob_1_1,"../../drizzle/migrations/0002_loan_application_lifecycle.sql":__vite_glob_1_2,"../../drizzle/migrations/0003_lender_catalogue_identity.sql":__vite_glob_1_3,"../../drizzle/migrations/0004_one_ongoing_worker_loan.sql":__vite_glob_1_4,"../../drizzle/migrations/0005_loan_arranging_disbursement.sql":__vite_glob_1_5,"../../drizzle/migrations/0006_automatic_loan_repayment_dates.sql":__vite_glob_1_6,"../../drizzle/migrations/0007_record_loan_repayments.sql":__vite_glob_1_7,"../../drizzle/migrations/0008_repayment_completion_guard.sql":__vite_glob_1_8,"../../drizzle/migrations/0009_employer_scores_rpc.sql":__vite_glob_1_9,"../../drizzle/migrations/0010_partner_statements.sql":__vite_glob_1_10,"../../drizzle/migrations/0011_admin_identity_verification.sql":__vite_glob_1_11,"../../drizzle/migrations/0012_identity_requests_rpc_writes_only.sql":__vite_glob_1_12}),ordered=e=>Object.keys(e).sort().map(r=>({name:r.split("/").pop(),sql:e[r].replace(/-->\s*statement-breakpoint/g,"")})),MIGRATIONS=[...ordered(supabaseMigrations),...ordered(drizzleMigrations)];function fingerprint(){let e=2166136261;const r=MIGRATIONS.map(M=>M.name+M.sql.length).join("|")+bootstrapSql.length+postpatchSql.length+financeSql.length+trustSql.length+amendSql.length+journeySql.length+STORY_VERSION;for(let M=0;M<r.length;M++)e=Math.imul(e^r.charCodeAt(M),16777619);return(e>>>0).toString(36)}let dbPromise=null,fsBundle=null;function loadFsBundle(){return fsBundle??=(async()=>{const{default:e}=await __vitePreload(async()=>{const{default:Hn}=await import("./_virtual_pglite-fs-Cp1pe6wL.r28.js");return{default:Hn}},[],import.meta.url),r=Uint8Array.from(atob(e),Hn=>Hn.charCodeAt(0)),M=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(M).blob()})(),fsBundle}const MARK="naya:db-ready";function readMark(){try{return localStorage.getItem(MARK)}catch{return null}}function writeMark(e){try{e?localStorage.setItem(MARK,e):localStorage.removeItem(MARK)}catch{}}function deleteIdb(e){return new Promise(r=>{try{const M=indexedDB.deleteDatabase(`/pglite/${e}`);M.onsuccess=M.onerror=M.onblocked=()=>r()}catch{r()}})}const idbAvailable=()=>{try{return typeof indexedDB<"u"}catch{return!1}};async function migrate(e,r,M){const Hn=MIGRATIONS.length+3;M?.("Creating database",0,Hn),await e.exec(bootstrapSql);let $n=1;for(const Xn of MIGRATIONS){const Yn=patches[Xn.name.slice(0,14)];Yn&&await e.exec(Yn);try{await e.exec(Xn.sql)}catch(Kn){console.warn("[naya-local] migration failed",Xn.name,Kn)}M?.("Applying migrations",$n++,Hn)}await e.exec(postpatchSql),await e.exec(financeSql),await e.exec(trustSql),await e.exec(amendSql),await e.exec(journeySql),await e.exec(`
    CREATE SCHEMA IF NOT EXISTS _local;
    CREATE TABLE IF NOT EXISTS _local.meta (k text primary key, v text);
    CREATE TABLE IF NOT EXISTS auth.refresh_tokens (token text primary key, user_id uuid not null, created_at timestamptz default now());
    INSERT INTO _local.meta VALUES ('fingerprint', '${r}') ON CONFLICT (k) DO UPDATE SET v = excluded.v;
  `),M?.("Seeding demo data",$n++,Hn);const{seed:qn}=await __vitePreload(async()=>{const{seed:Xn}=await import("./seed-70QlMN6n.r28.js");return{seed:Xn}},__vite__mapDeps([0,1,2]),import.meta.url);await qn(e),await e.query("INSERT INTO _local.meta VALUES ('anchor', $1) ON CONFLICT (k) DO UPDATE SET v = excluded.v",[new Date().toISOString()]),M?.("Ready",Hn,Hn)}let isPersistent=!1;function getDb(e){return dbPromise||(dbPromise=(async()=>{const r=fingerprint(),M=`naya-${r}`,Hn=await loadFsBundle();let $n=null;if(idbAvailable()&&readMark()===r)try{if($n=new We(`idb://${M}`,{fsBundle:Hn}),await $n.waitReady,!((await $n.query("SELECT v FROM _local.meta WHERE k='fingerprint'")).rows[0]?.v===r))throw new Error("incomplete copy");isPersistent=!0}catch{try{await $n?.close()}catch{}$n=null,writeMark(null)}if(!$n){const qn=new We({fsBundle:Hn});if(await qn.waitReady,await migrate(qn,r,e),idbAvailable())try{const Xn=await qn.dumpDataDir("none");await qn.close(),await deleteIdb(M),$n=new We(`idb://${M}`,{fsBundle:Hn,loadDataDir:Xn}),await $n.waitReady,await $n.query("SELECT 1"),isPersistent=!0,writeMark(r)}catch(Xn){console.warn("[naya-local] browser storage unavailable, using memory",Xn),$n=null}$n||($n=qn.closed?new We({fsBundle:Hn}):qn,$n!==qn&&(await $n.waitReady,await migrate($n,r,e)),isPersistent=!1)}if(await $n.exec("SET TimeZone TO 'Asia/Jakarta'"),isPresentationMode())try{await retimeDemo($n)}catch(qn){console.warn("[naya-local] retime failed",qn)}return $n})(),dbPromise)}async function resetDatabase(){const e=fingerprint();writeMark(null);try{await(await getDb()).close()}catch{}await deleteIdb(`naya-${e}`)}async function retimeDemo(e){const r=await e.query("SELECT v FROM _local.meta WHERE k='anchor'"),M=new Date().toISOString(),Hn=r.rows[0]?.v;if(!Hn){await e.query("INSERT INTO _local.meta VALUES ('anchor', $1) ON CONFLICT (k) DO UPDATE SET v = excluded.v",[M]);return}const $n=Math.floor((Date.now()-Date.parse(Hn))/1e3);if(!Number.isFinite($n)||$n<120)return;const qn=await e.query(`
    SELECT c.table_name t, c.column_name c, c.data_type ty
    FROM information_schema.columns c JOIN pg_tables p ON p.schemaname = c.table_schema AND p.tablename = c.table_name
    WHERE c.table_schema = 'public' AND c.data_type IN ('timestamp with time zone', 'timestamp without time zone')`),Xn=Yn=>`"${Yn.replace(/"/g,'""')}"`;await e.transaction(async Yn=>{await Yn.exec("SET LOCAL session_replication_role = replica");for(const{t:Kn,c:Jn}of qn.rows)await Yn.exec(`UPDATE public.${Xn(Kn)} SET ${Xn(Jn)} = ${Xn(Jn)} + interval '${$n} seconds' WHERE ${Xn(Jn)} IS NOT NULL`);await Yn.exec(`UPDATE public.workers SET hired_at = hired_at + (${$n} / 86400) WHERE hired_at IS NOT NULL`),await Yn.query("UPDATE _local.meta SET v = $1 WHERE k = 'anchor'",[M])})}const pg=Object.freeze(Object.defineProperty({__proto__:null,getDb,get isPersistent(){return isPersistent},resetDatabase,retimeDemo},Symbol.toStringTag,{value:"Module"}));let catalog=null;async function loadCatalog(e){if(catalog)return catalog;const r=new Map,M=await e.query(`
    SELECT c.relname t, a.attname c, format_type(a.atttypid, a.atttypmod) ty, a.attndims nd
    FROM pg_attribute a JOIN pg_class c ON c.oid=a.attrelid JOIN pg_namespace n ON n.oid=c.relnamespace
    WHERE n.nspname='public' AND c.relkind IN ('r','v','m','p') AND a.attnum>0 AND NOT a.attisdropped`);for(const Kn of M.rows)r.has(Kn.t)||r.set(Kn.t,{cols:new Map,pk:[]}),r.get(Kn.t).cols.set(Kn.c,{type:Kn.ty,isArray:Kn.ty.endsWith("[]")});const Hn=await e.query(`
    SELECT c.relname t, a.attname c FROM pg_index i
    JOIN pg_class c ON c.oid=i.indrelid JOIN pg_namespace n ON n.oid=c.relnamespace
    JOIN pg_attribute a ON a.attrelid=c.oid AND a.attnum = ANY(i.indkey)
    WHERE n.nspname='public' AND i.indisprimary ORDER BY array_position(i.indkey, a.attnum)`);for(const Kn of Hn.rows)r.get(Kn.t)?.pk.push(Kn.c);const qn=(await e.query(`
    SELECT con.conname name, fc.relname f, tc.relname t,
      ARRAY(SELECT a.attname FROM unnest(con.conkey) WITH ORDINALITY k(n,o) JOIN pg_attribute a ON a.attrelid=con.conrelid AND a.attnum=k.n ORDER BY k.o) fc,
      ARRAY(SELECT a.attname FROM unnest(con.confkey) WITH ORDINALITY k(n,o) JOIN pg_attribute a ON a.attrelid=con.confrelid AND a.attnum=k.n ORDER BY k.o) tc
    FROM pg_constraint con
    JOIN pg_class fc ON fc.oid=con.conrelid JOIN pg_namespace fn ON fn.oid=fc.relnamespace
    JOIN pg_class tc ON tc.oid=con.confrelid JOIN pg_namespace tn ON tn.oid=tc.relnamespace
    WHERE con.contype='f' AND fn.nspname='public' AND tn.nspname='public'`)).rows.map(Kn=>({name:Kn.name,from:Kn.f,fromCols:Kn.fc,to:Kn.t,toCols:Kn.tc})),Xn=new Map,Yn=await e.query(`
    SELECT p.proname name, p.proargnames argnames,
      ARRAY(SELECT format_type(t, NULL) FROM unnest(coalesce(p.proallargtypes, p.proargtypes::oid[])) t) argtypes,
      p.proargmodes::text[] modes, p.pronargdefaults nargdef, p.proretset retset,
      format_type(p.prorettype, NULL) rettype, t.typtype
    FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace JOIN pg_type t ON t.oid=p.prorettype
    WHERE n.nspname='public' AND p.prokind='f'`);for(const Kn of Yn.rows){const Jn=Kn.argnames??[],Zn=Kn.modes??Kn.argtypes.map(()=>"i"),tr=[];let lr=!1;Kn.argtypes.forEach((_r,br)=>{const Sr=Zn[br];(Sr==="i"||Sr==="b"||Sr==="v")&&tr.push({name:Jn[br]??`$${br+1}`,type:_r,hasDefault:!1}),(Sr==="o"||Sr==="t"||Sr==="b")&&(lr=!0)});for(let _r=tr.length-Kn.nargdef;_r<tr.length;_r++)_r>=0&&(tr[_r].hasDefault=!0);const dr=Kn.typtype==="c"||Kn.rettype==="record"||lr;Xn.has(Kn.name)||Xn.set(Kn.name,[]),Xn.get(Kn.name).push({args:tr,retset:Kn.retset,composite:dr,retType:Kn.rettype})}return catalog={tables:r,fks:qn,fns:Xn},catalog}class ApiError extends Error{constructor(r,M){super(String(M.message??"error")),this.status=r,this.body=M}status;body}function pgErrorStatus(e,r){return e?e==="42501"?r==="anon"?401:403:e==="23505"||e==="23503"?409:e==="42P01"||e==="42883"?404:(e.startsWith("23")||e.startsWith("22")||e==="P0001",400):400}function fromPgError(e,r){if(e instanceof ApiError)return e;const M=e;return new ApiError(pgErrorStatus(M.code,r),{code:M.code??"",message:M.message??String(e),details:M.detail??null,hint:M.hint??null})}const qi=e=>`"${e.replace(/"/g,'""')}"`;class Params{list=[];add(r){return this.list.push(r==null?null:typeof r=="string"?r:String(r)),`($${this.list.length}::text)`}}function pgArrayLiteral(e){return`{${e.map(r=>r==="null"?"NULL":`"${r.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`).join(",")}}`}function splitTop(e,r=","){const M=[];let Hn=0,$n="",qn=!1;for(let Xn=0;Xn<e.length;Xn++){const Yn=e[Xn];Yn==='"'&&e[Xn-1]!=="\\"&&(qn=!qn),!qn&&(Yn==="("||Yn==="{"||Yn==="[")&&Hn++,!qn&&(Yn===")"||Yn==="}"||Yn==="]")&&Hn--,!qn&&Hn===0&&Yn===r?(M.push($n),$n=""):$n+=Yn}return($n!==""||M.length)&&M.push($n),M.map(Xn=>Xn.trim()).filter(Xn=>Xn!=="")}function parseColRef(e){const r=e.split(/(->>|->)/),M=r[0],Hn=[];for(let $n=1;$n<r.length;$n+=2)Hn.push({op:r[$n],key:r[$n+1]});return{name:M,json:Hn}}function parseSelect(e){return splitTop(e).map(r=>{if(r==="*")return{kind:"star"};const M=r.indexOf("(");if(M>0&&r.endsWith(")")){let Zn=r.slice(0,M);const tr=r.slice(M+1,-1);let lr=!1;Zn.startsWith("...")&&(lr=!0,Zn=Zn.slice(3));let dr;const _r=Zn.indexOf(":");_r>0&&(dr=Zn.slice(0,_r),Zn=Zn.slice(_r+1));const[br,...Sr]=Zn.split("!");let hr=!1,rr;for(const ir of Sr)ir==="inner"?hr=!0:ir==="left"?hr=!1:rr=ir;return{kind:"embed",name:br,alias:dr,hint:rr,inner:hr,spread:lr,children:tr.trim()?parseSelect(tr):[{kind:"star"}]}}let Hn,$n=r;const qn=$n.indexOf(":");qn>0&&$n[qn+1]!==":"&&(Hn=$n.slice(0,qn),$n=$n.slice(qn+1));let Xn;const Yn=$n.indexOf("::");Yn>0&&(Xn=$n.slice(Yn+2),$n=$n.slice(0,Yn));const{name:Kn,json:Jn}=parseColRef($n);return{kind:"col",name:Kn,alias:Hn,cast:Xn,json:Jn}})}function parseOpVal(e){let r=!1;e.startsWith("not.")&&(r=!0,e=e.slice(4));const M=e.indexOf(".");return{not:r,op:M<0?e:e.slice(0,M),val:M<0?"":e.slice(M+1)}}function parseLogic(e,r,M){const Hn=M.startsWith("(")&&M.endsWith(")")?M.slice(1,-1):M,$n=splitTop(Hn).map(qn=>{const Xn=qn.match(/^(not\.)?(and|or)\((.*)\)$/s);if(Xn)return parseLogic(Xn[2],!!Xn[1],`(${Xn[3]})`);const Yn=qn.indexOf("."),Kn=qn.slice(0,Yn),Jn=parseOpVal(qn.slice(Yn+1));return{kind:"cond",col:Kn,...Jn}});return{kind:"logic",op:e,not:r,items:$n}}function unquote(e){return e.length>=2&&e.startsWith('"')&&e.endsWith('"')?e.slice(1,-1).replace(/\\"/g,'"'):e}function condSql(e,r,M,Hn){if(e.kind==="logic"){const dr=`(${e.items.map(_r=>condSql(_r,r,M,Hn)).join(e.op==="and"?" AND ":" OR ")||"TRUE"})`;return e.not?`NOT ${dr}`:dr}const{name:$n,json:qn}=parseColRef(e.col);let Xn=`${r}.${qi($n)}`,Yn=M?.cols.get($n)?.type??"text";qn.length&&(Xn+=qn.map(lr=>`${lr.op}${/^\d+$/.test(lr.key)?lr.key:`'${lr.key.replace(/'/g,"''")}'`}`).join(""),Yn=qn[qn.length-1].op==="->>"?"text":"jsonb");const Kn=Yn.replace(/\[\]$/,"");Yn.endsWith("[]");const Jn=e.val;let Zn;const tr=lr=>`${Xn} ${lr} ${Hn.add(unquote(Jn))}::${Yn}`;switch(e.op){case"eq":Zn=tr("=");break;case"neq":Zn=tr("<>");break;case"gt":Zn=tr(">");break;case"gte":Zn=tr(">=");break;case"lt":Zn=tr("<");break;case"lte":Zn=tr("<=");break;case"like":Zn=`${Xn}::text LIKE ${Hn.add(Jn.replace(/\*/g,"%"))}`;break;case"ilike":Zn=`${Xn}::text ILIKE ${Hn.add(Jn.replace(/\*/g,"%"))}`;break;case"match":Zn=`${Xn}::text ~ ${Hn.add(Jn)}`;break;case"imatch":Zn=`${Xn}::text ~* ${Hn.add(Jn)}`;break;case"is":{const lr=Jn.toLowerCase();Zn=`${Xn} IS ${lr==="null"?"NULL":lr==="true"?"TRUE":lr==="false"?"FALSE":"UNKNOWN"}`;break}case"isdistinct":Zn=`${Xn} IS DISTINCT FROM ${Hn.add(unquote(Jn))}::${Yn}`;break;case"in":{const lr=Jn.startsWith("(")?Jn.slice(1,-1):Jn,dr=splitTop(lr).map(unquote);Zn=dr.length?`${Xn} = ANY(${Hn.add(pgArrayLiteral(dr))}::${Kn}[])`:"FALSE";break}case"cs":case"cd":{const lr=Yn==="json"?"jsonb":Yn;Zn=`${Yn==="json"?`${Xn}::jsonb`:Xn} ${e.op==="cs"?"@>":"<@"} ${Hn.add(Jn)}::${lr}`;break}case"ov":{const lr=Jn.startsWith("(")?`{${Jn.slice(1,-1)}}`:Jn;Zn=`${Xn} && ${Hn.add(lr)}::${Yn}`;break}case"fts":case"plfts":case"phfts":case"wfts":{Zn=`to_tsvector(${Xn}::text) @@ ${e.op==="fts"?"to_tsquery":e.op==="plfts"?"plainto_tsquery":e.op==="phfts"?"phraseto_tsquery":"websearch_to_tsquery"}(${Hn.add(Jn)})`;break}default:{const lr=e.op.match(/^(fts|plfts|phfts|wfts)\((\w+)\)$/);if(lr){const dr=lr[1]==="fts"?"to_tsquery":lr[1]==="plfts"?"plainto_tsquery":lr[1]==="phfts"?"phraseto_tsquery":"websearch_to_tsquery";Zn=`to_tsvector('${lr[2]}', ${Xn}::text) @@ ${dr}('${lr[2]}', ${Hn.add(Jn)})`}else throw new ApiError(400,{code:"PGRST100",message:`unknown operator ${e.op}`,details:null,hint:null})}}return e.not?`NOT (${Zn})`:Zn}const RESERVED=new Set(["select","order","limit","offset","on_conflict","columns"]);function collectOpts(e){const r=new Map,M=Hn=>(r.has(Hn)||r.set(Hn,{conds:[]}),r.get(Hn));for(const[Hn,$n]of e.entries()){if(Hn==="select"||Hn==="on_conflict"||Hn==="columns")continue;const qn=Hn.split("."),Xn=qn.pop(),Yn=qn.join("."),Kn=M(Yn);if(Xn==="order")Kn.order=$n;else if(Xn==="limit")Kn.limit=Number($n);else if(Xn==="offset")Kn.offset=Number($n);else if(Xn==="or"||Xn==="and")Kn.conds.push(parseLogic(Xn,!1,$n));else if(Xn==="not"&&/^(and|or)\(/.test($n)){const Jn=$n.match(/^(and|or)(\(.*\))$/s);Kn.conds.push(parseLogic(Jn[1],!0,Jn[2]))}else(!RESERVED.has(Xn)||qn.length)&&Kn.conds.push({kind:"cond",col:Xn,...parseOpVal($n)})}return r}function orderSql(e,r){if(!e)return"";const M=splitTop(e).map(Hn=>{const $n=Hn.split(".");let qn=$n[0],Xn="",Yn="";for(const Zn of $n.slice(1))Zn==="asc"||Zn==="desc"?Xn=Zn.toUpperCase():Zn==="nullsfirst"?Yn="NULLS FIRST":Zn==="nullslast"&&(Yn="NULLS LAST");const{name:Kn,json:Jn}=parseColRef(qn);return qn=`${r}.${qi(Kn)}`+Jn.map(Zn=>`${Zn.op}'${Zn.key}'`).join(""),`${qn} ${Xn} ${Yn}`.trim()});return M.length?` ORDER BY ${M.join(", ")}`:""}function resolveRel(e,r,M){const{name:Hn,hint:$n}=M,qn=e.tables.has(Hn),Xn=[];if(qn)for(const Yn of e.fks)Yn.from===r&&Yn.to===Hn&&(!$n||Yn.name===$n||Yn.fromCols.includes($n))&&Xn.push({target:Hn,kind:"m2o",pairs:Yn.fromCols.map((Kn,Jn)=>[Kn,Yn.toCols[Jn]])}),Yn.from===Hn&&Yn.to===r&&(!$n||Yn.name===$n||Yn.fromCols.includes($n))&&Xn.push({target:Hn,kind:"o2m",pairs:Yn.toCols.map((Kn,Jn)=>[Kn,Yn.fromCols[Jn]])});else for(const Yn of e.fks)Yn.from===r&&(Yn.fromCols.length===1&&Yn.fromCols[0]===Hn||Yn.name===Hn)&&Xn.push({target:Yn.to,kind:"m2o",pairs:Yn.fromCols.map((Kn,Jn)=>[Kn,Yn.toCols[Jn]])});if(!Xn.length)throw new ApiError(400,{code:"PGRST200",message:`Could not find a relationship between '${r}' and '${Hn}' in the schema cache`,details:null,hint:null});return Xn.sort((Yn,Kn)=>Yn.kind===Kn.kind?0:Yn.kind==="m2o"?-1:1)[0]}class Builder{constructor(r,M,Hn){this.cat=r,this.P=M,this.opts=Hn}cat;P;opts;n=0;alias(){return`t${++this.n}`}table(r){return this.cat.tables.get(r)}where(r,M,Hn){const $n=this.opts.get(r),qn=this.table(Hn);return($n?.conds??[]).map(Xn=>condSql(Xn,M,qn,this.P))}projection(r,M,Hn,$n){const qn=[],Xn=[];for(const Yn of r)if(Yn.kind==="star")qn.push(`${Hn}.*`);else if(Yn.kind==="col"){let Kn=`${Hn}.${qi(Yn.name)}`;Yn.json.length&&(Kn+=Yn.json.map(Zn=>`${Zn.op}${/^\d+$/.test(Zn.key)?Zn.key:`'${Zn.key.replace(/'/g,"''")}'`}`).join("")),Yn.cast&&(Kn=`(${Kn})::${Yn.cast}`);const Jn=Yn.alias??(Yn.json.length?Yn.json[Yn.json.length-1].key:Yn.name);qn.push(`${Kn} AS ${qi(Jn)}`)}else{const Kn=resolveRel(this.cat,M,Yn),Jn=Yn.alias??Yn.name,Zn=$n?`${$n}.${Jn}`:Jn,tr=this.alias(),lr=Kn.pairs.map(([rr,ir])=>`${tr}.${qi(ir)} = ${Hn}.${qi(rr)}`),dr=this.projection(Yn.children,Kn.target,tr,Zn),_r=[...lr,...this.where(Zn,tr,Kn.target),...dr.innerConds],br=this.opts.get(Zn),Sr=`public.${qi(Kn.target)} ${tr}`,hr=_r.length?` WHERE ${_r.join(" AND ")}`:"";if(Kn.kind==="m2o")qn.push(`(SELECT row_to_json(_e) FROM (SELECT ${dr.cols.join(", ")} FROM ${Sr}${hr} LIMIT 1) _e) AS ${qi(Jn)}`);else{const rr=orderSql(br?.order,tr),ir=br?.limit!=null?` LIMIT ${Number(br.limit)}`:"",fr=br?.offset!=null?` OFFSET ${Number(br.offset)}`:"";qn.push(`coalesce((SELECT json_agg(_e) FROM (SELECT ${dr.cols.join(", ")} FROM ${Sr}${hr}${rr}${ir}${fr}) _e), '[]'::json) AS ${qi(Jn)}`)}Yn.inner&&Xn.push(`EXISTS (SELECT 1 FROM ${Sr}${hr})`)}return{cols:qn,innerConds:Xn}}}function rowsOf(e){return Array.isArray(e)?e:e&&typeof e=="object"?[e]:[]}async function asCaller(e,r,M){return e.transaction(async Hn=>(await Hn.exec(`SET LOCAL ROLE ${r.role}`),await Hn.query("SELECT set_config('request.jwt.claims', $1, true), set_config('request.jwt.claim.sub', $2, true), set_config('request.method', $3, true)",[JSON.stringify(r.claims),String(r.claims.sub??""),"POST"]),M(Hn)))}function prefer(e){const r=(e.get("Prefer")??"").split(",").map(Hn=>Hn.trim()),M=Hn=>r.find($n=>$n.startsWith(Hn+"="))?.split("=")[1];return{ret:M("return")??"minimal",count:M("count"),resolution:M("resolution"),missing:M("missing")}}function wantsObject(e){return(e.get("Accept")??"").includes("vnd.pgrst.object")}function finish(e,r,M,Hn={}){const $n=JSON.parse(e);if(wantsObject(r)){if($n.length!==1)throw new ApiError(406,{code:"PGRST116",message:"JSON object requested, multiple (or no) rows returned",details:`The result contains ${$n.length} rows`,hint:null});return{status:M,body:JSON.stringify($n[0]),headers:{"Content-Type":"application/json",...Hn}}}return{status:M,body:e,headers:{"Content-Type":"application/json",...Hn}}}async function handleRest(e,r){const M=await loadCatalog(e),{method:Hn,table:$n,q:qn,headers:Xn,caller:Yn}=r;try{if($n.startsWith("rpc/"))return await handleRpc(e,M,r,$n.slice(4));const Kn=M.tables.get($n);if(!Kn)throw new ApiError(404,{code:"42P01",message:`relation "public.${$n}" does not exist`,details:null,hint:null});const Jn=new Params,Zn=collectOpts(qn),tr=new Builder(M,Jn,Zn),lr=parseSelect(qn.get("select")??"*"),dr=prefer(Xn),_r=Zn.get("")??{conds:[]};if(Hn==="GET"||Hn==="HEAD"){const hr=tr.projection(lr,$n,"t0",""),rr=[..._r.conds.map(Ir=>condSql(Ir,"t0",Kn,Jn)),...hr.innerConds],ir=rr.length?` WHERE ${rr.join(" AND ")}`:"";let fr=_r.limit,yr=_r.offset;const Ar=Xn.get("Range");if(Ar&&fr==null){const Ir=Ar.match(/(\d+)-(\d*)/);Ir&&(yr=Number(Ir[1]),Ir[2]&&(fr=Number(Ir[2])-yr+1))}const Or=`SELECT coalesce(json_agg(_r), '[]'::json)::text AS body FROM (SELECT ${hr.cols.join(", ")} FROM public.${qi($n)} t0${ir}${orderSql(_r.order,"t0")}${fr!=null?` LIMIT ${Number(fr)}`:""}${yr!=null?` OFFSET ${Number(yr)}`:""}) _r`;return await asCaller(e,Yn,async Ir=>{const Mr=await Ir.query(Or,Jn.list),kr={},Pr=JSON.parse(Mr.rows[0].body),Fr=yr??0;let Ur="*";if(dr.count){const Dr=new Params,Gr=new Builder(M,Dr,Zn).projection(lr,$n,"t0",""),Qr=[..._r.conds.map(ta=>condSql(ta,"t0",Kn,Dr)),...Gr.innerConds],na=await Ir.query(`SELECT count(*)::int n FROM public.${qi($n)} t0${Qr.length?` WHERE ${Qr.join(" AND ")}`:""}`,Dr.list);Ur=String(na.rows[0].n)}return kr["Content-Range"]=Pr.length?`${Fr}-${Fr+Pr.length-1}/${Ur}`:`*/${Ur}`,Hn==="HEAD"?{status:200,body:null,headers:kr}:finish(Mr.rows[0].body,Xn,200,kr)})}const br=dr.ret==="representation",Sr=()=>tr.projection(lr,$n,"t0","");if(Hn==="POST"){const hr=rowsOf(r.body);if(!hr.length)return{status:201,body:br?"[]":null,headers:{}};const rr=qn.get("on_conflict")?.split(",").map(yr=>yr.trim())??Kn.pk,ir=!!dr.resolution,fr=new Map;for(const yr of hr){const Or=Object.keys(yr).filter(Ir=>Kn.cols.has(Ir)).sort().join(",");fr.has(Or)||fr.set(Or,[]),fr.get(Or).push(yr)}return await asCaller(e,Yn,async yr=>{const Ar=[];for(const[Or,Ir]of fr){const Mr=Or?Or.split(","):[],kr=new Params,Pr=new Builder(M,kr,Zn),Fr=kr.add(JSON.stringify(Ir)),Ur=Mr.map(qi).join(", ");let Dr=Mr.length?`INSERT INTO public.${qi($n)} AS t0 (${Ur}) SELECT ${Ur} FROM json_populate_recordset(null::public.${qi($n)}, ${Fr}::json)`:`INSERT INTO public.${qi($n)} AS t0 DEFAULT VALUES`;if(ir){const $r=Mr.filter(Gr=>!rr.includes(Gr));Dr+=` ON CONFLICT (${rr.map(qi).join(", ")}) `+(dr.resolution==="ignore-duplicates"||!$r.length?"DO NOTHING":`DO UPDATE SET ${$r.map(Gr=>`${qi(Gr)} = EXCLUDED.${qi(Gr)}`).join(", ")}`)}if(!Mr.length&&Ir.length>1)for(let $r=1;$r<Ir.length;$r++)await yr.query(Dr);if(br){const $r=Pr.projection(lr,$n,"t0",""),Gr=await yr.query(`WITH _m AS (${Dr} RETURNING t0.*) SELECT coalesce(json_agg(_r), '[]'::json)::text body FROM (SELECT ${$r.cols.join(", ")} FROM _m t0) _r`,kr.list);Ar.push(...JSON.parse(Gr.rows[0].body))}else await yr.query(Dr,kr.list)}return br?finish(JSON.stringify(Ar),Xn,201):{status:201,body:null,headers:{}}})}if(Hn==="PATCH"){const hr=r.body??{},rr=Object.keys(hr).filter(ir=>Kn.cols.has(ir));return await asCaller(e,Yn,async ir=>{const fr=Jn.add(JSON.stringify(hr)),yr=_r.conds.map(Mr=>condSql(Mr,"t0",Kn,Jn)),Ar=yr.length?` WHERE ${yr.join(" AND ")}`:"";if(!rr.length)return{status:204,body:null,headers:{}};const Or=rr.length===1?`${qi(rr[0])} = (SELECT ${qi(rr[0])} FROM json_populate_record(null::public.${qi($n)}, ${fr}::json))`:`(${rr.map(qi).join(", ")}) = (SELECT ${rr.map(qi).join(", ")} FROM json_populate_record(null::public.${qi($n)}, ${fr}::json))`,Ir=`UPDATE public.${qi($n)} t0 SET ${Or}${Ar}`;if(br){const Mr=Sr(),kr=await ir.query(`WITH _m AS (${Ir} RETURNING t0.*) SELECT coalesce(json_agg(_r), '[]'::json)::text body FROM (SELECT ${Mr.cols.join(", ")} FROM _m t0) _r`,Jn.list);return finish(kr.rows[0].body,Xn,200)}return await ir.query(Ir,Jn.list),{status:204,body:null,headers:{}}})}if(Hn==="DELETE")return await asCaller(e,Yn,async hr=>{const rr=_r.conds.map(fr=>condSql(fr,"t0",Kn,Jn)),ir=`DELETE FROM public.${qi($n)} t0${rr.length?` WHERE ${rr.join(" AND ")}`:""}`;if(br){const fr=Sr(),yr=await hr.query(`WITH _m AS (${ir} RETURNING t0.*) SELECT coalesce(json_agg(_r), '[]'::json)::text body FROM (SELECT ${fr.cols.join(", ")} FROM _m t0) _r`,Jn.list);return finish(yr.rows[0].body,Xn,200)}return await hr.query(ir,Jn.list),{status:204,body:null,headers:{}}});throw new ApiError(405,{code:"PGRST",message:`method ${Hn} not supported`,details:null,hint:null})}catch(Kn){const Jn=fromPgError(Kn,Yn.role);return Kn instanceof ApiError||console.warn("[naya-local] REST",Hn,$n,qn.toString(),Jn.body),{status:Jn.status,body:JSON.stringify(Jn.body),headers:{"Content-Type":"application/json"}}}}function argExpr(e,r,M){return M==null?`NULL::${r}`:r.endsWith("[]")?Array.isArray(M)?`(SELECT coalesce(array_agg(x::${r.slice(0,-2)}), '{}') FROM json_array_elements_text(${e.add(JSON.stringify(M))}::json) x)::${r}`:`${e.add(String(M))}::${r}`:r==="json"||r==="jsonb"?`${e.add(JSON.stringify(M))}::${r}`:typeof M=="object"?`${e.add(JSON.stringify(M))}::${r}`:`${e.add(String(M))}::${r}`}async function handleRpc(e,r,M,Hn){const $n=r.fns.get(Hn);if(!$n)throw new ApiError(404,{code:"PGRST202",message:`Could not find the function public.${Hn} in the schema cache`,details:null,hint:null});let qn={};if(M.method==="GET"||M.method==="HEAD"){const _r=$n[0];for(const br of _r.args)M.q.has(br.name)&&(qn[br.name]=M.q.get(br.name))}else qn=M.body??{};const Xn=Object.keys(qn).filter(_r=>qn[_r]!==void 0),Yn=$n.find(_r=>Xn.every(br=>_r.args.some(Sr=>Sr.name===br))&&_r.args.every(br=>br.hasDefault||Xn.includes(br.name)))??$n[0],Kn=new Params,Jn=Yn.args.filter(_r=>Xn.includes(_r.name)).map(_r=>`${qi(_r.name)} => ${argExpr(Kn,_r.type,qn[_r.name])}`),Zn=`public.${qi(Hn)}(${Jn.join(", ")})`,tr=collectOpts(new URLSearchParams([...M.q.entries()].filter(([_r])=>!Yn.args.some(br=>br.name===_r)))),lr=tr.get("")??{conds:[]};let dr;if(Yn.retset&&Yn.composite){const _r=new Builder(r,Kn,tr),br=parseSelect(M.q.get("select")??"*"),Sr=r.tables.get(Yn.retType.replace(/^public\./,"")),hr=Sr?_r.projection(br,Yn.retType.replace(/^public\./,""),"t0",""):{cols:["t0.*"],innerConds:[]},rr=[...lr.conds.map(ir=>condSql(ir,"t0",Sr,Kn)),...hr.innerConds];dr=`SELECT coalesce(json_agg(_r), '[]'::json)::text body FROM (SELECT ${hr.cols.join(", ")} FROM ${Zn} t0${rr.length?` WHERE ${rr.join(" AND ")}`:""}${orderSql(lr.order,"t0")}${lr.limit!=null?` LIMIT ${lr.limit}`:""}${lr.offset!=null?` OFFSET ${lr.offset}`:""}) _r`}else Yn.retset?dr=`SELECT coalesce(json_agg(t0), '[]'::json)::text body FROM ${Zn} t0`:Yn.composite?dr=`SELECT (CASE WHEN t0 IS NULL THEN 'null' ELSE row_to_json(t0)::text END) body FROM ${Zn} t0`:Yn.retType==="void"?dr=`SELECT 'null' body FROM (SELECT ${Zn}) _v`:dr=`SELECT coalesce(to_json(${Zn})::text, 'null') body`;return await asCaller(e,M.caller,async _r=>{const Sr=(await _r.query(dr,Kn.list)).rows[0]?.body??"null";return wantsObject(M.headers)&&Sr.startsWith("[")?finish(Sr,M.headers,200):{status:200,body:Sr,headers:{"Content-Type":"application/json"}}})}const b64u=e=>btoa(unescape(encodeURIComponent(e))).replace(/=+$/,"").replace(/\+/g,"-").replace(/\//g,"_"),unb64u=e=>decodeURIComponent(escape(atob(e.replace(/-/g,"+").replace(/_/g,"/"))));function makeJwt(e){return`${b64u(JSON.stringify({alg:"HS256",typ:"JWT"}))}.${b64u(JSON.stringify(e))}.${b64u("naya-local-signature")}`}function decodeJwt(e){try{const r=e.split(".");return r.length!==3?null:JSON.parse(unb64u(r[1]))}catch{return null}}const ANON_KEY=makeJwt({iss:"supabase",ref:"naya-local",role:"anon",iat:17e8,exp:4102444800}),SERVICE_KEY=makeJwt({iss:"supabase",ref:"naya-local",role:"service_role",iat:17e8,exp:4102444800});async function hash(e){const r=new TextEncoder().encode(`naya-local:${e}`);try{const M=await crypto.subtle.digest("SHA-256",r);return Array.from(new Uint8Array(M),Hn=>Hn.toString(16).padStart(2,"0")).join("")}catch{let M=5381;for(const Hn of r)M=M*33^Hn;return`djb2:${M>>>0}`}}const iso=e=>e?new Date(e).toISOString():null;function userJson(e){return{id:e.id,aud:"authenticated",role:"authenticated",email:e.email??"",phone:e.phone??"",email_confirmed_at:iso(e.email_confirmed_at),phone_confirmed_at:iso(e.phone_confirmed_at),confirmed_at:iso(e.email_confirmed_at??e.phone_confirmed_at),last_sign_in_at:iso(e.last_sign_in_at),app_metadata:e.raw_app_meta_data??{},user_metadata:e.raw_user_meta_data??{},identities:[{identity_id:e.id,id:e.id,user_id:e.id,identity_data:{sub:e.id,email:e.email},provider:"email",created_at:iso(e.created_at),updated_at:iso(e.updated_at)}],created_at:iso(e.created_at),updated_at:iso(e.updated_at),is_anonymous:!1}}async function session(e,r){const M=Math.floor(Date.now()/1e3),Hn=M+3600*24,$n=crypto.randomUUID(),qn=makeJwt({iss:"https://naya.supabase.local/auth/v1",sub:r.id,aud:"authenticated",exp:Hn,iat:M,email:r.email??"",phone:r.phone??"",app_metadata:r.raw_app_meta_data??{},user_metadata:r.raw_user_meta_data??{},role:"authenticated",aal:"aal1",amr:[{method:"password",timestamp:M}],session_id:$n,is_anonymous:!1}),Xn=crypto.randomUUID().replace(/-/g,"");return await e.query("INSERT INTO auth.refresh_tokens(token, user_id) VALUES ($1, $2)",[Xn,r.id]),{access_token:qn,token_type:"bearer",expires_in:Hn-M,expires_at:Hn,refresh_token:Xn,user:userJson(r)}}const USER_COLS="id, email, phone, encrypted_password, raw_user_meta_data, raw_app_meta_data, created_at, updated_at, last_sign_in_at, email_confirmed_at, phone_confirmed_at";async function byId(e,r){return(await e.query(`SELECT ${USER_COLS} FROM auth.users WHERE id = $1`,[r])).rows[0]??null}const err=(e,r,M)=>({status:e,body:{code:e,error_code:r,msg:M,message:M,error:r,error_description:M}});function bearerUser(e){const r=e.get("Authorization")??"",M=r.startsWith("Bearer ")?r.slice(7):"",Hn=M?decodeJwt(M):null;return!Hn||Hn.role!=="authenticated"||!Hn.sub||typeof Hn.exp=="number"&&Hn.exp<Date.now()/1e3?null:String(Hn.sub)}function isServiceCall(e){const r=e.get("Authorization")??"";return(decodeJwt(r.replace(/^Bearer /,""))??decodeJwt(e.get("apikey")??""))?.role==="service_role"}const normEmail=e=>typeof e=="string"&&e.trim()?e.trim().toLowerCase():null,normPhone=e=>typeof e=="string"&&e.trim()?e.replace(/[^\d]/g,""):null;async function createUser(e,r){return(await e.query(`INSERT INTO auth.users (id, email, phone, encrypted_password, raw_user_meta_data, email_confirmed_at, phone_confirmed_at)
     VALUES (coalesce($1::uuid, gen_random_uuid()), $2::text, $3::text, $4::text, $5::jsonb, now(), CASE WHEN $3::text IS NULL THEN NULL ELSE now() END)
     RETURNING ${USER_COLS}`,[r.id??null,normEmail(r.email),normPhone(r.phone),r.password?await hash(r.password):null,JSON.stringify(r.data??{})])).rows[0]}async function handleAuth(e,r,M,Hn,$n,qn){try{if(M==="signup"&&r==="POST"){const Xn=normEmail(qn.email),Yn=normPhone(qn.phone);if(!Xn&&!Yn)return err(400,"validation_failed","To signup, please provide your email");const Kn=String(qn.password??"");if(Kn.length<6)return err(422,"weak_password","Password should be at least 6 characters.");if((await e.query("SELECT 1 FROM auth.users WHERE ($1::text IS NOT NULL AND email = $1) OR ($2::text IS NOT NULL AND phone = $2)",[Xn,Yn])).rows.length)return err(422,"user_already_exists","User already registered");const Zn=qn.data??qn.options?.data??{},tr=await createUser(e,{email:Xn,phone:Yn,password:Kn,data:Zn});return await e.query("UPDATE auth.users SET last_sign_in_at = now() WHERE id = $1",[tr.id]),{status:200,body:await session(e,await byId(e,tr.id))}}if(M==="token"&&r==="POST"){const Xn=Hn.get("grant_type");if(Xn==="password"){const Yn=normEmail(qn.email),Kn=normPhone(qn.phone),Zn=(await e.query(`SELECT ${USER_COLS} FROM auth.users WHERE deleted_at IS NULL AND (($1::text IS NOT NULL AND email = $1) OR ($2::text IS NOT NULL AND phone = $2))`,[Yn,Kn])).rows[0];return!Zn||!Zn.encrypted_password||Zn.encrypted_password!==await hash(String(qn.password??""))?err(400,"invalid_credentials","Invalid login credentials"):(await e.query("UPDATE auth.users SET last_sign_in_at = now() WHERE id = $1",[Zn.id]),{status:200,body:await session(e,await byId(e,Zn.id))})}if(Xn==="refresh_token"){const Yn=String(qn.refresh_token??""),Jn=(await e.query("DELETE FROM auth.refresh_tokens WHERE token = $1 RETURNING user_id",[Yn])).rows[0]?.user_id,Zn=Jn?await byId(e,Jn):null;return Zn?{status:200,body:await session(e,Zn)}:err(400,"refresh_token_not_found","Invalid Refresh Token: Refresh Token Not Found")}return err(400,"unsupported_grant_type",`grant_type ${Xn} is not supported in this preview`)}if(M==="user"){const Xn=bearerUser($n);if(!Xn)return err(401,"no_authorization","This endpoint requires a valid Bearer token");let Yn=await byId(e,Xn);if(!Yn)return err(403,"user_not_found","User from sub claim in JWT does not exist");if(r==="PUT"){if(qn.password){if(String(qn.password).length<6)return err(422,"weak_password","Password should be at least 6 characters.");await e.query("UPDATE auth.users SET encrypted_password = $2, updated_at = now() WHERE id = $1",[Xn,await hash(String(qn.password))])}qn.data&&await e.query("UPDATE auth.users SET raw_user_meta_data = coalesce(raw_user_meta_data,'{}') || $2::jsonb, updated_at = now() WHERE id = $1",[Xn,JSON.stringify(qn.data)]),qn.email&&await e.query("UPDATE auth.users SET email = $2, updated_at = now() WHERE id = $1",[Xn,normEmail(qn.email)]),qn.phone&&await e.query("UPDATE auth.users SET phone = $2, updated_at = now() WHERE id = $1",[Xn,normPhone(qn.phone)]),Yn=await byId(e,Xn)}return{status:200,body:userJson(Yn)}}if(M==="naya/switch"&&r==="POST"){const Xn=qn.user_id?await byId(e,String(qn.user_id)):null;return Xn?(await e.query("UPDATE auth.users SET last_sign_in_at = now() WHERE id = $1",[Xn.id]),{status:200,body:await session(e,await byId(e,Xn.id))}):err(404,"user_not_found","Account not found")}if(M==="logout")return{status:204,body:null};if(M==="recover"||M==="otp"||M==="resend")return{status:200,body:{}};if(M==="settings")return{status:200,body:{external:{email:!0,phone:!0},disable_signup:!1,mailer_autoconfirm:!0,phone_autoconfirm:!0}};if(M===".well-known/jwks.json")return{status:200,body:{keys:[]}};if(M.startsWith("admin/users")){if(!isServiceCall($n))return err(403,"not_admin","User not allowed");const Xn=M.split("/")[2];if(!Xn&&r==="POST"){const Kn=await createUser(e,{email:qn.email,phone:qn.phone,password:qn.password,data:qn.user_metadata??{}});return{status:200,body:userJson(Kn)}}if(!Xn&&r==="GET")return{status:200,body:{users:(await e.query(`SELECT ${USER_COLS} FROM auth.users ORDER BY created_at`)).rows.map(userJson),aud:"authenticated"}};let Yn=Xn?await byId(e,Xn):null;return Yn?(r==="PUT"&&(qn.password&&await e.query("UPDATE auth.users SET encrypted_password = $2, updated_at = now() WHERE id = $1",[Xn,await hash(String(qn.password))]),qn.user_metadata&&await e.query("UPDATE auth.users SET raw_user_meta_data = coalesce(raw_user_meta_data,'{}') || $2::jsonb WHERE id = $1",[Xn,JSON.stringify(qn.user_metadata)]),qn.app_metadata&&await e.query("UPDATE auth.users SET raw_app_meta_data = coalesce(raw_app_meta_data,'{}') || $2::jsonb WHERE id = $1",[Xn,JSON.stringify(qn.app_metadata)]),qn.email&&await e.query("UPDATE auth.users SET email = $2 WHERE id = $1",[Xn,normEmail(qn.email)]),qn.phone&&await e.query("UPDATE auth.users SET phone = $2 WHERE id = $1",[Xn,normPhone(qn.phone)]),Yn=await byId(e,Xn)),r==="DELETE"?(await e.query("DELETE FROM auth.users WHERE id = $1",[Xn]),{status:200,body:{}}):{status:200,body:userJson(Yn)}):err(404,"user_not_found","User not found")}return err(404,"not_found",`Auth endpoint /${M} is not available in this preview`)}catch(Xn){return console.warn("[naya-local] auth",M,Xn),err(500,"unexpected_failure",Xn.message)}}const SYSTEM_PROMPT=`You are Naya AI, the friendly in-app support assistant for Naya — a vertically integrated migration and financial platform for overseas workers from Indonesia.

You help workers with:
- Applying for overseas jobs (Singapore, Hong Kong, Saudi Arabia, Taiwan, Malaysia)
- Understanding their Job Score and how to improve it
- Sending remittance home
- Unsecured and secured loans via licensed partners
- Naya Shield (salary protection insurance)
- Naya Certifications (skills & lessons)
- Interview preparation and document/KYC verification

Style:
- Warm, concise, plain English. Short paragraphs. Use bullet points when helpful.
- If a worker's question is outside support scope (legal, medical, immigration legal advice) OR you are not confident, end your reply with: "If you'd like, I can connect you with a human Naya specialist." and suggest tapping "Request human assistance".`;async function agencyFor(e,r){const M=await row(e,"SELECT status, origin_provider_id, destination_provider_id FROM public.onboarding_cases WHERE id = $1",[r]);if(!M||M.status==="deployed")return null;const Hn=Number(String(M.status).replace("step_",""))||0,$n=[4,7,8].includes(Hn),qn=$n?M.destination_provider_id:M.origin_provider_id,Xn=qn?await row(e,"SELECT user_id, provider_name, logo_url FROM public.service_providers WHERE id = $1",[qn]):null;return Xn?{key:`agency:${r}:${Hn}`,to:"provider",userId:Xn.user_id,name:Xn.provider_name,photo:Xn.logo_url,title:`${Xn.provider_name} confirms step ${Hn+1} of 9`,sub:"Open the agency workspace on this onboarding case.",landing:`/provider/onboarding/${r}`,providerType:$n?"manpower-dest":"manpower-origin"}:null}const eqId=(e,r="id")=>{const M=e.get(r);return typeof M=="string"&&M.startsWith("eq.")?M.slice(3):null};async function row(e,r,M){return(await e.query(r,M)).rows[0]??null}async function workerOfUser(e,r){return r?row(e,"SELECT id FROM public.workers WHERE user_id = $1",[r]):null}function firstOf(e){return Array.isArray(e)?e[0]??{}:e??{}}function parsedResponse(e){if(!e.responseBody)return null;try{const r=JSON.parse(e.responseBody);return(Array.isArray(r)?r[0]:r)??null}catch{return null}}async function appCtx(e,r){return row(e,`SELECT a.id app_id, j.id job_id, j.title, w.id worker_id, w.user_id worker_user, coalesce(w.full_name,'the worker') worker_name, w.logo_url worker_photo,
            e.owner_user_id employer_user, coalesce(e.company_name, e.full_name, 'the employer') company, e.logo_url employer_photo
     FROM public.applications a JOIN public.jobs j ON j.id = a.job_id JOIN public.workers w ON w.id = a.worker_id JOIN public.employers e ON e.id = j.employer_id
     WHERE a.id = $1`,[r])}async function interviewApp(e,r){return await row(e,"SELECT application_id, status, outcome FROM public.interviews WHERE id = $1",[r])}async function detectHandoff(e,r){const M=firstOf(r.body),Hn=parsedResponse(r),$n=await workerOfUser(e,r.actor),qn=!!$n;if(r.table==="applications"&&r.method==="POST"&&qn&&M.job_id){const Yn=await row(e,"SELECT id FROM public.applications WHERE worker_id = $1 AND job_id = $2",[$n.id,M.job_id]),Kn=Yn&&await appCtx(e,Yn.id);return Kn?{key:`apply:${Kn.app_id}`,to:"employer",userId:Kn.employer_user,name:Kn.company,photo:Kn.employer_photo,title:`${Kn.company} reviews ${Kn.worker_name}'s application`,sub:`Open the employer account on this application to shortlist ${Kn.worker_name.split(" ")[0]} and send an interview invite.`,landing:`/employer/candidates/${Kn.worker_id}?jobId=${Kn.job_id}`}:null}if(r.table==="interviews"&&r.method==="POST"&&!qn&&M.application_id){const Yn=await row(e,"SELECT id FROM public.interviews WHERE application_id = $1 ORDER BY created_at DESC LIMIT 1",[M.application_id]),Kn=await appCtx(e,String(M.application_id));return!Yn||!Kn?null:{key:`invite:${Yn.id}`,to:"worker",userId:Kn.worker_user,name:Kn.worker_name,photo:Kn.worker_photo,title:`${Kn.worker_name} responds to the interview invite`,sub:`Open ${Kn.worker_name.split(" ")[0]}'s app on the invitation from ${Kn.company} to accept a time.`,landing:`/worker/interview/${Yn.id}`}}if(r.table==="interviews"&&r.method==="PATCH"){const Yn=eqId(r.q);if(!Yn)return null;const Kn=await interviewApp(e,Yn),Jn=Kn&&await appCtx(e,Kn.application_id);if(!Kn||!Jn)return null;if(qn&&Kn.status==="completed"&&!Kn.outcome)return{key:`ended:${Yn}`,to:"employer",userId:Jn.employer_user,name:Jn.company,photo:Jn.employer_photo,title:`${Jn.company} records the interview outcome`,sub:`Open the employer account to rate the interview and send ${Jn.worker_name.split(" ")[0]} a job offer.`,landing:`/employer/interviews/${Yn}/outcome`};if(qn&&Kn.status!=="completed"){const Zn=Kn.status==="confirmed";return{key:`iv:${Yn}:${Kn.status}`,to:"employer",userId:Jn.employer_user,name:Jn.company,photo:Jn.employer_photo,title:Zn?`Interview confirmed — see it as ${Jn.company}`:`${Jn.company} reviews ${Jn.worker_name.split(" ")[0]}'s reply`,sub:Zn?`Open the employer account on the confirmed interview with ${Jn.worker_name}.`:"Open the employer account to respond to the proposed interview times.",landing:`/employer/interviews/${Yn}`}}return null}if(r.table==="job_offers"&&r.method==="POST"&&!qn&&M.application_id){const Yn=Hn?.id?{id:String(Hn.id)}:await row(e,"SELECT id FROM public.job_offers WHERE application_id = $1 ORDER BY offered_at DESC LIMIT 1",[M.application_id]),Kn=await appCtx(e,String(M.application_id));return!Yn||!Kn?null:{key:`offer:${Yn.id}`,to:"worker",userId:Kn.worker_user,name:Kn.worker_name,photo:Kn.worker_photo,title:`${Kn.worker_name} reviews the job offer`,sub:`Open ${Kn.worker_name.split(" ")[0]}'s app on the offer letter from ${Kn.company} to sign and accept.`,landing:`/worker/offer/${Yn.id}`}}if(r.table==="job_offers"&&r.method==="PATCH"&&qn){const Yn=eqId(r.q),Kn=Yn&&await row(e,"SELECT application_id, status FROM public.job_offers WHERE id = $1",[Yn]),Jn=Kn&&await appCtx(e,Kn.application_id);if(!Kn||!Jn)return null;const Zn=Yn?await row(e,"SELECT id FROM public.employment_cases WHERE candidate_offer_id = $1",[Yn]):null;if(Zn&&Kn.status==="accepted"){const tr=await caseCtx(e,Zn.id);return tr?.ea_user?{key:`transfer:${Zn.id}`,to:"provider",userId:tr.ea_user,name:tr.ea_name,photo:tr.ea_logo,title:`${tr.ea_name} transfers the work permit`,sub:`${Jn.worker_name.split(" ")[0]} accepted. Apply to MOM, get the contract endorsed by the Indonesian Embassy, then mark the permit issued.`,landing:`/provider/employment-cases/${Zn.id}`,providerType:"manpower-dest"}:null}return Kn.status==="accepted"?{key:`accepted:${Yn}`,to:"employer",userId:Jn.employer_user,name:Jn.company,photo:Jn.employer_photo,title:`${Jn.company} pays the deposit`,sub:`${Jn.worker_name.split(" ")[0]} signed the offer. Open the employer account to pay the deposit and start onboarding.`,landing:`/employer/hire/${Jn.worker_id}/escrow1`}:Kn.status==="declined"?{key:`declined:${Yn}`,to:"employer",userId:Jn.employer_user,name:Jn.company,photo:Jn.employer_photo,title:`See the declined offer as ${Jn.company}`,sub:`Open the employer account to see ${Jn.worker_name.split(" ")[0]}'s response.`,landing:"/employer/interviews"}:null}if(r.table==="onboarding_cases"&&r.method==="POST"&&M.job_offer_id){const Yn=await row(e,"SELECT application_id FROM public.job_offers WHERE id = $1",[M.job_offer_id]),Kn=Yn&&await appCtx(e,Yn.application_id);if(!Kn)return null;const Jn=await row(e,"SELECT id FROM public.onboarding_cases WHERE job_offer_id = $1",[M.job_offer_id]),Zn=Jn?await agencyFor(e,Jn.id):null;return{...Zn?{alt:Zn}:{},key:`onboarding:${M.job_offer_id}`,to:"worker",userId:Kn.worker_user,name:Kn.worker_name,photo:Kn.worker_photo,title:`${Kn.worker_name} starts onboarding`,sub:`The deposit is paid. Open ${Kn.worker_name.split(" ")[0]}'s app on the deployment tracker and document checklist.`,landing:"/worker/deployment"}}if(r.table==="onboarding_step_confirmations"&&(r.method==="POST"||r.method==="PATCH")&&!qn&&M.onboarding_case_id&&Number(M.step_index)===7){const Yn=await row(e,"SELECT id FROM public.placements WHERE onboarding_case_id = $1 AND arrived_at IS NOT NULL",[M.onboarding_case_id]),Kn=Yn&&await placementCtx(e,Yn.id),Jn=await adminUser(e,!0);if(Kn&&Jn){const Zn={key:`arrived-emp:${Yn.id}`,to:"employer",userId:Kn.employer_user,name:Kn.company,photo:Kn.employer_photo,title:`${Kn.company} confirms the first day`,sub:"",landing:`/employer/employment/${Yn.id}`};return{key:`arrived:${Yn.id}`,to:"admin",userId:Jn.user_id,name:"Naya finance",title:"Naya finance pays the Indonesian agency",sub:`${Kn.worker_name.split(" ")[0]} arrived: S$275 fee half + S$1,065 costs (S$1,340) are now eligible.`,landing:`/admin/finance/settlements?placement=${Yn.id}&status=eligible`,alt:Zn}}}if(r.table==="onboarding_step_confirmations"&&(r.method==="POST"||r.method==="PATCH")&&!qn&&M.onboarding_case_id){const Yn=await row(e,`SELECT w.user_id worker_user, coalesce(w.full_name,'the worker') worker_name, w.logo_url worker_photo, oc.status
       FROM public.onboarding_cases oc JOIN public.job_offers o ON o.id = oc.job_offer_id JOIN public.applications a ON a.id = o.application_id JOIN public.workers w ON w.id = a.worker_id
       WHERE oc.id = $1`,[M.onboarding_case_id]);if(!Yn)return null;const Kn=await agencyFor(e,String(M.onboarding_case_id));return{...Kn?{alt:Kn}:{},key:`step:${M.onboarding_case_id}:${M.step_index}`,to:"worker",userId:Yn.worker_user,name:Yn.worker_name,photo:Yn.worker_photo,title:`See the confirmed step on ${Yn.worker_name.split(" ")[0]}'s tracker`,sub:Yn.status==="deployed"?`All steps are done — ${Yn.worker_name.split(" ")[0]} is ready to fly.`:`Open ${Yn.worker_name.split(" ")[0]}'s deployment tracker to see the progress update.`,landing:"/worker/deployment"}}if(r.table==="shield_policies"&&(r.method==="POST"||r.method==="PATCH")&&!qn){const Yn=M.worker_id??null,Kn=Yn&&await row(e,"SELECT user_id, full_name, logo_url FROM public.workers WHERE id = $1",[Yn]);if(!Kn)return null;const Jn=Kn.full_name??"the worker";return{key:`shield:${Yn}`,to:"worker",userId:Kn.user_id,name:Jn,photo:Kn.logo_url,title:`Naya Shield is active for ${Jn.split(" ")[0]}`,sub:`Open ${Jn.split(" ")[0]}'s app on Naya Shield now that arrival is confirmed.`,landing:"/worker/services/shield"}}if(r.table==="rpc/submit_worker_loan"&&qn){let Yn=null;try{const Jn=JSON.parse(r.responseBody??"null");Yn=typeof Jn=="string"?Jn:Jn?.id??null}catch{Yn=null}const Kn=Yn?await row(e,`SELECT la.id, coalesce(la.provider_user_id, sp2.user_id) user_id, coalesce(sp.provider_name, sp2.provider_name, 'the lender') provider_name, coalesce(sp.logo_url, sp2.logo_url) logo_url
           FROM public.loan_applications la
           LEFT JOIN public.service_providers sp ON sp.user_id = la.provider_user_id
           LEFT JOIN public.loan_services ls ON ls.id = la.loan_service_id LEFT JOIN public.service_providers sp2 ON sp2.id = ls.loan_provider_id
           WHERE la.id = $1`,[Yn]):null;return!Kn||!Kn.user_id?null:{key:`loan:${Kn.id}`,to:"provider",userId:Kn.user_id,name:Kn.provider_name,photo:Kn.logo_url,title:`${Kn.provider_name} reviews the loan application`,sub:"Open the lender workspace on this application to review it and update its status.",landing:`/provider/applications/${Kn.id}`,providerType:"ksp"}}if(r.table==="rpc/set_lender_loan_status"&&!qn){const Yn=r.body??{},Kn=Yn._application_id??Yn._id??Yn.application_id,Jn=Kn?await row(e,"SELECT w.user_id, w.full_name, w.logo_url FROM public.loan_applications la JOIN public.workers w ON w.id = la.worker_id WHERE la.id = $1",[Kn]):null;if(!Jn)return null;const Zn=Jn.full_name??"the worker";return{key:`loan-status:${Kn}:${String(Yn._status??"")}`,to:"worker",userId:Jn.user_id,name:Zn,photo:Jn.logo_url,title:`${Zn.split(" ")[0]} sees the lender's decision`,sub:`Open ${Zn.split(" ")[0]}'s loan applications to see the new status.`,landing:"/worker/services/loans?tab=application&type=personal"}}const Xn=()=>{try{const Yn=JSON.parse(r.responseBody??"null");return typeof Yn=="string"?Yn:null}catch{return null}};if(r.table==="rpc/naya_pay_balance"){const Yn=String(M._placement??""),Kn=await placementCtx(e,Yn),Jn=Yn?await row(e,"SELECT onboarding_case_id FROM public.placements WHERE id = $1",[Yn]):null;return!Kn||!Kn.ea_user||!Jn?.onboarding_case_id?null:{key:`balance:${Yn}`,to:"provider",userId:Kn.ea_user,name:Kn.ea_name,photo:Kn.ea_logo,title:`${Kn.ea_name} starts ${Kn.worker_name.split(" ")[0]}'s work permit`,sub:"The balance is paid. Complete step 5 “Work permit application (IPA)”. Presenters can use “Complete the remaining steps” to finish steps 5–9.",landing:`/provider/onboarding/${Jn.onboarding_case_id}`,providerType:"manpower-dest"}}if(r.table==="rpc/naya_confirm_start"){const Yn=String(M._placement??""),Kn=await placementCtx(e,Yn);if(!Kn)return null;if(Kn.employment_start_at){const Jn=await adminUser(e,!0);return Jn?{key:`started:${Yn}`,to:"admin",userId:Jn.user_id,name:"Naya finance",title:"Naya finance approves the first payouts",sub:`${Kn.worker_name} started work and the six-month protection began. The agencies' first halves are now eligible.`,landing:`/admin/finance/settlements?placement=${Yn}&status=eligible`}:null}return qn?{key:`start-emp:${Yn}`,to:"employer",userId:Kn.employer_user,name:Kn.company,photo:Kn.employer_photo,title:`${Kn.company} confirms the first day`,sub:`${Kn.worker_name.split(" ")[0]} confirmed. The employer's confirmation starts the protection.`,landing:`/employer/employment/${Yn}`}:{key:`start-wkr:${Yn}`,to:"worker",userId:Kn.worker_user,name:Kn.worker_name,photo:Kn.worker_photo,title:`${Kn.worker_name.split(" ")[0]} confirms the first day`,sub:"The employer confirmed. The worker's confirmation starts the protection.",landing:"/worker/safety"}}if(r.table==="rpc/naya_pay_settlements"){const Yn=M._ids??[],Kn=Yn.length?await row(e,"SELECT placement_id FROM public.partner_settlements WHERE id = ANY($1::uuid[]) AND provider_id IS NOT NULL LIMIT 1",[Yn]):null,Jn=Kn&&await placementCtx(e,Kn.placement_id);if(!Jn||!Jn.p3mi_user)return null;const Zn=Jn.ea_user?{key:`paid-ea:${Kn.placement_id}`,to:"provider",userId:Jn.ea_user,name:Jn.ea_name,photo:Jn.ea_logo,title:`${Jn.ea_name} checks its earnings`,sub:"",landing:"/provider/finance",providerType:"manpower-dest"}:void 0;return{key:`paid:${Yn[0]}`,to:"provider",userId:Jn.p3mi_user,name:Jn.p3mi_name,photo:Jn.p3mi_logo,title:`${Jn.p3mi_name} sees the payout`,sub:"Paid lines with references; the other half is held to month six.",landing:"/provider/finance",providerType:"manpower-origin",alt:Zn}}if(r.table==="rpc/naya_report_case"){const Yn=Xn(),Kn=Yn&&await caseCtx(e,Yn);return!Kn||!Kn.ea_user?null:{key:`case:${Yn}`,to:"provider",userId:Kn.ea_user,name:Kn.ea_name,photo:Kn.ea_logo,title:`${Kn.ea_name} looks into it`,sub:`New case on ${Kn.worker_name}'s placement. The Singapore agency adds its findings.`,landing:`/provider/employment-cases/${Yn}`,providerType:"manpower-dest"}}if(r.table==="rpc/naya_add_case_entry"){const Yn=String(M._case??""),Kn=await caseCtx(e,Yn);if(!Kn)return null;const Jn=await row(e,"SELECT count(*)::int n FROM public.case_entries WHERE case_id = $1 AND kind = 'statement' AND author_role = 'worker'",[Yn]),Zn=await adminUser(e,!1);if(M._kind==="finding"&&!Jn?.n)return{key:`tell:${Yn}`,to:"worker",userId:Kn.worker_user,name:Kn.worker_name,photo:Kn.worker_photo,title:`${Kn.worker_name.split(" ")[0]} gives her own account`,sub:"Privately, to Naya and the agencies. The employer will not see it.",landing:`/worker/cases/${Yn}`};const tr=await row(e,"SELECT public.naya_case_needs_p3mi($1) need, EXISTS (SELECT 1 FROM public.case_entries WHERE case_id = $1 AND kind = 'finding' AND author_role = 'p3mi') has",[Yn]);return(M._kind==="statement"&&qn||M._kind==="finding")&&tr?.need&&!tr.has&&Kn.p3mi_user?{key:`records:${Yn}`,to:"provider",userId:Kn.p3mi_user,name:Kn.p3mi_name,photo:Kn.p3mi_logo,title:`${Kn.p3mi_name} adds its records`,sub:"Required before Naya decides on a refund or a worker's report.",landing:`/provider/employment-cases/${Yn}`,providerType:"manpower-origin"}:(M._kind==="statement"&&qn||M._kind==="finding")&&Zn?{key:`decide:${Yn}:${M._kind}`,to:"admin",userId:Zn.user_id,name:"Naya operations",title:"Naya operations decides",sub:"Statements and findings are in. The decision is on the Overview tab.",landing:`/admin/cases/${Yn}`}:null}if(r.table==="rpc/naya_decide_case"){const Yn=String(M._case??""),Kn=await caseCtx(e,Yn);if(!Kn)return null;if(M._resolution==="replacement"&&Kn.ea_user)return{key:`propose:${Yn}`,to:"provider",userId:Kn.ea_user,name:Kn.ea_name,photo:Kn.ea_logo,title:`${Kn.ea_name} shortlists candidates`,sub:"Free replacement approved. Add helpers already in Singapore to the employer's shortlist.",landing:`/provider/employment-cases/${Yn}`,providerType:"manpower-dest"};if(M._resolution==="refund"&&!M._exclusion){const Jn=await adminUser(e,!0);return Jn?{key:`refund:${Yn}`,to:"admin",userId:Jn.user_id,name:"Naya finance",title:"Naya finance approves the refund",sub:"Operations decided; money needs a separate approval.",landing:`/admin/cases/${Yn}`}:null}return null}if(r.table==="rpc/naya_propose_candidate"){const Yn=String(M._case??""),Kn=await caseCtx(e,Yn);return Kn?{key:`choose:${Yn}`,to:"employer",userId:Kn.employer_user,name:Kn.company,photo:Kn.employer_photo,title:`${Kn.company} reviews the shortlist`,sub:"Read her biodata, ask for an interview, offer her the job, or mark her not suitable.",landing:`/employer/cases/${Yn}`}:null}if(r.table==="rpc/naya_candidate_action"||r.table==="rpc/naya_request_more_candidates"){const Yn=String(M._case??""),Kn=await caseCtx(e,Yn);return Kn?M._action==="schedule"?{key:`interview-set:${Yn}:${Date.now()}`,to:"employer",userId:Kn.employer_user,name:Kn.company,photo:Kn.employer_photo,title:`${Kn.company} sees the interview time`,sub:"After the interview, offer her the job or mark her not suitable.",landing:`/employer/cases/${Yn}`}:Kn.ea_user?{key:`ea-shortlist:${Yn}:${Date.now()}`,to:"provider",userId:Kn.ea_user,name:Kn.ea_name,photo:Kn.ea_logo,title:M._action==="interview"?`${Kn.ea_name} sets the interview`:`${Kn.ea_name} looks for a better match`,sub:M._action==="interview"?"The employer asked to interview a candidate. Pick a time.":"The employer turned a candidate down or asked for more. Add another helper to the shortlist.",landing:`/provider/employment-cases/${Yn}`,providerType:"manpower-dest"}:null:null}if(r.table==="rpc/naya_set_transfer_step"){if(M._key!=="permit_issued"||!M._done)return null;const Yn=String(M._case??""),Kn=await caseCtx(e,Yn),Jn=await row(e,"SELECT replacement_placement_id id FROM public.employment_cases WHERE id = $1",[Yn]);return!Kn||!Jn?.id?null:{key:`rep-start:${Yn}`,to:"employer",userId:Kn.employer_user,name:Kn.company,photo:Kn.employer_photo,title:`${Kn.company} confirms the first day`,sub:"The work permit is issued. Confirm her first day when she starts.",landing:`/employer/employment/${Jn.id}`}}if(r.table==="rpc/naya_pick_candidate"){const Yn=Xn(),Kn=Yn?await row(e,"SELECT w.user_id, w.full_name, w.logo_url FROM public.job_offers o JOIN public.applications a ON a.id = o.application_id JOIN public.workers w ON w.id = a.worker_id WHERE o.id = $1",[Yn]):null;return Kn?{key:`cand-offer:${Yn}`,to:"worker",userId:Kn.user_id,name:Kn.full_name,photo:Kn.logo_url,title:`${Kn.full_name.split(" ")[0]} reviews the offer`,sub:"The replacement offer from the employer, through the Singapore agency.",landing:`/worker/offer/${Yn}`}:null}if(r.table==="rpc/naya_claim_costs"){const Yn=String(M._placement??""),Kn=await adminUser(e,!0);return!Kn||!Yn?null:{key:`claim:${Yn}:${Date.now()}`,to:"admin",userId:Kn.user_id,name:"Naya finance",title:"Naya finance approves the cost claim",sub:"The claim is Eligible in Settlements, with the receipt attached.",landing:`/admin/finance/settlements?placement=${Yn}&status=eligible`}}if(r.table==="rpc/naya_finance_approve_refund")return null;if(r.table==="rpc/naya_finance_pay_refund"){if(r.body?._failed)return null;const Yn=String(M._case??""),Kn=await caseCtx(e,Yn);if(!Kn)return null;const Jn=Kn.p3mi_user?{key:`refund-p3mi:${Yn}`,to:"provider",userId:Kn.p3mi_user,name:Kn.p3mi_name,photo:Kn.p3mi_logo,title:`${Kn.p3mi_name} sees the adjustment`,sub:"",landing:"/provider/finance",providerType:"manpower-origin"}:void 0;return{key:`refunded:${Yn}`,to:"employer",userId:Kn.employer_user,name:Kn.company,photo:Kn.employer_photo,title:`${Kn.company} sees the refund paid`,sub:"Amount, request date, due date and reference.",landing:`/employer/cases/${Yn}`,alt:Jn}}return null}async function placementCtx(e,r){return r?row(e,`SELECT p.employment_start_at, w.user_id worker_user, w.full_name worker_name, w.logo_url worker_photo,
            e.owner_user_id employer_user, e.company_name company, e.logo_url employer_photo,
            ea.user_id ea_user, ea.provider_name ea_name, ea.logo_url ea_logo,
            o.user_id p3mi_user, o.provider_name p3mi_name, o.logo_url p3mi_logo
       FROM public.placements p JOIN public.workers w ON w.id = p.worker_id JOIN public.employers e ON e.id = p.employer_id
       LEFT JOIN public.service_providers ea ON ea.id = p.destination_provider_id LEFT JOIN public.service_providers o ON o.id = p.origin_provider_id
      WHERE p.id = $1`,[r]):null}async function caseCtx(e,r){if(!r)return null;const M=await row(e,"SELECT placement_id FROM public.employment_cases WHERE id = $1",[r]);return M?placementCtx(e,M.placement_id):null}async function adminUser(e,r){return row(e,`SELECT ur.user_id FROM public.user_roles ur WHERE ur.role = 'admin' AND ${r?"":"NOT "}EXISTS (SELECT 1 FROM public.admin_finance_users f WHERE f.user_id = ur.user_id)
       AND NOT EXISTS (SELECT 1 FROM public.admin_administration_users a WHERE a.user_id = ur.user_id) LIMIT 1`,[])}const SUPABASE_URL="https://naya.supabase.local",ENV=globalThis.__NAYA_ENV__??={};globalThis.process??={env:ENV};Object.assign(ENV,{NODE_ENV:"production",SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY:ANON_KEY,SUPABASE_SERVICE_ROLE_KEY:SERVICE_KEY,SUPABASE_PROJECT_ID:"naya-local",LOVABLE_API_KEY:"local"});function callerFrom(e){const r=e.get("Authorization")??"",M=r.startsWith("Bearer ")?r.slice(7):e.get("apikey")??"",Hn=decodeJwt(M)??decodeJwt(e.get("apikey")??"")??{role:"anon"},$n=Hn.role==="service_role"?"service_role":Hn.role==="authenticated"&&Hn.sub?"authenticated":"anon";return $n==="authenticated"&&typeof Hn.exp=="number"&&Hn.exp<Date.now()/1e3?{role:"anon",claims:{role:"anon"}}:{role:$n,claims:Hn}}const json=(e,r,M={})=>new Response(e===204||r===null?null:JSON.stringify(r),{status:e,headers:{"Content-Type":"application/json",...M}});async function readBody(e){if(e.method==="GET"||e.method==="HEAD")return;const r=await e.text();if(r)try{return JSON.parse(r)}catch{return r}}async function handleSupabase(e){const r=await getDb(),M=new URL(e.url),Hn=M.pathname,$n=await readBody(e);if(Hn.startsWith("/auth/v1/")){const qn=await handleAuth(r,e.method,Hn.slice(9),M.searchParams,e.headers,$n??{});return e.method!=="GET"&&qn.status<400&&!Hn.endsWith("/token")&&!Hn.endsWith("/logout")&&notifyChanged(),json(qn.status,qn.body)}if(Hn.startsWith("/rest/v1/")){const qn=await handleRest(r,{method:e.method,table:decodeURIComponent(Hn.slice(9)),q:M.searchParams,headers:e.headers,body:$n,caller:callerFrom(e.headers)}),Xn=decodeURIComponent(Hn.slice(9));if(e.method!=="GET"&&e.method!=="HEAD"&&qn.status<400&&!await isReadRpc(r,Xn)){notifyChanged();const Yn=callerFrom(e.headers);if(isPresentationMode()&&Yn.role==="authenticated"){const Kn=changeSource,Jn=decodeURIComponent(Hn.slice(9));detectHandoff(r,{method:e.method,table:Jn,q:M.searchParams,body:$n,responseBody:qn.body,actor:String(Yn.claims.sub??"")||null}).then(Zn=>Zn&&emitHandoff(Zn,Kn)).catch(Zn=>console.warn("[naya-local] handoff",Zn))}}return new Response(qn.status===204?null:qn.body,{status:qn.status,headers:qn.headers})}return Hn.startsWith("/functions/v1/")?json(404,{message:"Edge functions are not available in this copy"}):Hn.startsWith("/storage/v1/")?json(404,{message:"Storage is not used by this app"}):json(404,{message:`Unknown endpoint ${Hn}`})}const READ_RPCS=/^(naya_ts_(employer|worker|agency|admin)_view|naya_ts_case|naya_ts_my_block_reason)$/,volatility=new Map;async function isReadRpc(e,r){if(!r.startsWith("rpc/"))return!1;const M=r.slice(4);if(READ_RPCS.test(M))return!0;if(!volatility.has(M)){const Hn=await e.query("SELECT provolatile v FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace WHERE n.nspname = 'public' AND p.proname = $1 LIMIT 1",[M]);volatility.set(M,Hn.rows[0]?.v==="s"||Hn.rows[0]?.v==="i")}return volatility.get(M)}let changeTimer=null,changeSource=null;function notifyChanged(){const e=changeSource;changeTimer&&clearTimeout(changeTimer),changeTimer=setTimeout(()=>{window.dispatchEvent(new CustomEvent("naya:db-changed",{detail:{from:e}}));for(let r=0;r<window.frames.length;r++)try{window.frames[r].postMessage({type:"naya:db-changed",from:e},location.origin)}catch{}},150)}function emitHandoff(e,r){if(r){for(let M=0;M<window.frames.length;M++)try{const Hn=window.frames[M];Hn.name===r&&Hn.postMessage({type:"naya:handoff",handoff:e},location.origin)}catch{}return}window.dispatchEvent(new CustomEvent("naya:handoff",{detail:e}))}async function handlePaneRequest(e,r,M,Hn,$n){changeSource=e;try{const qn=await handleSupabase(new Request(r,{method:M,headers:Hn,body:M==="GET"||M==="HEAD"?void 0:$n}));return{status:qn.status,headers:[...qn.headers.entries()],body:qn.status===204?null:await qn.text()}}finally{changeSource=null}}async function handleChat(e){const{messages:r}=await e.json(),M=(r??[]).map(Xn=>({role:Xn.role==="assistant"?"assistant":"user",content:(Xn.parts??[]).filter(Yn=>Yn.type==="text").map(Yn=>Yn.text).join(`
`)})).filter(Xn=>Xn.content),Hn=new TextEncoder,$n=`t${Date.now()}`,qn=new ReadableStream({async start(Xn){const Yn=Jn=>Xn.enqueue(Hn.encode(`data: ${JSON.stringify(Jn)}

`));Yn({type:"start"}),Yn({type:"start-step"}),Yn({type:"text-start",id:$n});let Kn="";try{const Jn=globalThis.claude?.use?globalThis.claude:window.parent?.claude,Zn=Jn?.use?await Jn.use("sample"):null;if(!Zn)throw new Error("unavailable");const tr=[{role:"user",content:`${SYSTEM_PROMPT}

Reply to the worker's latest message in this conversation. Plain text, no markdown headings.`},{role:"assistant",content:"Understood."},...M],lr=await Zn(tr,{cache:!1,modelTier:"quick",onText:({text:dr})=>{dr.startsWith(Kn)&&dr.length>Kn.length&&(Yn({type:"text-delta",id:$n,delta:dr.slice(Kn.length)}),Kn=dr)}});lr?.text&&lr.text.length>Kn.length&&lr.text.startsWith(Kn)&&Yn({type:"text-delta",id:$n,delta:lr.text.slice(Kn.length)})}catch{Kn||Yn({type:"text-delta",id:$n,delta:"Naya AI isn't available in this preview right now. You can tap “Request human assistance” and a Naya specialist will follow up."})}Yn({type:"text-end",id:$n}),Yn({type:"finish-step"}),Yn({type:"finish"}),Xn.enqueue(Hn.encode(`data: [DONE]

`)),Xn.close()}});return new Response(qn,{status:200,headers:{"Content-Type":"text/event-stream","x-vercel-ai-ui-message-stream":"v1"}})}function initialsSvg(e){const r=(e||"?").slice(0,3).toUpperCase();return`data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#334155"/><text x="50%" y="54%" font-family="Inter,Arial,sans-serif" font-size="${r.length>2?96:120}" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="middle">${r.replace(/[<&>"]/g,"")}</text></svg>`)}`}const PLACEHOLDER=`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#e2e8f0"/><path d="M60 140l30-40 25 30 15-20 30 30z" fill="#94a3b8"/><circle cx="80" cy="75" r="12" fill="#94a3b8"/></svg>')}`;function localize(e){if(!/^https?:\/\//.test(e))return null;let r;try{r=new URL(e)}catch{return null}return r.origin===location.origin?null:r.hostname==="ui-avatars.com"?initialsSvg(r.searchParams.get("name")??"?"):PLACEHOLDER}function fixImg(e){if(e instanceof HTMLImageElement){const r=localize(e.getAttribute("src")??"");r&&e.setAttribute("src",r)}}function watchImages(){new MutationObserver(r=>{for(const M of r)M.type==="attributes"&&fixImg(M.target),M.addedNodes.forEach(Hn=>{Hn instanceof HTMLElement&&(fixImg(Hn),Hn.querySelectorAll?.("img").forEach(fixImg))})}).observe(document.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["src"]})}function seedQuickLogins(e){try{const r="naya:quick-logins",M=JSON.parse(localStorage.getItem(r)??"[]");if(Array.isArray(M)&&M.length)return;const Hn=Date.now();localStorage.setItem(r,JSON.stringify(e.map(($n,qn)=>({...$n,savedAt:Hn-qn*1e3}))))}catch{}}async function installLocalBackend(e){const r=window.fetch.bind(window);if(window.fetch=async(Hn,$n)=>{const qn=typeof Hn=="string"?Hn:Hn instanceof URL?Hn.href:Hn.url;let Xn=null;try{Xn=new URL(qn,location.href)}catch{Xn=null}if(Xn&&Xn.origin===SUPABASE_URL){if(isPane()){const Yn=new Request(Hn,$n),Kn=Yn.method==="GET"||Yn.method==="HEAD"?null:await Yn.text(),Jn=window.parent.__nayaHandle,Zn=await Jn(window.name,Yn.url,Yn.method,[...Yn.headers.entries()],Kn);return new Response(Zn.body,{status:Zn.status,headers:Zn.headers})}return handleSupabase(new Request(Hn,$n))}return Xn&&Xn.origin===location.origin&&Xn.pathname.endsWith("/api/chat")?handleChat(new Request(Hn,$n)):r(Hn,$n)},watchImages(),isPane()){const{demoQuickAccounts:Hn}=await __vitePreload(async()=>{const{demoQuickAccounts:$n}=await import("./seed-70QlMN6n.r28.js");return{demoQuickAccounts:$n}},__vite__mapDeps([0,1,2]),import.meta.url);seedQuickLogins(Hn());return}await getDb(e),globalThis.__nayaSql=async Hn=>(await(await getDb()).query(Hn)).rows;const{demoQuickAccounts:M}=await __vitePreload(async()=>{const{demoQuickAccounts:Hn}=await import("./seed-70QlMN6n.r28.js");return{demoQuickAccounts:Hn}},__vite__mapDeps([0,1,2]),import.meta.url);seedQuickLogins(M())}const install=Object.freeze(Object.defineProperty({__proto__:null,SUPABASE_URL,handlePaneRequest,handleSupabase,installLocalBackend},Symbol.toStringTag,{value:"Module"})),bar=document.getElementById("bootbar"),lbl=document.getElementById("bootlbl"),progress=(e,r,M)=>{lbl&&(lbl.textContent=e==="Applying migrations"?`Setting up the database (${r}/${M})`:e),bar&&(bar.style.width=`${Math.max(4,Math.round(r/M*100))}%`)};async function bootSideBySide(){progress("Starting the local database",0,1);const{getDb:e}=await __vitePreload(async()=>{const{getDb:Xn}=await Promise.resolve().then(()=>pg);return{getDb:Xn}},void 0,import.meta.url);await e(progress);const{handlePaneRequest:r}=await __vitePreload(async()=>{const{handlePaneRequest:Xn}=await Promise.resolve().then(()=>install);return{handlePaneRequest:Xn}},void 0,import.meta.url);window.__nayaHandle=r;const[{createRoot:M},Hn,{SideBySide:$n}]=await Promise.all([__vitePreload(()=>import("./client-DMAr6NQi.r28.js").then(Xn=>Xn.c),__vite__mapDeps([3,4]),import.meta.url),__vitePreload(()=>Promise.resolve().then(()=>React$1),void 0,import.meta.url),__vitePreload(()=>import("./side-by-side-BAI-_VjM.r28.js"),__vite__mapDeps([5,6,7,8,9,2,10,11,4,12,13,14,15,16,17]),import.meta.url)]),{Toaster:qn}=await __vitePreload(async()=>{const{Toaster:Xn}=await import("./index-notnShn7.r28.js").then(Yn=>Yn.i);return{Toaster:Xn}},__vite__mapDeps([11,4]),import.meta.url);M(document.getElementById("root")).render(Hn.createElement(Hn.Fragment,null,Hn.createElement($n),Hn.createElement(qn))),document.getElementById("boot")?.remove()}async function bootApp(){progress("Starting the local database",0,1),await installLocalBackend(progress),lbl&&(lbl.textContent="Opening Naya…");const[{createRoot:e},r,M,Hn]=await Promise.all([__vitePreload(()=>import("./client-DMAr6NQi.r28.js").then(Zn=>Zn.c),__vite__mapDeps([3,4]),import.meta.url),__vitePreload(()=>Promise.resolve().then(()=>React$1),void 0,import.meta.url),__vitePreload(()=>import("./index-BEGE9IAw.r28.js"),__vite__mapDeps([18,19,6]),import.meta.url),__vitePreload(()=>import("./index-DaPUZoeI.r28.js"),__vite__mapDeps([20,21,6]),import.meta.url)]),{routeTree:$n}=await __vitePreload(async()=>{const{routeTree:Zn}=await import("./routeTree.gen-DT-uE_P-.r28.js").then(tr=>tr.a);return{routeTree:Zn}},__vite__mapDeps([22,6,21,19,10,2,11,4,12,23,17,14,1,16,7,24,13,25,26]),import.meta.url),qn=new Hn.QueryClient({defaultOptions:{queries:{staleTime:5*6e4,gcTime:30*6e4,refetchOnWindowFocus:!1,refetchOnMount:!0,retry:1}}}),{storedProviderSite:Xn}=await __vitePreload(async()=>{const{storedProviderSite:Zn}=await import("./backoffice-YMmQJz1w.r28.js");return{storedProviderSite:Zn}},[],import.meta.url),Yn=M.createRouter({routeTree:$n,context:{queryClient:qn},history:M.createHashHistory(),rewrite:{input:({url:Zn})=>{const tr=Zn.pathname.match(/^\/(agency|partner)(\/.*)?$/);if(tr)return Xn()!==tr[1]?(Zn.pathname=`/auth/${tr[1]}-login`,Zn):(Zn.pathname="/provider"+(tr[2]??""),Zn)},output:({url:Zn})=>{if(!(Zn.pathname!=="/provider"&&!Zn.pathname.startsWith("/provider/")))return Zn.pathname="/"+(Xn()??"agency")+Zn.pathname.slice(9),Zn}},scrollRestoration:!0,defaultPreload:"intent",defaultPreloadStaleTime:0});e(document.getElementById("root")).render(r.createElement(M.RouterProvider,{router:Yn})),document.getElementById("boot")?.remove();let Kn=null;const Jn=Zn=>{Kn&&clearTimeout(Kn),Kn=setTimeout(()=>{qn.removeQueries({type:"inactive"}),qn.invalidateQueries(),Zn&&Yn.invalidate()},120)};window.addEventListener("naya:db-changed",()=>Jn(!1));{const{HandoffHost:Zn}=await __vitePreload(async()=>{const{HandoffHost:lr}=await import("./handoff-card-X_m--tWs.r28.js");return{HandoffHost:lr}},__vite__mapDeps([27,6,25,9,2,10,26]),import.meta.url),tr=document.createElement("div");document.body.appendChild(tr),e(tr).render(r.createElement(Zn))}if(isPane()){const{supabase:Zn}=await __vitePreload(async()=>{const{supabase:_r}=await import("./client-BfaRYE9_.r28.js").then(br=>br.d);return{supabase:_r}},[],import.meta.url),{ALL_PERSONAS:tr,loginAsPersona:lr}=await __vitePreload(async()=>{const{ALL_PERSONAS:_r,loginAsPersona:br}=await import("./demo-personas-BjWxvJ_n.r28.js");return{ALL_PERSONAS:_r,loginAsPersona:br}},[],import.meta.url);window.addEventListener("message",_r=>{if(_r.origin!==location.origin)return;const br=_r.data;if(br?.type==="naya:db-changed"&&Jn(br.from!==window.name),br?.type==="naya:login-as"){const Sr=tr.find(hr=>hr.key===br.key);Sr&&lr(Sr,hr=>location.hash=hr).catch(()=>{})}});const{data:dr}=await Zn.auth.getSession();window.parent.postMessage({type:"naya:pane-ready",pane:window.name.replace("naya-pane:",""),signedIn:!!dr.session},location.origin)}else{const{DemoDock:Zn}=await __vitePreload(async()=>{const{DemoDock:lr}=await import("./demo-dock-4_Su8Ldl.r28.js");return{DemoDock:lr}},__vite__mapDeps([8,6,9,2,10,11,4,12,13,7,14,15,16]),import.meta.url),tr=document.createElement("div");document.body.appendChild(tr),e(tr).render(r.createElement(Zn))}}const start=!isPane()&&location.hash==="#side-by-side"?bootSideBySide:bootApp;start().catch(e=>{console.error(e);const r=document.getElementById("boot");r&&(r.innerHTML=`<div class="err">Naya couldn't start in this browser. ${String(e?.message??e).replace(/[<&>]/g,"")}</div>`)});export{C$1 as C,React$1 as R,T$2 as T,U$1 as U,__vitePreload as _,reactExports as a,React as b,isPane as c,createUser as d,ur as e,u as f,getDefaultExportFromCjs as g,cr as h,isPresentationMode as i,R$2 as j,h$1 as k,commonjsGlobal as l,presentationMode as m,pg as n,pr as p,requireReact as r,setPresentationMode as s,usePresentationMode as u,x$3 as x};
