ALTER TABLE public.contact_submissions
  ADD COLUMN whatsapp text NOT NULL DEFAULT '',
  ADD COLUMN email text NOT NULL DEFAULT '',
  ADD COLUMN contact_preference text NOT NULL DEFAULT 'whatsapp';