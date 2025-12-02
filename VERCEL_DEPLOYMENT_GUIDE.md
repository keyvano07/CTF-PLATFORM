# 🚀 Vercel Deployment Guide - CTF Platform

## ✅ What's Been Prepared

1. ✅ Git repository initialized
2. ✅ Initial commit created
3. ✅ Vercel CLI installed
4. ✅ Project ready for deployment
5. ✅ Sensitive files excluded from git

## 🔐 Step 1: Login to Vercel

Run this command in your terminal:

```bash
vercel login
```

This will:
- Open your browser
- Ask you to login/signup to Vercel
- Authenticate the CLI

**OR** use email verification:
```bash
vercel login --email your-email@example.com
```

## 🚀 Step 2: Deploy to Vercel

After logging in, run:

```bash
cd C:\Users\Keyvano\ctf-platform
vercel --prod
```

The CLI will ask you some questions:

### Questions You'll See:

1. **Set up and deploy "C:\Users\Keyvano\ctf-platform"?**
   - Answer: `Y` (Yes)

2. **Which scope do you want to deploy to?**
   - Choose your account/team

3. **Link to existing project?**
   - Answer: `N` (No, create new project)

4. **What's your project's name?**
   - Suggestion: `ctf-platform` or `ctf-ubig`
   - Press Enter to accept or type your own name

5. **In which directory is your code located?**
   - Answer: `./` (default, press Enter)

6. **Want to override the settings?**
   - Answer: `N` (No)

Then Vercel will:
- ✅ Upload your files
- ✅ Build your project
- ✅ Deploy to production
- ✅ Give you a live URL!

## ⚠️ Step 3: Add Environment Variables

**IMPORTANT:** After deployment, you must add your Supabase credentials!

### Via Vercel Dashboard:

1. Go to https://vercel.com/dashboard
2. Select your project
3. Click **Settings** → **Environment Variables**
4. Add these variables:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://qmekewhizoxoghewllcw.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your anon key from `.env.local` |

### Via CLI (Alternative):

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
# Paste: https://qmekewhizoxoghewllcw.supabase.co

vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
# Paste your anon key from .env.local
```

After adding variables, redeploy:
```bash
vercel --prod
```

## 🌐 Your Live URL

After deployment, you'll get a URL like:
```
https://ctf-platform-xxx.vercel.app
```

This is your live CTF platform! 🎉

## 📋 Quick Command Reference

```bash
# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# Deploy to preview (testing)
vercel

# Check deployment status
vercel ls

# View logs
vercel logs

# Add environment variable
vercel env add VARIABLE_NAME

# Pull environment variables to local
vercel env pull
```

## 🔄 Redeployment After Changes

After making code changes:

```bash
# Stage changes
git add .

# Commit changes
git commit -m "Your update message"

# Deploy to Vercel
vercel --prod
```

## 🎯 Vercel Deployment Features

Your deployment includes:

✅ **Automatic SSL** - HTTPS enabled
✅ **Global CDN** - Fast worldwide
✅ **Zero Config** - Next.js detected automatically
✅ **Preview Deployments** - Test before production
✅ **Analytics** - Built-in performance tracking
✅ **Custom Domain** - Can add your own domain

## 🔧 Troubleshooting

### Build Failed?
- Check Vercel build logs in dashboard
- Verify all dependencies in package.json
- Ensure no TypeScript errors

### Site Not Working?
1. Check environment variables are set
2. Verify Supabase URL and key are correct
3. Check Vercel function logs

### Need to Update Environment Variables?
1. Dashboard → Settings → Environment Variables
2. Update values
3. Redeploy: `vercel --prod`

## 🔗 Useful Links

- **Vercel Dashboard:** https://vercel.com/dashboard
- **Vercel Docs:** https://vercel.com/docs
- **Deploy Logs:** Check in dashboard under Deployments
- **Domain Settings:** Dashboard → Settings → Domains

## 🎨 Vercel Dashboard Features

After deployment, in your dashboard you can:

- 📊 View analytics and performance
- 🌍 Add custom domains
- 🔧 Manage environment variables
- 📝 View deployment logs
- 🔄 Rollback to previous versions
- ⚙️ Configure build settings
- 🔐 Manage team access

## ✅ Deployment Checklist

- [ ] Logged in to Vercel (`vercel login`)
- [ ] Deployed project (`vercel --prod`)
- [ ] Added SUPABASE_URL environment variable
- [ ] Added SUPABASE_ANON_KEY environment variable
- [ ] Redeployed after adding env vars
- [ ] Tested live URL
- [ ] Verified login works
- [ ] Checked challenge viewing
- [ ] Confirmed admin panel access

## 🚨 Security Notes

### ✅ Safe to Commit:
- Source code
- Configuration files
- Documentation
- Public assets

### ❌ Never Commit:
- `.env.local` file
- Supabase service role key
- Database passwords
- API secrets

### Vercel Security:
- Environment variables are encrypted
- Only accessible during build/runtime
- Not visible in public repos
- Team members can be restricted

## 🎉 After Deployment

Your CTF Platform will be live at:
```
https://your-project-name.vercel.app
```

Features working:
✅ User registration & login
✅ Challenge viewing with detail modal
✅ Flag submission
✅ Hints system
✅ Leaderboard
✅ Admin panel
✅ File downloads

## 📱 Next Steps

1. **Test Your Live Site**
   - Visit your Vercel URL
   - Try logging in
   - Test all features

2. **Share With Users**
   - Share the Vercel URL
   - Users can register and participate

3. **Add Custom Domain** (Optional)
   - Dashboard → Settings → Domains
   - Add your domain (e.g., ctf.yourdomain.com)
   - Update DNS settings
   - Free SSL included!

4. **Monitor Performance**
   - Check Vercel Analytics
   - View deployment logs
   - Monitor errors

## 🆘 Need Help?

If you encounter issues:

1. **Check build logs** - Vercel Dashboard → Deployments → [Latest] → Build Logs
2. **Check function logs** - Dashboard → Logs
3. **Verify environment variables** - Dashboard → Settings → Environment Variables
4. **Test locally first** - Make sure `npm run build` works locally

---

## 🚀 Ready to Deploy?

Run these commands:

```bash
# 1. Login to Vercel
vercel login

# 2. Deploy to production
cd C:\Users\Keyvano\ctf-platform
vercel --prod

# 3. Follow the prompts
# 4. Add environment variables in dashboard
# 5. Redeploy if needed
```

**Your CTF Platform will be live in minutes!** 🎉

---

**Created:** Just now
**Status:** Ready for deployment
**Next:** Login to Vercel and deploy!
