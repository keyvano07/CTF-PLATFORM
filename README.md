# CTF Platform - Comprehensive Capture The Flag Web Application

A modern, feature-rich CTF (Capture The Flag) platform built with Next.js 15, TypeScript, Tailwind CSS, and Supabase.

## 🚀 Features

### For Participants
- ✅ **User Registration & Authentication**
  - Individual registration
  - Team-based registration (create or join teams)
  - Secure authentication with Supabase Auth
  
- ✅ **Interactive Challenge Board**
  - Challenges organized by categories (Web, Crypto, Forensics, etc.)
  - Difficulty levels (Easy, Medium, Hard, Insane)
  - Advanced filtering and search
  - Real-time progress tracking
  
- ✅ **Flag Submission System**
  - Format validation (flag{...})
  - Rate limiting (5 attempts per minute)
  - Anti-brute-force protection
  - Instant feedback on submissions
  
- ✅ **Multi-Level Hints System**
  - Progressive hint reveal with point penalties
  - Track revealed hints per user
  - Automatic penalty application
  
- ✅ **Real-time Leaderboard**
  - Live ranking updates
  - Team and individual scores
  - Last solve timestamp tracking
  - Scoreboard freeze capability
  
- ✅ **User Dashboard**
  - Personal statistics
  - Solved challenges tracker
  - Achievement badges
  - Progress analytics

### For Administrators
- ✅ **Comprehensive Admin Dashboard**
  - Platform overview with key metrics
  - Recent activity monitoring
  - Quick action buttons
  
- ✅ **Challenge Management (CRUD)**
  - Create, edit, and delete challenges
  - Multi-category support
  - File attachment management
  - Active/inactive challenge toggle
  
- ✅ **Submission Logs**
  - Real-time submission monitoring
  - Filter by correct/incorrect
  - Export to CSV
  - User activity tracking
  
- ✅ **User Management**
  - View all registered users
  - Track user progress
  - Manage user status
  
- ✅ **Security & Monitoring**
  - Brute force detection
  - Suspicious activity alerts
  - Rate limiting monitoring
  - IP blacklist management (UI ready)
  
- ✅ **Competition Settings**
  - Configure start/end times
  - Scoreboard freeze timing
  - Team size limits
  - Dynamic/static scoring options

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Authentication, Real-time)
- **UI Components**: Lucide React Icons
- **State Management**: React Hooks
- **Date Handling**: date-fns
- **Notifications**: react-hot-toast

## 📋 Prerequisites

- Node.js 18+ installed
- Supabase account and project (CTF-UBIG database)
- Git (optional)

## 🔧 Installation & Setup

### 1. Navigate to the project directory
```bash
cd C:\Users\Keyvano\ctf-platform
```

### 2. Environment Configuration
The `.env.local` file is already configured with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://qmekewhizoxoghewllcw.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 3. Install dependencies (Already done)
```bash
npm install
```

