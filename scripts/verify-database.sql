-- Database Verification Script
-- Run this to verify everything is configured correctly

-- 1. Check admin user exists
SELECT 'Admin User Check' as check_name, 
  CASE 
    WHEN EXISTS (SELECT 1 FROM users WHERE role = 'admin') 
    THEN '✅ PASS - Admin user exists'
    ELSE '❌ FAIL - No admin user found'
  END as result;

-- 2. Check storage bucket exists
SELECT 'Storage Bucket Check' as check_name,
  CASE 
    WHEN EXISTS (SELECT 1 FROM storage.buckets WHERE name = 'challenge-attachments')
    THEN '✅ PASS - Bucket exists'
    ELSE '❌ FAIL - Bucket not found'
  END as result;

-- 3. Check category constraint
SELECT 'Category Constraint Check' as check_name,
  CASE 
    WHEN pg_get_constraintdef(oid) LIKE '%binary%' 
    AND pg_get_constraintdef(oid) LIKE '%forensics%'
    AND pg_get_constraintdef(oid) LIKE '%osint%'
    THEN '✅ PASS - All categories allowed'
    ELSE '❌ FAIL - Categories need update'
  END as result
FROM pg_constraint
WHERE conrelid = 'public.challenges'::regclass
AND conname = 'challenges_category_check';

-- 4. Check difficulty constraint
SELECT 'Difficulty Constraint Check' as check_name,
  CASE 
    WHEN pg_get_constraintdef(oid) LIKE '%insane%'
    THEN '✅ PASS - All difficulties allowed'
    ELSE '❌ FAIL - Missing insane difficulty'
  END as result
FROM pg_constraint
WHERE conrelid = 'public.challenges'::regclass
AND conname = 'challenges_difficulty_check';

-- 5. Check storage policies
SELECT 'Storage Policies Check' as check_name,
  CASE 
    WHEN COUNT(*) >= 3 THEN '✅ PASS - Policies configured'
    ELSE '❌ FAIL - Policies missing'
  END as result
FROM pg_policies
WHERE schemaname = 'storage'
AND tablename = 'objects';

-- 6. List all allowed categories
SELECT 'Allowed Categories:' as info,
  UNNEST(ARRAY['web', 'binary', 'crypto', 'reverse', 'forensics', 'osint', 'misc']) as category;

-- 7. List all allowed difficulties  
SELECT 'Allowed Difficulties:' as info,
  UNNEST(ARRAY['easy', 'medium', 'hard', 'insane']) as difficulty;

-- 8. Show current admin users
SELECT 'Current Admin Users' as info,
  email,
  username,
  role,
  created_at
FROM users
WHERE role = 'admin';

-- 9. Show existing challenges count
SELECT 'Total Challenges' as info,
  COUNT(*) as count,
  COUNT(*) FILTER (WHERE is_active = true) as active,
  COUNT(*) FILTER (WHERE is_active = false) as inactive
FROM challenges;

-- 10. Show storage usage
SELECT 'Storage Info' as info,
  name as bucket_name,
  public,
  file_size_limit / 1024 / 1024 as max_size_mb,
  array_length(allowed_mime_types, 1) as allowed_types_count
FROM storage.buckets
WHERE name = 'challenge-attachments';
