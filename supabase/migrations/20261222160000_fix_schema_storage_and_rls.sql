-- ============================================================================
-- Consolidated DB fix: missing foreign keys, province_id columns, storage
-- buckets ('yaracheck' & 'reports'), non-recursive admin helpers, and RLS.
-- Safe and idempotent to run on the existing Yaracheck database.
-- ============================================================================

-- 1. Add missing province_id columns (with FK to public.provinces) on all report tables
ALTER TABLE public.persons
  ADD COLUMN IF NOT EXISTS province_id uuid REFERENCES public.provinces(id) ON DELETE SET NULL;

ALTER TABLE public.devices
  ADD COLUMN IF NOT EXISTS province_id uuid REFERENCES public.provinces(id) ON DELETE SET NULL;

ALTER TABLE public.vehicles
  ADD COLUMN IF NOT EXISTS province_id uuid REFERENCES public.provinces(id) ON DELETE SET NULL;

ALTER TABLE public.household_items
  ADD COLUMN IF NOT EXISTS province_id uuid REFERENCES public.provinces(id) ON DELETE SET NULL;

ALTER TABLE public.personal_belongings
  ADD COLUMN IF NOT EXISTS province_id uuid REFERENCES public.provinces(id) ON DELETE SET NULL;

ALTER TABLE public.hacked_accounts
  ADD COLUMN IF NOT EXISTS province_id uuid REFERENCES public.provinces(id) ON DELETE SET NULL;

ALTER TABLE public.business_reputation_reports
  ADD COLUMN IF NOT EXISTS province_id uuid REFERENCES public.provinces(id) ON DELETE SET NULL;

ALTER TABLE public.pets
  ADD COLUMN IF NOT EXISTS province_id uuid REFERENCES public.provinces(id) ON DELETE SET NULL;

-- 2. Add missing country_id foreign keys on report tables so PostgREST joins work
DO $$
DECLARE
  tbl text;
  cname text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'household_items',
    'personal_belongings',
    'hacked_accounts',
    'business_reputation_reports',
    'pets'
  ]
  LOOP
    cname := tbl || '_country_id_fkey';
    IF NOT EXISTS (
      SELECT 1
      FROM pg_constraint c
      JOIN pg_class r ON r.oid = c.conrelid
      JOIN pg_namespace n ON n.oid = r.relnamespace
      WHERE n.nspname = 'public'
        AND r.relname = tbl
        AND c.contype = 'f'
        AND c.conname = cname
    ) THEN
      -- Clear any dangling country_id values that don't match public.countries(id)
      EXECUTE format(
        'UPDATE public.%I SET country_id = NULL WHERE country_id IS NOT NULL AND country_id NOT IN (SELECT id FROM public.countries)',
        tbl
      );
      EXECUTE format(
        'ALTER TABLE public.%I ADD CONSTRAINT %I FOREIGN KEY (country_id) REFERENCES public.countries(id) ON DELETE SET NULL',
        tbl,
        cname
      );
    END IF;
  END LOOP;
END $$;

-- 3. Create / update storage buckets ('yaracheck' and 'reports') and storage policies
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('yaracheck', 'yaracheck', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']),
  ('reports',   'reports',   true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read yaracheck bucket" ON storage.objects;
DROP POLICY IF EXISTS "Public upload yaracheck bucket" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated update yaracheck bucket" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated delete yaracheck bucket" ON storage.objects;

CREATE POLICY "Public read yaracheck bucket" ON storage.objects
  FOR SELECT USING (bucket_id = 'yaracheck');

CREATE POLICY "Public upload yaracheck bucket" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'yaracheck');

CREATE POLICY "Authenticated update yaracheck bucket" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'yaracheck');

CREATE POLICY "Authenticated delete yaracheck bucket" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'yaracheck');

DROP POLICY IF EXISTS "Anyone can view reports bucket" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload to reports bucket" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can update reports bucket" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can delete from reports bucket" ON storage.objects;

CREATE POLICY "Anyone can view reports bucket" ON storage.objects
  FOR SELECT USING (bucket_id = 'reports');

