# 🚀 Deploy Your CTF Platform NOW - 3 Simple Steps

## Just Run These 3 Commands:

Open PowerShell in this directory and run:

### Step 1: Login (opens browser - just click to auth)
```powershell
vercel login
```

### Step 2: Deploy
```powershell
vercel --prod --yes
```

### Step 3: Add Environment Variables & Redeploy
```powershell
# Add Supabase URL
"https://qmekewhizoxoghewllcw.supabase.co" | vercel env add NEXT_PUBLIC_SUPABASE_URL production

# Add Supabase Key (copy from .env.local)
Get-Content .env.local | Select-String "NEXT_PUBLIC_SUPABASE_ANON_KEY=" | ForEach-Object { $_.ToString().Split('=')[1] } | vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production

# Redeploy with variables
vercel --prod --yes
```

## That's It!

After step 3, you'll get your live URL:
```
https://your-project.vercel.app
```

---

## Alternative: Use the Script

Or simply run:
```powershell
.\EASY_DEPLOY.bat
```

And follow the prompts!
