# How to Check if API Key is Configured

There are **4 ways** to check if your Gemini API key is properly configured in this project:

---

## ✅ Method 1: Run the Check Script (Easiest)

### Windows:
Double-click: **`check-api-key.bat`**

### Or use Command Line:
```bash
node check-api.js
```

**What you'll see:**
- ✅ If configured: Shows API key preview and confirms it's valid
- ❌ If missing: Shows error message with instructions

---

## ✅ Method 2: Check the .env File Manually

1. Open the project folder: `c:\Users\MADHAN KUMAR\OneDrive\Desktop\meeting note`

2. Look for a file named **`.env`** (note the dot at the beginning)

3. Open it with Notepad or any text editor

4. Check if it contains:
   ```
   GEMINI_API_KEY=AIzaSyCua_zGBB6nPRUALc9O5hBK2m0sVi4LU3c
   ```

**✅ If you see this:** API key is configured  
**❌ If file doesn't exist or is empty:** API key is NOT configured

---

## ✅ Method 3: Start the Server and Check Console

1. Start the server:
   - Double-click **`start-server.bat`**, OR
   - Run `npm start` in terminal

2. Look at the console output:

### ✅ **If API key is configured:**
```
╔════════════════════════════════════════════════════════╗
║   Meeting Notes to Action Extractor Server            ║
║   Running on: http://localhost:3000                   ║
║   API Endpoint: http://localhost:3000/api/process     ║
╚════════════════════════════════════════════════════════╝

✅ Gemini API Key: Configured (AIzaSyCua_...)
🤖 AI Mode: Google Gemini Pro
```

### ❌ **If API key is NOT configured:**
```
╔════════════════════════════════════════════════════════╗
║   Meeting Notes to Action Extractor Server            ║
║   Running on: http://localhost:3000                   ║
║   API Endpoint: http://localhost:3000/api/process     ║
╚════════════════════════════════════════════════════════╝

⚠️  Gemini API Key: NOT CONFIGURED
📝 Fallback Mode: Basic pattern matching
💡 To enable AI: Add GEMINI_API_KEY to .env file
```

---

## ✅ Method 4: Check in Windows File Explorer

1. Open File Explorer

2. Navigate to: `c:\Users\MADHAN KUMAR\OneDrive\Desktop\meeting note`

3. **Enable viewing hidden files:**
   - Click **View** tab
   - Check **Hidden items**

4. Look for **`.env`** file

**✅ If you see it:** API key file exists  
**❌ If you don't see it:** API key file is missing

---

## 🔍 Quick Visual Guide

### Your Current Status:
```
✅ .env file: EXISTS
✅ API Key: AIzaSyCua_zGBB6nPRUALc9O5hBK2m0sVi4LU3c
✅ Status: CONFIGURED AND READY
```

---

## 🛠️ What Each File Does

| File | Purpose |
|------|---------|
| `.env` | Stores your API key securely |
| `check-api-key.bat` | Windows script to verify API key |
| `check-api.js` | Node.js script to verify API key |
| `processor.js` | Uses the API key to call Gemini AI |
| `server.js` | Shows API key status when starting |

---

## 🚨 Troubleshooting

### Problem: "API key not found"
**Solution:** Create `.env` file with:
```
GEMINI_API_KEY=AIzaSyCua_zGBB6nPRUALc9O5hBK2m0sVi4LU3c
```

### Problem: "Can't see .env file"
**Solution:** Enable "Hidden items" in File Explorer View settings

### Problem: "API key invalid"
**Solution:** 
1. Check the key starts with `AIza`
2. Verify no extra spaces or quotes
3. Get a new key from https://makersuite.google.com/app/apikey

---

## 📝 Summary

**Your API key is already configured!** You can verify this by:
1. Running `check-api-key.bat` ✅ (Recommended)
2. Opening `.env` file ✅
3. Starting the server and checking console ✅
4. Looking for `.env` in File Explorer ✅

All methods will confirm: **API Key is CONFIGURED** ✅
