# 📱 Mobile App Installation Guide

This app can be installed on your mobile device as a Progressive Web App (PWA), making it work like a native mobile app!

## 🌐 Prerequisites

1. **Make sure both servers are running:**
   - Backend server on `http://localhost:5000`
   - Frontend server on `http://localhost:3000`

2. **Find your computer's IP address:**
   - **Easy way**: Run `.\find-ip.ps1` in PowerShell (in the app folder)
   - **Windows**: Open Command Prompt and type `ipconfig`
   - Look for "IPv4 Address" (e.g., `192.168.1.100` or `10.225.69.62`)
   - **Mac/Linux**: Open Terminal and type `ifconfig` or `ip addr`

## 📲 Installation Steps

### For Android Devices:

1. **Connect to the same Wi-Fi network** as your computer

2. **Open Chrome browser** on your Android device

3. **Navigate to the app:**
   - Type in address bar: `http://YOUR_IP_ADDRESS:3000`
   - Example: `http://192.168.1.100:3000`
   - Replace `YOUR_IP_ADDRESS` with your computer's IP

4. **Install the app:**
   - You'll see an "Add to Home Screen" banner, OR
   - Tap the **menu (⋮)** in Chrome
   - Select **"Add to Home screen"** or **"Install app"**
   - Tap **"Add"** or **"Install"**

5. **Done!** The app icon will appear on your home screen

### For iPhone/iPad (iOS):

1. **Connect to the same Wi-Fi network** as your computer

2. **Open Safari browser** (Chrome won't work for PWA on iOS)

3. **Navigate to the app:**
   - Type in address bar: `http://YOUR_IP_ADDRESS:3000`
   - Example: `http://192.168.1.100:3000`

4. **Install the app:**
   - Tap the **Share button** (square with arrow)
   - Scroll down and tap **"Add to Home Screen"**
   - Tap **"Add"** in the top right

5. **Done!** The app icon will appear on your home screen

## 🔧 Making it Accessible from Mobile

### Option 1: Use Your Computer's IP Address (Local Network)

1. **Update the backend CORS settings** to allow your mobile device
2. **Update frontend** to use your computer's IP instead of localhost

### Option 2: Deploy to a Public Server (Recommended for Production)

Deploy the app to services like:
- **Vercel** (free)
- **Netlify** (free)
- **Heroku** (free tier)
- **AWS** or **Google Cloud**

## 🛠️ Quick Setup for Mobile Access

### Step 1: Update Backend CORS

The backend already allows all origins, but make sure it's running.

### Step 2: Update Frontend Connection

We need to make the frontend connect to your computer's IP when accessed from mobile.

**Create a config file** or update `client/src/App.js` to detect the environment:

```javascript
// Detect if running on mobile/network
const getBackendUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000';
  }
  // For mobile devices, use the same hostname but port 5000
  return `${window.location.protocol}//${window.location.hostname}:5000`;
};
```

## 📝 Notes

- **The app works offline** once installed (cached data)
- **Real-time updates** require an active internet connection
- **Both devices must be on the same Wi-Fi network** for local access
- **For production**, deploy to a public server for access from anywhere

## 🚀 Production Deployment

For a production-ready mobile app accessible from anywhere:

1. **Build the React app:**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to a hosting service:**
   - Upload the `build` folder to your hosting service
   - Deploy the backend server separately
   - Update the frontend to point to the production backend URL

3. **Users can then install** the app from the public URL!

## ❓ Troubleshooting

- **Can't connect from mobile?**
  - Check firewall settings on your computer
  - Ensure both devices are on the same Wi-Fi
  - Try disabling Windows Firewall temporarily for testing

- **Install button not showing?**
  - Make sure you're using Chrome (Android) or Safari (iOS)
  - Check that the manifest.json is accessible
  - Clear browser cache and try again

- **App not updating?**
  - Clear the app cache
  - Reinstall the app

