# Meeting Notes to Action Extractor

A modern web application that converts unstructured meeting notes into structured summaries, action items, risks, and follow-up actions using AI-powered text processing.

## Features

✨ **AI-Powered Processing**: Intelligent text analysis to extract meaningful information  
📋 **5-Line Summaries**: Automatically generates exactly 5-line meeting summaries  
✅ **Action Items**: Extracts tasks with owners and deadlines in structured format  
⚠️ **Risk Identification**: Identifies exactly 2 potential risks from meeting discussions  
🔄 **Follow-up Actions**: Extracts exactly 2 follow-up actions  
📥 **Export Functionality**: Download results as a formatted text file  
🎨 **Modern UI**: Beautiful, responsive design with glassmorphism and smooth animations  

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Styling**: Custom CSS with modern design patterns
- **AI Processing**: Intelligent text parsing algorithms

## Installation

> [!NOTE]
> **Gemini API Already Configured**: This application is pre-configured with Google Gemini API for intelligent meeting notes analysis!

1. **Install Node.js** (if not already installed):
   - Download from https://nodejs.org/
   - Install the LTS version
   - Restart your computer after installation

2. **Install dependencies**:
   ```bash
   npm install
   ```
   
   Or simply double-click `install.bat` on Windows.

## Usage

1. **Start the server**:
   ```bash
   npm start
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

3. **Enter your meeting notes** in the textarea

4. **Click "Process Notes"** to generate structured output

5. **Review the results**:
   - Meeting Summary (5 lines)
   - Action Items (Task | Owner | Deadline)
   - Identified Risks (2 items)
   - Follow-up Actions (2 items)

6. **Export results** by clicking the "Export Results" button

## API Documentation

### POST `/api/process`

Process meeting notes and extract structured information.

**Request Body**:
```json
{
  "meetingNotes": "Your unstructured meeting notes here..."
}
```

**Response**:
```json
{
  "summary": [
    "Line 1 of summary",
    "Line 2 of summary",
    "Line 3 of summary",
    "Line 4 of summary",
    "Line 5 of summary"
  ],
  "actionItems": [
    {
      "task": "Task description",
      "owner": "Person Name or TBD",
      "ownerAssumed": false,
      "deadline": "Date or TBD",
      "deadlineAssumed": false
    }
  ],
  "risks": [
    "Risk 1 description",
    "Risk 2 description"
  ],
  "followUpActions": [
    "Follow-up action 1",
    "Follow-up action 2"
  ]
}
```

### GET `/api/health`

Check server status.

**Response**:
```json
{
  "status": "OK",
  "message": "Meeting Notes Extractor API is running"
}
```

## Acceptance Criteria

✅ Accepts unstructured meeting notes as input  
✅ Generates exactly 5-line summaries  
✅ Captures key discussions and decisions  
✅ Extracts action items in "Task | Owner | Deadline" format  
✅ Marks missing owners/deadlines as "TBD"  
✅ Does not invent details without indication  
✅ Identifies exactly 2 risks  
✅ Identifies exactly 2 follow-up actions  
✅ Clear, structured, ready-to-share output  

## Example Meeting Notes

```
Team meeting on Project Alpha - Jan 15, 2026

Discussed the new feature rollout. Sarah mentioned we need to finalize 
the design by next week. The backend API integration is still pending - 
John will handle this by Friday. We identified a potential security risk 
with the authentication flow that needs immediate attention.

Marketing team needs to prepare campaign materials. The client feedback 
on the prototype was positive. We should schedule a follow-up meeting 
next Tuesday to review progress. Mike will update the documentation.

There's a concern about the timeline if we encounter any delays. 
Follow up with the client about their final requirements.
```

## Project Structure

```
meeting-notes-extractor/
├── index.html          # Main HTML page
├── styles.css          # Modern CSS styling
├── app.js             # Frontend JavaScript
├── server.js          # Express.js server
├── processor.js       # AI text processing engine
├── package.json       # Node.js dependencies
└── README.md          # Documentation
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please check the code comments or modify the processing algorithms in `processor.js` to suit your specific needs.

---

**Built with ❤️ using modern web technologies**
