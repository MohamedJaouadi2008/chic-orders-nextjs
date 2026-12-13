-- Orders must only be created through public.create_order().
-- This prevents callers from bypassing price snapshots and stock validation.
DROP POLICY IF EXISTS "Public can create orders" ON public.orders;
REVOKE INSERT ON TABLE public.orders FROM anon, authenticated;
