ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS receipt_path text;

COMMENT ON COLUMN public.orders.receipt_path IS 'Chemin privé du reçu Wave téléversé par le client';