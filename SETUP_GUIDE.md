# Setup Guide - Gold & Silver Pricing App

## Prerequisites

This app requires **Node.js** (version 14 or higher) to be installed on your system.

## Step 1: Install Node.js

### Option A: Download from Official Website (Recommended)
1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download the **LTS (Long Term Support)** version for Windows
3. Run the installer and follow the installation wizard
4. Make sure to check "Add to PATH" during installation
5. Restart your terminal/PowerShell after installation

### Option B: Using Winget (Windows Package Manager)
If you have Windows 10/11 with winget:
```powershell
winget install OpenJS.NodeJS.LTS
```

### Verify Installation
After installing, open a new PowerShell/Command Prompt and run:
```powershell
node --version
npm --version
```

You should see version numbers for both commands.

## Step 2: Install Dependencies

Once Node.js is installed, navigate to the project directory and run:

```powershell
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

Or use the convenience script:
```powershell
npm run install-all
```

## Step 3: Run the Application

Start both the backend and frontend servers:

```powershell
npm run dev
```

This will start:
- **Backend server** on `http://localhost:5000`
- **Frontend React app** on `http://localhost:3000`

## Step 4: Open in Browser

Open your web browser and navigate to:
```
http://localhost:3000
```

You should see the Gold & Silver Real-Time Pricing app with live updates!

## Troubleshooting

### If npm commands don't work:
1. Make sure Node.js is installed correctly
2. Restart your terminal/PowerShell
3. Check if Node.js is in your PATH: `where node`

### If port 5000 or 3000 is already in use:
- Change the backend port by setting environment variable: `$env:PORT=5001`
- The React app will automatically use a different port if 3000 is taken

### If you see connection errors:
- Make sure both servers are running (backend on port 5000, frontend on port 3000)
- Check the console for any error messages

## Alternative: Run Servers Separately

If you prefer to run servers separately:

**Terminal 1 (Backend):**
```powershell
npm run server
```

**Terminal 2 (Frontend):**
```powershell
npm run client
```

