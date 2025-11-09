# 🚀 Quick Start Guide

Get your app on GitHub and installable on Android in 5 minutes!

## Step 1: Set Up Git (One-time)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 2: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name: `gold-silver-pricing-app`
3. Make it **Public**
4. **Don't** initialize with README
5. Click **Create repository**

## Step 3: Push to GitHub

```bash
# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/gold-silver-pricing-app.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 4: Deploy Frontend (Vercel - Free)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. **New Project** → Import your repository
4. Settings:
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
5. **Deploy!**

Your app will be live at: `https://your-app.vercel.app`

## Step 5: Deploy Backend (Railway - Free)

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. **New Project** → Deploy from GitHub
4. Select your repository
5. Set **Start Command**: `node server/index.js`
6. **Deploy!**

Copy your Railway URL (e.g., `https://your-app.railway.app`)

## Step 6: Connect Frontend to Backend

1. In **Vercel dashboard**:
   - Go to your project → **Settings** → **Environment Variables**
   - Add: `REACT_APP_API_URL` = `https://your-app.railway.app`
   - **Redeploy**

## Step 7: Install on Android!

1. Open **Chrome** on Android
2. Visit your Vercel URL
3. Tap **menu** (⋮) → **"Add to Home screen"**
4. **Done!** 🎉

## ✅ That's It!

Your app is now:
- ✅ On GitHub (anyone can download)
- ✅ Live on the internet (anyone can access)
- ✅ Installable on Android (works like native app)

## 📱 Share Your App

Share your Vercel URL with anyone! They can:
- Visit the URL
- Install it on their Android device
- Use it like a native app

## 🆘 Need Help?

- See `GITHUB_SETUP.md` for detailed instructions
- See `DEPLOYMENT.md` for deployment options
- Check `README.md` for full documentation

---

**Made with ❤️ for the Indian market**

