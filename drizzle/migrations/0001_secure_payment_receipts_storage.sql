CREATE POLICY "Deny public receipt reads"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'payment-receipts' AND false);

CREATE POLICY "Deny public receipt inserts"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'payment-receipts' AND false);

CREATE POLICY "Deny public receipt updates"
ON storage.objects FOR UPDATE
TO anon, authenticated
USING (bucket_id = 'payment-receipts' AND false)
WITH CHECK (bucket_id = 'payment-receipts' AND false);

CREATE POLICY "Deny public receipt deletes"
ON storage.objects FOR DELETE
TO anon, authenticated
USING (bucket_id = 'payment-receipts' AND false);