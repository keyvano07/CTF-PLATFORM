# Admin Scripts

This directory contains utility scripts for managing your CTF platform.

## Setup (Important!)

These scripts need elevated permissions to modify user roles. Add your Supabase Service Role Key to `.env.local`:

1. Go to https://supabase.com/dashboard
2. Select your project
3. Click **Settings** → **API**
4. Copy the **service_role** key (NOT the anon key)
5. Add to `.env.local`:
   ```
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
   ```

⚠️ **Important**: Keep this key secret! Never commit it to Git or share it publicly.

## Make Admin Script

Promotes existing users to admin role so they can access the admin dashboard and create challenges.

### Prerequisites

1. User must be registered in the platform first
2. Node.js must be installed  
3. Run `npm install` if you haven't already
4. Add `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` (see Setup above)

### Usage

#### Step 1: List all users
```bash
node scripts/list-users.js
```
This will show all registered users and their current roles.

#### Step 2: Promote a user to admin
```bash
node scripts/make-admin.js <user-email>
```

### Example

```bash
# First, see who's registered
node scripts/list-users.js

# Then promote a user
node scripts/make-admin.js admin@example.com
```

### What it does

1. Finds the user by email in the database
2. Updates their role from 'user' to 'admin'
3. Displays confirmation message

### After running

The user can now:
- Access `/admin` dashboard
- Create and manage CTF challenges
- View submissions and user data
- Configure competition settings

### Troubleshooting

**Error: User not found**
- Make sure the user has registered through the `/register` page first
- Check that the email is spelled correctly

**Error: Supabase credentials not found**
- Ensure `.env.local` file exists in the project root
- Verify it contains `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

**User is already an admin**
- The script detected the user already has admin privileges
- No further action needed
