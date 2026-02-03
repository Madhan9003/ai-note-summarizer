# Gemini API Setup Instructions

## Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

## Step 2: Configure the Application

1. Create a file named `.env` in the project folder (same location as `server.js`)
2. Open the `.env` file and add your API key:

```
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
```

Replace `your_actual_api_key_here` with the API key you copied from Google AI Studio.

## Step 3: Install Dependencies

1. Make sure Node.js is installed on your system
   - Download from: https://nodejs.org/
   - Install the LTS version

2. Open Command Prompt or PowerShell in the project folder

3. Run the installation command:
```bash
npm install
```

This will install:
- express (web server)
- cors (cross-origin support)
- body-parser (request parsing)
- @google/generative-ai (Gemini API SDK)
- dotenv (environment variables)

## Step 4: Start the Server

Run the server with:
```bash
npm start
```

Or use the batch file:
```bash
start-server.bat
```

## Step 5: Use the Application

1. Open your browser
2. Navigate to: http://localhost:3000
3. Enter your meeting notes
4. Click "Process Notes"
5. View the AI-generated structured output!

## How It Works

The application now uses **Google Gemini AI** to intelligently extract:
- **Exactly 5-line summaries** - AI understands context and key points
- **Action items** - Automatically identifies tasks, owners, and deadlines
- **Exactly 2 risks** - Detects both explicit and implicit risks
- **Exactly 2 follow-up actions** - Identifies next steps

### Fallback Mode

If the Gemini API is unavailable or there's an error, the application automatically falls back to basic pattern-matching extraction, ensuring the app always works.

## Troubleshooting

### "GEMINI_API_KEY is not defined" error
- Make sure you created the `.env` file
- Check that the API key is correctly pasted
- Restart the server after creating/modifying `.env`

### "API key not valid" error
- Verify your API key is correct
- Check that you copied the entire key
- Generate a new key if needed

### Server won't start
- Make sure port 3000 is not in use
- Check that all dependencies are installed (`npm install`)
- Verify Node.js is properly installed

## API Key Security

> **IMPORTANT**: Never share your `.env` file or commit it to version control!

The `.gitignore` file is already configured to exclude `.env` from git repositories.

---

**You're all set!** The application will now use Google Gemini AI for superior meeting notes analysis.
