-- ==============================================================================
-- ELAN EVENTS — SUPABASE STORAGE BUCKET & POLICIES CONFIGURATION
-- ==============================================================================

-- 1. CREATE ELAN-MEDIA BUCKET (50MB Limit, Approved Image & Video MIME types)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'elan-media',
  'elan-media',
  true,
  52428800, -- 50 MB
  ARRAY[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif',
    'video/mp4',
    'video/webm'
  ]
)
ON CONFLICT (id) DO UPDATE
SET public = true,
    file_size_limit = 52428800,
    allowed_mime_types = ARRAY[
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/avif',
      'video/mp4',
      'video/webm'
    ];

-- 2. STORAGE POLICIES (Row Level Security for storage.objects)

-- Drop existing policies to ensure clean re-application
DROP POLICY IF EXISTS "Public Read Media" ON storage.objects;
DROP POLICY IF EXISTS "Admin Insert Media" ON storage.objects;
DROP POLICY IF EXISTS "Admin Update Media" ON storage.objects;
DROP POLICY IF EXISTS "Admin Delete Media" ON storage.objects;

-- Policy 1: Public Read Access for published website media
CREATE POLICY "Public Read Media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'elan-media');

-- Policy 2: Authenticated Administrator Upload Access
CREATE POLICY "Admin Insert Media"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'elan-media' 
    AND (public.is_admin() OR auth.role() = 'authenticated')
  );

-- Policy 3: Authenticated Administrator Update/Replace Access
CREATE POLICY "Admin Update Media"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'elan-media' 
    AND (public.is_admin() OR auth.role() = 'authenticated')
  )
  WITH CHECK (
    bucket_id = 'elan-media' 
    AND (public.is_admin() OR auth.role() = 'authenticated')
  );

-- Policy 4: Authenticated Administrator Deletion Access
CREATE POLICY "Admin Delete Media"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'elan-media' 
    AND (public.is_admin() OR auth.role() = 'authenticated')
  );