### 4. Run the development server
```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

## 🎯 Getting Started

### First-Time Setup

1. **Access the Application**
   - Open http://localhost:3000 in your browser

2. **Register an Account**
   - Click "Register" on the login page
   - Choose Individual or Team registration
   - For Team: Either create a new team or join with an invite code

3. **Access Admin Panel** (For administrators)
   - First, manually update a user's role to 'admin' in Supabase:
     ```sql
     UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
     ```
   - Login and navigate to `/admin`

### For Participants

1. **Browse Challenges**
   - View all available challenges on the dashboard
   - Filter by category, difficulty, or search
   - Click on a challenge to view details

2. **Submit Flags**
   - Click "Submit Flag" on any challenge
   - Enter the flag in format: `flag{your_answer}`
   - Receive instant feedback
   - Note: Rate limited to 5 attempts per minute

3. **Use Hints**
   - Click the hint icon on challenges
   - View available hints (with point penalties)
   - Reveal hints when needed (penalty applied automatically)

4. **Check Leaderboard**
   - Navigate to Leaderboard tab
   - See your ranking and points
   - Compare with other participants

### For Administrators

1. **Dashboard Overview**
   - Access at `/admin`
   - View platform statistics
   - Monitor recent submissions

2. **Create Challenges**
   - Go to "Challenges" → "New Challenge"
   - Fill in challenge details
   - Add hints (optional)
   - Set points and difficulty
   - Upload files (optional)

3. **Monitor Submissions**
   - View all submissions in real-time
   - Filter by correct/incorrect
   - Export data to CSV
   - Detect suspicious patterns

4. **Security Monitoring**
   - Access "Security" tab
   - View brute force attempts
   - Monitor suspicious activity
   - Manage blocked users/IPs

5. **Competition Settings**
   - Configure competition timing
   - Set scoreboard freeze time
   - Adjust team settings
   - Enable/disable features

## 📁 Project Structure

```
ctf-platform/
├── app/
│   ├── admin/              # Admin panel pages
│   │   ├── challenges/     # Challenge management
│   │   ├── submissions/    # Submission logs
│   │   ├── users/          # User management
│   │   ├── security/       # Security monitoring
│   │   └── settings/       # Competition settings
│   ├── dashboard/          # User dashboard
│   │   └── leaderboard/    # Leaderboard page
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   └── globals.css         # Global styles
├── components/
│   ├── admin/              # Admin-specific components
│   ├── ChallengeBoard.tsx  # Challenge board
│   ├── ChallengeCard.tsx   # Individual challenge card
│   ├── FlagSubmissionModal.tsx  # Flag submission UI
│   ├── HintsModal.tsx      # Hints system
│   ├── LeaderboardTable.tsx # Leaderboard display
│   ├── Navbar.tsx          # Main navigation
│   └── UserStats.tsx       # User statistics
├── lib/
│   ├── database.types.ts   # TypeScript types from Supabase
│   └── supabase/           # Supabase client configuration
├── .env.local              # Environment variables
├── package.json            # Dependencies
├── tailwind.config.ts      # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

## 🔐 Security Features

- **Authentication**: Supabase Auth with email/password
- **Rate Limiting**: 5 attempts per minute per challenge
- **Brute Force Detection**: Automatic detection of suspicious patterns
- **Flag Format Validation**: Enforced flag{...} format
- **RLS (Row Level Security)**: Enabled on database tables
- **Admin-Only Routes**: Protected admin panel access
- **Input Sanitization**: Prevents injection attacks
- **Session Management**: Secure cookie-based sessions

## 🎨 Customization

### Styling
- Modify `app/globals.css` for global styles
- Update `tailwind.config.ts` for theme customization
- Difficulty badge colors are in globals.css

### Branding
- Update site title in `app/layout.tsx`
- Change logo in navigation components
- Modify color scheme in Tailwind config

## 📊 Database Schema

The platform uses the following main tables:
- `users` - User accounts and roles
- `profiles` - Extended user information
- `challenges` - Challenge data
- `submissions` - Flag submissions
- `hints` - Challenge hints
- `hint_reveals` - Tracked hint reveals
- `teams` - Team information
- `team_members` - Team membership
- `leaderboard` - Materialized view for rankings

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy automatically

## 📝 TODO / Future Enhancements

- [ ] File upload for challenge attachments via Supabase Storage
- [ ] Real-time notifications with Supabase Realtime
- [ ] Challenge writeup submission system
- [ ] Team management dashboard
- [ ] Advanced analytics and charts
- [ ] Discord/Slack integration for notifications
- [ ] Email notifications
- [ ] Multi-factor authentication (2FA)
- [ ] IP blacklist implementation
- [ ] Dynamic scoring system
- [ ] Challenge categories customization UI

## 🐛 Known Issues

- None reported yet! Report issues as they arise.

## 📄 License

This project is created for educational purposes.

## 👥 Support

For issues or questions:
1. Check the documentation
2. Review Supabase logs for errors
3. Check browser console for client-side errors
4. Verify environment variables are correct

## 🎉 Credits

Built with:
- Next.js - React Framework
- Supabase - Backend as a Service
- Tailwind CSS - Utility-first CSS
- Lucide React - Beautiful icons
- TypeScript - Type safety

---

**Note**: Make sure your Supabase database has RLS policies configured correctly and all necessary tables are created as per the CTF-UBIG schema.

Happy Hacking! 🚩
