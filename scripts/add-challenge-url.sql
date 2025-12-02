-- Add challenge_url field to challenges table
-- This allows challenges to have external links (for web challenges, cloud instances, etc.)

-- Add the column if it doesn't exist
ALTER TABLE challenges 
ADD COLUMN IF NOT EXISTS challenge_url TEXT;

-- Add a comment to document the field
COMMENT ON COLUMN challenges.challenge_url IS 'Optional external URL for challenges (e.g., web challenges, cloud instances)';

-- Verify the column was added
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'challenges' 
AND column_name = 'challenge_url';

-- Show sample of challenges table with new field
SELECT id, title, category, challenge_url, file_url
FROM challenges
LIMIT 5;
