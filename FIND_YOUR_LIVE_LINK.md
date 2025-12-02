# 🔗 How to Find Your Live CTF Platform Link

## After Deployment Completes...

### Method 1: Vercel Dashboard (Easiest)

1. Go to: **https://vercel.com/dashboard**
2. Click on your project: **"ctf-platform"**
3. You'll see a big **"Visit"** button with your URL
4. Or look for the **"Domains"** section

**Your URL format:**
```
https://ctf-platform-[random-id].vercel.app
```

---

### Method 2: Deployment Success Page

After Vercel finishes deploying:
- A success page appears
- Shows your live URL prominently
- Click to visit instantly

---

### Method 3: Command Line

Open PowerShell in your project folder:

```powershell
cd C:\Users\Keyvano\ctf-platform
vercel ls
```

This lists all your deployments with URLs.

---

### Method 4: GitHub

If you connected via GitHub:
1. Go to your GitHub repository
2. Look for **"Environments"** on the right side
3. Click **"Production"**
4. See your Vercel deployment URL

---

## 🎯 What Your Live Link Will Look Like

### Default Vercel URL:
```
https://ctf-platform-abc123xyz.vercel.app
```

### Example URLs:
```
https://ctf-platform-keyvano.vercel.app
https://ctf-ubig.vercel.app
https://my-ctf-2024.vercel.app
```

---

## 📋 Important URLs on Your Site

Once you have your base URL, here are the key pages:

### For Participants:
```
https://your-url.vercel.app/                    → Home
https://your-url.vercel.app/register            → Registration
https://your-url.vercel.app/login               → Login
https://your-url.vercel.app/dashboard           → Dashboard
https://your-url.vercel.app/dashboard/leaderboard → Leaderboard
```

### For Admins:
```
https://your-url.vercel.app/admin               → Admin Dashboard
https://your-url.vercel.app/admin/challenges    → Manage Challenges
https://your-url.vercel.app/admin/submissions   → View Submissions
https://your-url.vercel.app/admin/users         → Manage Users
https://your-url.vercel.app/admin/security      → Security Monitor
```

---

## ✅ Testing Your Live Site

After getting your URL, test these:

### 1. Homepage Loads
- Visit: `https://your-url.vercel.app/`
- Should see login/register options

### 2. Registration Works
- Go to: `/register`
- Create a test account
- Verify email if required

### 3. Login Works
- Go to: `/login`
- Login with test account
- Dashboard should load

### 4. Challenges Display
- Click on a challenge card
- Detail modal should open
- All styling should work

### 5. Admin Access (if you set up admin user)
- Login as admin
- Go to: `/admin`
- Admin dashboard should load

---

## 🌍 Sharing Your Platform

### For Your Competition:

**Main Link:**
```
🚩 CTF Platform: https://your-url.vercel.app
📝 Register: https://your-url.vercel.app/register
🏆 Leaderboard: https://your-url.vercel.app/dashboard/leaderboard
```

### For Your Team:

**Admin Access:**
```
👨‍💼 Admin Panel: https://your-url.vercel.app/admin
Login with your admin credentials
```

---

## 📊 Vercel Dashboard - Where to Find Everything

### Deployments Tab
- See all deployments
- Each has a unique URL
- Latest deployment is your live site

### Settings → Domains
- Your default Vercel domain
- Add custom domains here
- See all active domains

### Settings → Environment Variables
- Verify your Supabase credentials are set
- If site isn't working, check here first

---

## 🔄 If You Want a Better URL

### Option 1: Rename Vercel Project
1. Dashboard → Settings → General
2. Change project name
3. URL becomes: `https://new-name.vercel.app`

### Option 2: Add Custom Domain
1. Buy domain (e.g., ctf.yourdomain.com)
2. Dashboard → Settings → Domains
3. Add domain
4. Update DNS records
5. Free SSL included!

---

## 🆘 Can't Find Your URL?

### Check These Places:

1. **Vercel Email**
   - Check your email inbox
   - Vercel sends deployment success emails
   - Includes your URL

2. **Browser History**
   - The script opened your site
   - Check recent browser history

3. **Vercel CLI**
   ```bash
   vercel ls
   ```
   Shows all deployments

4. **GitHub Repo**
   - Check "Environments" section
   - Shows Vercel deployments

---

## 💾 Save Your URL

Once you find it, save it:

### Create Bookmark
- Bookmark in browser
- Folder: "My CTF Platform"

### Save to File
```powershell
echo "https://your-url.vercel.app" > MY_LIVE_URL.txt
```

### Share in Discord/Slack
Post it where your team can find it!

---

## 🎉 Your Platform is Live!

Once you have your URL:

✅ **Accessible worldwide** - Anyone can visit  
✅ **Fast loading** - Global CDN  
✅ **Secure** - Automatic HTTPS  
✅ **Always on** - 99.99% uptime  
✅ **Auto-updating** - Push to GitHub = deployed  

---

## 📱 Next Steps After Getting Your Link

1. ✅ **Test all features** - Make sure everything works
2. ✅ **Create admin user** - Set up your first admin
3. ✅ **Add challenges** - Create your CTF challenges
4. ✅ **Customize settings** - Configure competition settings
5. ✅ **Share with participants** - Send out registration links
6. ✅ **Start your CTF!** - Let the games begin! 🚩

---

## 🔗 Quick Reference

| What | Where |
|------|-------|
| Live Site | Vercel Dashboard → Visit button |
| All URLs | `vercel ls` command |
| Custom Domain | Dashboard → Settings → Domains |
| Deployment Status | Dashboard → Deployments tab |
| Environment Vars | Dashboard → Settings → Environment Variables |
| Analytics | Dashboard → Analytics tab |
| Build Logs | Dashboard → Deployments → [Latest] → Build Logs |

---

**Your CTF Platform is deployed and ready for action!** 🚀

Find your URL using any of the methods above and start your competition!
