# 🚀 Deployment Guide

This guide will help you deploy the Gold & Silver Pricing App so anyone can access and install it on Android.

## 🌐 Option 1: Vercel (Recommended - Free & Easy)

### Frontend Deployment:

1. **Create a Vercel account** at [vercel.com](https://vercel.com)

2. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

3. **Deploy from GitHub**:
   - Push your code to GitHub
   - Go to Vercel dashboard
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Create React App
     - **Root Directory**: `client`
     - **Build Command**: `npm run build`
     - **Output Directory**: `build`
     - **Install Command**: `npm install`
   - Add Environment Variable:
     - `REACT_APP_API_URL`: Your backend URL
   - Click "Deploy"

4. **Your app will be live** at `https://your-app.vercel.app`

### Backend Deployment:

**Option A: Railway (Recommended)**
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub"
4. Select your repository
5. Set root directory to `/` (root)
6. Add environment variable: `PORT=5000`
7. Deploy!

**Option B: Render**
1. Go to [render.com](https://render.com)
2. Sign up and create a new "Web Service"
3. Connect your GitHub repository
4. Set:
   - **Build Command**: `npm install`
   - **Start Command**: `node server/index.js`
   - **Environment**: Node
5. Deploy!

**Option C: Heroku**
```bash
heroku create your-app-name
git push heroku main
```

## 🌐 Option 2: Netlify

1. **Build the app**:
   ```bash
   cd client
   npm run build
   ```

2. **Deploy**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `client/build` folder
   - Or connect to GitHub for continuous deployment

3. **Configure**:
   - Publish directory: `build`
   - Build command: `npm run build`
   - Base directory: `client`

## 📱 Making it Installable on Android

Once deployed, your app will automatically be installable because:

1. ✅ **manifest.json** is configured
2. ✅ **Service Worker** is registered
3. ✅ **HTTPS** is required (provided by Vercel/Netlify)
4. ✅ **Icons** are set up (you may want to add custom icons)

### Add Custom Icons:

1. Create icons:
   - `icon-192.png` (192x192)
   - `icon-512.png` (512x512)
   - Use [favicon.io](https://favicon.io) or [realfavicongenerator.net](https://realfavicongenerator.net)

2. Place in `client/public/`

3. Update `manifest.json` if needed

## 🔗 Update Backend URL

After deploying backend, update frontend:

1. **In Vercel/Netlify**:
   - Add environment variable: `REACT_APP_API_URL`
   - Value: `https://your-backend-url.com`

2. **Or update `client/src/App.js`**:
   ```javascript
   const BACKEND_URL = 'https://your-backend-url.com';
   ```

## ✅ Testing Installation

1. **Open the deployed URL** on Android Chrome
2. **Check for install prompt** (should appear automatically)
3. **Or manually**: Menu → "Add to Home screen"
4. **Verify**:
   - App opens in standalone mode
   - No browser UI visible
   - Works offline (cached)

## 🎯 Quick Deploy Checklist

- [ ] Code pushed to GitHub
- [ ] Frontend deployed (Vercel/Netlify)
- [ ] Backend deployed (Railway/Render/Heroku)
- [ ] Environment variables set
- [ ] Backend URL updated in frontend
- [ ] Tested on Android device
- [ ] Install prompt appears
- [ ] App works offline

## 🐛 Troubleshooting

**Install button not showing?**
- Ensure HTTPS (required for PWA)
- Check manifest.json is accessible
- Verify service worker is registered
- Clear browser cache

**Backend connection failed?**
- Check CORS settings in `server/index.js`
- Verify backend URL is correct
- Check backend is running and accessible

**App not updating?**
- Clear service worker cache
- Reinstall the app
- Check browser console for errors

## 📞 Need Help?

Open an issue on GitHub or check the documentation.

