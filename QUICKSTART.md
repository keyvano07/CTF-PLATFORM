# Quick Start Guide

## 🚀 Start the Application

### Option 1: Double-click START.bat
Simply double-click the `START.bat` file in the project folder.

### Option 2: Command Line
```bash
cd C:\Users\Keyvano\ctf-platform
npm run dev
```

The application will start at: **http://localhost:3000**

## 📝 First Steps

### 1. Register an Account
- Go to http://localhost:3000
- Click "Register here"
- Fill in your details
- Choose Individual or Team registration

### 2. Test User Login
You can create a test account or use your registered account.

### 3. Make Yourself Admin (IMPORTANT)
To access the admin panel, update your user role in Supabase:

1. Go to https://supabase.com/dashboard
2. Select your CTF-UBIG project
3. Go to Table Editor → `users`
4. Find your user (by email)
5. Change `role` from `user` to `admin`
6. Refresh the CTF platform page
7. You'll now see the "Admin" link in the navigation

### 4. Create Your First Challenge (Admin Only)
1. Login as admin
2. Click "Admin" in the top menu
3. Go to "Challenges" → "New Challenge"
4. Fill in the challenge details:
   - Title: "First Challenge"
   - Description: "This is a test challenge"
   - Category: "Web" (or any category)
   - Difficulty: "easy"
   - Points: 100
   - Flag: `flag{hello_world}`
5. Click "Create" (or "Save")

### 5. Test Flag Submission
1. Go back to Dashboard (user view)
2. Find your challenge
3. Click "Submit Flag"
4. Enter: `flag{hello_world}`
5. You should see success and earn 100 points!

## 🎯 Quick Reference

### User Features
- **Dashboard**: View and solve challenges
- **Leaderboard**: See rankings
- **Profile**: View your stats
- **Teams**: Create/join teams (during registration)

### Admin Features
- **Dashboard**: Platform overview
- **Challenges**: Create/edit/delete challenges
- **Submissions**: Monitor all submissions
- **Users**: Manage user accounts
- **Security**: Monitor suspicious activity
- **Settings**: Configure competition

## 🔧 Troubleshooting

### Port Already in Use
If port 3000 is occupied:
```bash
npm run dev -- -p 3001
```
Then access at http://localhost:3001

### Database Connection Issues
1. Check your `.env.local` file
2. Verify Supabase project is active
3. Check internet connection

### Admin Panel Not Showing
Make sure you've updated your user role to 'admin' in Supabase.

## 📚 Need Help?
Check the main README.md for detailed documentation.

Happy Hacking! 🚩
