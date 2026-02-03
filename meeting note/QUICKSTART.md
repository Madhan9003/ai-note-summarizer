# Quick Start Guide

## Prerequisites

You need to install **Node.js** to run this application.

### Install Node.js

1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download the **LTS (Long Term Support)** version
3. Run the installer and follow the installation wizard
4. Restart your computer after installation

## Installation Steps

1. **Double-click `install.bat`**
   - This will check if Node.js is installed
   - It will automatically install all required dependencies

2. **Double-click `start-server.bat`**
   - This will start the server on http://localhost:3000
   - Your default browser should open automatically

3. **Open your browser** and go to:
   ```
   http://localhost:3000
   ```

## Usage

1. Enter your meeting notes in the text area
2. Click "Process Notes"
3. View the structured output:
   - Meeting Summary (5 lines)
   - Action Items (Task | Owner | Deadline)
   - Identified Risks (2 items)
   - Follow-up Actions (2 items)
4. Click "Export Results" to download as a text file

## Troubleshooting

### "npm is not recognized" error
- Node.js is not installed or not in your system PATH
- Install Node.js from https://nodejs.org/
- Restart your computer after installation

### Server won't start
- Make sure you ran `install.bat` first
- Check if port 3000 is already in use
- Try closing other applications and restart

### Browser shows "Cannot connect"
- Make sure the server is running (you should see the server message in the command window)
- Check that you're using the correct URL: http://localhost:3000

## Stopping the Server

- Press `Ctrl+C` in the command window where the server is running
- Or simply close the command window

---

For more detailed information, see README.md
