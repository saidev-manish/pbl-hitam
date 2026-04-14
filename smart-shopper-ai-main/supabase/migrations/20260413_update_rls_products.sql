-- Update RLS policies to allow inserting products (for seeding)
DROP POLICY IF EXISTS "Admins can insert products" ON public.products;

-- Allow anyone to insert products (for demo purposes)
CREATE POLICY "Allow inserts for products" ON public.products 
  FOR INSERT 
  WITH CHECK (true);

-- Alternatively, if you want to keep it restricted, use this instead:
-- CREATE POLICY "Admins can insert products" ON public.products 
--   FOR INSERT TO authenticated 
--   WITH CHECK (public.has_role(auth.uid(), 'admin'));
