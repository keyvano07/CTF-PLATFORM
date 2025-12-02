-- Setup Storage Bucket Policies for Challenge Attachments
-- Run this in Supabase SQL Editor to configure proper permissions

-- 1. Ensure bucket exists (it should already exist)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'challenge-attachments',
  'challenge-attachments',
  true,
  52428800, -- 50 MB
  ARRAY[
    'text/plain',
    'text/html',
    'text/css',
    'text/javascript',
    'application/pdf',
    'application/zip',
    'application/x-zip-compressed',
    'application/x-rar-compressed',
    'application/x-7z-compressed',
    'application/gzip',
    'application/x-tar',
    'application/octet-stream',
    'application/x-executable',
    'application/x-elf',
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/webp',
    'application/json',
    'application/x-pcap',
    'application/vnd.tcpdump.pcap'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 52428800,
  allowed_mime_types = ARRAY[
    'text/plain',
    'text/html',
    'text/css',
    'text/javascript',
    'application/pdf',
    'application/zip',
    'application/x-zip-compressed',
    'application/x-rar-compressed',
    'application/x-7z-compressed',
    'application/gzip',
    'application/x-tar',
    'application/octet-stream',
    'application/x-executable',
    'application/x-elf',
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/webp',
    'application/json',
    'application/x-pcap',
    'application/vnd.tcpdump.pcap'
  ];

-- 2. Drop existing policies if they exist
DROP POLICY IF EXISTS "Public read access" ON storage.objects;
DROP POLICY IF EXISTS "Admin insert access" ON storage.objects;
DROP POLICY IF EXISTS "Admin update access" ON storage.objects;
DROP POLICY IF EXISTS "Admin delete access" ON storage.objects;

-- 3. Create policy for public read access (anyone can download challenge files)
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
USING (bucket_id = 'challenge-attachments');

-- 4. Create policy for admin insert (only admins can upload)
CREATE POLICY "Admin insert access"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'challenge-attachments' 
  AND auth.uid() IN (
    SELECT id FROM users WHERE role = 'admin'
  )
);

-- 5. Create policy for admin update (only admins can update)
CREATE POLICY "Admin update access"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'challenge-attachments' 
  AND auth.uid() IN (
    SELECT id FROM users WHERE role = 'admin'
  )
);

-- 6. Create policy for admin delete (only admins can delete)
CREATE POLICY "Admin delete access"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'challenge-attachments' 
  AND auth.uid() IN (
    SELECT id FROM users WHERE role = 'admin'
  )
);

-- Verification queries
SELECT * FROM storage.buckets WHERE name = 'challenge-attachments';
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'objects' 
AND policyname LIKE '%access%';
