# 🚀 GET YOUR LIVE CTF PLATFORM LINK

## ✅ A Command Window Just Opened!

Look for the **blue command window** that just opened.

### All You Need to Do:

1. **Press ENTER** when it says "Press ENTER to run Step 1"
   - Your browser will open - just click to login to Vercel (free account)

2. **Press ENTER** again for Step 2
   - Your site will deploy (takes 2-3 minutes)

3. **Done!** Your link will appear and auto-open in your browser!

---

## Alternative: Manual 3 Commands

If you prefer, open PowerShell and run:

```powershell
cd C:\Users\Keyvano\ctf-platform

# Step 1: Login (browser opens - just auth)
vercel login

# Step 2: Deploy
vercel --prod --yes

# Step 3: Add database & redeploy
"https://qmekewhizoxoghewllcw.supabase.co" | vercel env add NEXT_PUBLIC_SUPABASE_URL production --yes
(Get-Content .env.local | Select-String "NEXT_PUBLIC_SUPABASE_ANON_KEY=").ToString().Split('=')[1] | vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production --yes
vercel --prod --yes
```

---

## What You'll Get

After completing the steps, you'll receive a URL like:

```
https://ctf-platform-xxxxx.vercel.app
```

**This is your live CTF platform accessible worldwide!** 🌍

---

## Features That Will Be Live

✅ User registration & login  
✅ Challenge viewing (with new detail modal!)  
✅ Flag submission system  
✅ Hints with penalties  
✅ Real-time leaderboard  
✅ Admin panel  
✅ File downloads  
✅ Dark theme  
✅ Mobile responsive  
✅ Automatic HTTPS  
✅ Global CDN

---

## Need Your Link Later?

After deployment, your link will be saved in:
- `YOUR_LIVE_LINK.txt`
- Or run: `vercel ls` to see all deployments

---

## Quick Start After Deployment

1. Visit your live URL
2. Go to `/register` to create first account
3. Login as admin: admin@gmail.com (if already in database)
4. Start adding challenges!

---

**🎉 Your CTF platform will be live in just a few minutes!**

Just follow the prompts in the command window that opened!