CREATE POLICY "Anyone can upload to reports bucket" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'reports');

CREATE POLICY "Anyone can update reports bucket" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'reports');

CREATE POLICY "Anyone can delete from reports bucket" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'reports');

-- 4. Non-recursive SECURITY DEFINER admin helper functions
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role IN ('admin', 'super_admin')
      AND COALESCE(is_active, true) = true
  );
$$;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'super_admin'
      AND COALESCE(is_active, true) = true
  );
$$;

GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_super_admin() TO anon, authenticated;

-- 5. Tighten RLS on sensitive tables (removing wide-open anon policies & fixing recursion)
DO $$
DECLARE
  tbl text;
  pol record;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'profiles',
    'audit_logs',
    'company_assets',
    'financial_records',
    'roi_distributions',
    'roi_withdrawal_requests',
    'support_tickets',
    'transactions'
  ]
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', tbl);
    FOR pol IN
      SELECT policyname
      FROM pg_policies
      WHERE schemaname = 'public' AND tablename = tbl
    LOOP
      EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', pol.policyname, tbl);
    END LOOP;
  END LOOP;
END $$;

-- profiles
CREATE POLICY "profiles_select_own_or_admin" ON public.profiles
  FOR SELECT TO authenticated
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "profiles_insert_own_or_super_admin" ON public.profiles
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = id OR public.is_super_admin());

CREATE POLICY "profiles_update_own_or_super_admin" ON public.profiles
  FOR UPDATE TO authenticated
  USING (auth.uid() = id OR public.is_super_admin())
  WITH CHECK (auth.uid() = id OR public.is_super_admin());

CREATE POLICY "profiles_delete_super_admin" ON public.profiles
  FOR DELETE TO authenticated
  USING (public.is_super_admin());

-- audit_logs
CREATE POLICY "audit_logs_admin_select" ON public.audit_logs
  FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "audit_logs_admin_insert" ON public.audit_logs
  FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

-- company_assets
CREATE POLICY "company_assets_admin_all" ON public.company_assets
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- financial_records
CREATE POLICY "financial_records_admin_all" ON public.financial_records
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- roi_distributions
CREATE POLICY "roi_distributions_select_owner_or_admin" ON public.roi_distributions
  FOR SELECT TO authenticated
  USING (shareholder_id = auth.uid() OR public.is_admin());

CREATE POLICY "roi_distributions_admin_write" ON public.roi_distributions
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- roi_withdrawal_requests
CREATE POLICY "roi_withdrawals_select_owner_or_admin" ON public.roi_withdrawal_requests
  FOR SELECT TO authenticated
  USING (shareholder_id = auth.uid() OR public.is_admin());

CREATE POLICY "roi_withdrawals_insert_owner_or_admin" ON public.roi_withdrawal_requests
  FOR INSERT TO authenticated
  WITH CHECK (shareholder_id = auth.uid() OR public.is_admin());

CREATE POLICY "roi_withdrawals_admin_update_delete" ON public.roi_withdrawal_requests
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "roi_withdrawals_admin_delete" ON public.roi_withdrawal_requests
  FOR DELETE TO authenticated
  USING (public.is_admin());

-- support_tickets (public can submit; owner or admin can view; admin manages)
CREATE POLICY "support_tickets_insert_any" ON public.support_tickets
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "support_tickets_select_owner_or_admin" ON public.support_tickets
  FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_admin());

CREATE POLICY "support_tickets_admin_update" ON public.support_tickets
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "support_tickets_admin_delete" ON public.support_tickets
  FOR DELETE TO authenticated
  USING (public.is_admin());

-- transactions (public/auth can create during checkout; owner or admin can read)
CREATE POLICY "transactions_insert_any" ON public.transactions
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "transactions_select_owner_or_admin" ON public.transactions
  FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_admin());

CREATE POLICY "transactions_admin_update" ON public.transactions
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "transactions_admin_delete" ON public.transactions
  FOR DELETE TO authenticated
  USING (public.is_admin());

-- 6. Reload PostgREST schema cache
NOTIFY pgrst, 'reload schema';
