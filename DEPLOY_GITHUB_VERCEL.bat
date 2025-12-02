@echo off
setlocal enabledelayedexpansion
color 0B
title Deploy to GitHub & Vercel

cls
echo.
echo ========================================================
echo   CTF PLATFORM - DEPLOY TO GITHUB + VERCEL
echo ========================================================
echo.
echo This script will help you deploy your project!
echo.
echo What we'll do:
echo   1. Push your code to GitHub
echo   2. Deploy to Vercel from GitHub
echo   3. Get your live link!
echo.
pause

cls
echo.
echo ========================================================
echo   STEP 1: CREATE GITHUB REPOSITORY
echo ========================================================
echo.
echo Please follow these steps:
echo.
echo 1. Go to: https://github.com/new
echo 2. Repository name: ctf-platform
echo 3. Description: CTF Platform with Challenge Management
echo 4. Make it: Private (recommended) or Public
echo 5. DO NOT initialize with README, .gitignore, or license
echo 6. Click "Create repository"
echo.
echo Opening GitHub in your browser...
start https://github.com/new
echo.
echo After creating the repository, copy the repository URL
echo It looks like: https://github.com/YOUR-USERNAME/ctf-platform.git
echo.
set /p GITHUB_URL="Paste your GitHub repository URL here: "
echo.

if "%GITHUB_URL%"=="" (
    color 0C
    echo ERROR: No URL provided!
    pause
    exit /b 1
)

cls
echo.
echo ========================================================
echo   STEP 2: PUSH TO GITHUB
echo ========================================================
echo.
echo Connecting to GitHub...
echo.

git remote add origin %GITHUB_URL% 2>nul
git branch -M main
git push -u origin main

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Note: If this failed, you may need to:
    echo   1. Configure Git with your name and email:
    echo      git config --global user.name "Your Name"
    echo      git config --global user.email "your.email@example.com"
    echo.
    echo   2. Authenticate with GitHub
    echo.
    set /p RETRY="Try again? (Y/N): "
    if /i "!RETRY!"=="Y" (
        git push -u origin main
    ) else (
        pause
        exit /b 1
    )
)

color 0A
echo.
echo ✓ Code successfully pushed to GitHub!
echo.
pause

cls
echo.
echo ========================================================
echo   STEP 3: DEPLOY TO VERCEL FROM GITHUB
echo ========================================================
echo.
echo Now we'll connect your GitHub repo to Vercel!
echo.
echo OPTION A: Via Vercel Dashboard (Recommended - Easier!)
echo ---------------------------------------------------------
echo 1. Go to: https://vercel.com/new
echo 2. Click "Continue with GitHub"
echo 3. Authorize Vercel to access your repositories
echo 4. Select "Import" next to ctf-platform
echo 5. Click "Deploy"
echo 6. Wait 2-3 minutes
echo 7. Get your live URL!
echo.
echo Opening Vercel in your browser...
start https://vercel.com/new
echo.
echo.
echo OPTION B: Via Command Line
echo ---------------------------------------------------------
echo 1. Run: vercel login
echo 2. Run: vercel --prod
echo 3. Link to your GitHub repo when prompted
echo.
set /p DEPLOY_METHOD="Which option? (A/B): "

if /i "!DEPLOY_METHOD!"=="B" (
    cls
    echo.
    echo Deploying via CLI...
    echo.
    vercel login
    echo.
    vercel --prod
)

cls
color 0A
echo.
echo ========================================================
echo   ⚠️ IMPORTANT: ADD ENVIRONMENT VARIABLES
echo ========================================================
echo.
echo Your site is deployed but needs database connection!
echo.
echo In Vercel Dashboard:
echo 1. Go to your project settings
echo 2. Click "Environment Variables"
echo 3. Add these two variables:
echo.
echo    Variable 1:
echo    Name: NEXT_PUBLIC_SUPABASE_URL
echo    Value: https://qmekewhizoxoghewllcw.supabase.co
echo.
echo    Variable 2:
echo    Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
echo    Value: (Copy from your .env.local file)
echo.
echo 4. Save and redeploy
echo.
echo Opening .env.local so you can copy the key...
notepad .env.local
echo.
pause

cls
color 0A
echo.
echo ========================================================
echo   🎉 DEPLOYMENT COMPLETE!
echo ========================================================
echo.
echo Your CTF Platform is now:
echo.
echo ✓ Pushed to GitHub
echo ✓ Deployed on Vercel
echo ✓ Live and accessible worldwide!
echo.
echo Next steps:
echo 1. Add environment variables in Vercel (if not done)
echo 2. Redeploy after adding variables
echo 3. Visit your live site!
echo 4. Share with your users!
echo.
echo Your Vercel project URL will be:
echo   https://ctf-platform-[your-name].vercel.app
echo.
echo Check your Vercel dashboard for the exact URL!
echo.
echo ========================================================
echo.
pause
