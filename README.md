# 💰 Gold & Silver Real-Time Pricing App (India)

A beautiful, Instagram-style Progressive Web App (PWA) that displays real-time gold and silver prices for the Indian market. Install it on your Android device like a native app!

![Gold & Silver Pricing App](https://img.shields.io/badge/Status-Live-brightgreen)
![PWA](https://img.shields.io/badge/PWA-Enabled-purple)
![Android](https://img.shields.io/badge/Android-Supported-green)

## ✨ Features

- 🔴 **Real-time Updates**: Live price updates every 30 seconds
- 📊 **7-Day History**: Interactive historical price charts
- 💰 **Indian Market**: Prices in ₹ (Rupees) - Gold per 10g, Silver per kg
- 📱 **PWA Support**: Install on Android like a native app
- 🎨 **Instagram-Style UI**: Clean, modern, and beautiful design
- 📲 **Mobile-First**: Optimized for mobile devices
- ⚡ **Offline Support**: Works offline with cached data

## 🚀 Quick Start

### Option 1: Install on Android (Recommended)

1. **Visit the live app**: [https://your-app-url.vercel.app](https://your-app-url.vercel.app)
2. **Open in Chrome browser** on your Android device
3. **Tap the menu** (⋮) → **"Add to Home screen"** or **"Install app"**
4. **Done!** The app icon will appear on your home screen

### Option 2: Run Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/gold-silver-pricing-app.git
   cd gold-silver-pricing-app
   ```

2. **Install dependencies**:
   ```bash
   npm run install-all
   ```

3. **Start the app**:
   ```bash
   npm run dev
   ```

4. **Open** `http://localhost:3000` in your browser

## 📱 Android Installation Guide

### Step-by-Step:

1. **Open Chrome** on your Android device
2. **Navigate to** the app URL (live deployment or local IP)
3. **Look for the install banner** at the bottom, OR
4. **Tap menu** (⋮) → **"Add to Home screen"**
5. **Tap "Add"** or **"Install"**
6. **Open the app** from your home screen!

### Requirements:

- Android 5.0+ (Lollipop or higher)
- Chrome browser (latest version)
- Internet connection for real-time updates

## 🌐 Deployment

### Deploy to Vercel (Free & Easy)

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Go to [Vercel](https://vercel.com)**:
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your repository
   - Set build settings:
     - **Root Directory**: `client`
     - **Build Command**: `npm run build`
     - **Output Directory**: `build`
   - Add environment variable:
     - `REACT_APP_API_URL`: Your backend URL
   - Deploy!

3. **Deploy Backend** (separate):
   - Use [Railway](https://railway.app), [Render](https://render.com), or [Heroku](https://heroku.com)
   - Update frontend to use the backend URL

### Deploy to Netlify

1. **Build the app**:
   ```bash
   cd client
   npm run build
   ```

2. **Drag and drop** the `client/build` folder to [Netlify](https://netlify.com)

3. **Configure**:
   - Set publish directory to `build`
   - Add environment variables if needed

## 🛠️ Tech Stack

- **Frontend**: React 18, Socket.io Client, Recharts
- **Backend**: Node.js, Express, Socket.io
- **Styling**: Custom CSS (Instagram-inspired)
- **PWA**: Service Worker, Web App Manifest
- **Real-time**: WebSocket connections

## 📂 Project Structure

```
gold-silver-pricing-app/
├── server/
│   └── index.js          # Backend server with WebSocket
├── client/
│   ├── public/
│   │   ├── manifest.json # PWA manifest
│   │   └── service-worker.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── PriceDisplay.js
│   │   │   ├── PriceChart.js
│   │   └── App.js
│   └── package.json
├── package.json
└── README.md
```

## 🔧 Configuration

### Backend URL

Update the backend URL in `client/src/App.js`:

```javascript
const getBackendUrl = () => {
  // For production, use your deployed backend URL
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  // ... rest of the code
};
```

### Environment Variables

Create `.env` file in `client/`:

```
REACT_APP_API_URL=https://your-backend-url.com
```

## 📊 Current Prices

- **Gold**: ₹1,28,000 per 10 grams (24-carat)
- **Silver**: ₹1,44,000 per kilogram

Prices update every 30 seconds automatically.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Indian market price data
- React and the open-source community
- PWA technology for mobile app experience

## 📞 Support

If you have any questions or issues, please open an issue on GitHub.

---

**Made with ❤️ for the Indian market**
