-- Run this SQL in Supabase Dashboard → SQL Editor
-- to promote admin@gmail.com to admin role

UPDATE users 
SET role = 'admin' 
WHERE email = 'admin@gmail.com';

-- Verify the update
SELECT id, email, username, role, created_at 
FROM users 
WHERE email = 'admin@gmail.com';
