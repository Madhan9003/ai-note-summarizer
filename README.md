# 📝 Meeting Notes to Action Extractor

> **Transform unstructured meeting notes into actionable insights with AI-powered intelligence**

![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![AI Powered](https://img.shields.io/badge/AI-Google%20Gemini-orange.svg)

---

## 🎯 What is This?

**Meeting Notes to Action Extractor** is a web application that automatically converts your messy meeting notes into organized, actionable information. Simply paste your notes, click a button, and get:

- **📋 5-Line Summary** - Concise overview of the meeting
- **✅ Action Items** - Tasks with owners and deadlines in a table
- **⚠️ Risks** - Potential issues identified (2 items)
- **🔄 Follow-ups** - Next steps to take (2 items)
- **📥 Export** - Download results as a formatted text file

### Why Use This?

- ⏱️ **Saves Time** - Converts hours of manual work into seconds
- 🎯 **Never Miss Anything** - Automatically extracts all action items
- 🤖 **AI-Powered** - Uses Google Gemini for intelligent analysis
- 🎨 **Beautiful Interface** - Modern, easy-to-use design
- 📁 **File Upload** - Upload `.txt` files directly
- 🚀 **Works Offline** - Standalone mode available (no server needed)

---

## 🖼️ Example

### Input (Your Meeting Notes)
```
Team meeting on Project Alpha - Feb 3, 2026

Discussed the new feature rollout. Sarah mentioned we need to finalize 
the design by next week. The backend API integration is still pending - 
John will handle this by Friday. We identified a potential security risk 
with the authentication flow.

Marketing team needs to prepare campaign materials. Mike will update 
the documentation. Follow up with the client about their requirements.
```

### Output (Structured Results)

**📋 Summary**
1. Team discussed Project Alpha feature rollout on Feb 3, 2026
2. Design finalization and backend API integration are key priorities
3. Security risk identified in authentication flow requiring attention
4. Client feedback on prototype was positive, marketing materials needed
5. Follow-up meeting scheduled to review progress

**✅ Action Items**

| Task | Owner | Deadline |
|------|-------|----------|
| Finalize the design | Sarah | Next week |
| Handle backend API integration | John | Friday |
| Prepare campaign materials | Marketing team | TBD |
| Update the documentation | Mike | TBD |

**⚠️ Risks**
- Potential security risk with the authentication flow
- Timeline concerns if delays are encountered

**🔄 Follow-up Actions**
- Schedule a follow-up meeting to review progress
- Follow up with the client about their requirements

---

## 🚀 Quick Start

### Option 1: Standalone Mode (Easiest - No Installation)

**Perfect for trying it out immediately:**

1. **Download/Clone this repository**
2. **Open `index.html` in your browser**
3. **Start using!**

✅ No installation required  
✅ No server needed  
✅ Works offline  

---

### Option 2: AI-Powered Mode (Recommended)

**Get intelligent AI analysis with Google Gemini:**

#### Step 1: Prerequisites

Install **Node.js** (if not already installed):
- Download from: https://nodejs.org/
- Install the **LTS version**
- Restart your computer after installation

Get a **Google Gemini API Key** (free):
- Visit: https://makersuite.google.com/app/apikey
- Click "Create API Key"
- Copy your key

#### Step 2: Install Dependencies

**Windows (Easy Way):**
```bash
# Double-click: install.bat
```

**Manual (All Platforms):**
```bash
npm install
```

#### Step 3: Configure API Key

1. **Copy the example environment file:**
   ```bash
   # Windows
   copy .env.example .env
   
   # Mac/Linux
   cp .env.example .env
   ```

2. **Edit `.env` file and add your API key:**
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

#### Step 4: Start the Server

**Windows (Easy Way):**
```bash
# Double-click: start-server.bat
```

**Manual (All Platforms):**
```bash
npm start
```

#### Step 5: Open in Browser

```
http://localhost:3000
```

The application will automatically open in your default browser!

---

## 📖 How to Use

### Basic Workflow

1. **Enter Your Notes**
   - Type or paste meeting notes into the text area
   - OR click "📁 Choose File from Device" to upload a `.txt` file
   - OR click "📄 Try Sample" to see an example

2. **Analyze**
   - Click "🚀 Analyze Notes" button
   - Wait 2-5 seconds for processing

3. **Review Results**
   - See your structured output:
     - Summary (5 lines)
     - Action items (table format)
     - Risks (2 items)
     - Follow-ups (2 items)

4. **Export**
   - Click "📥 Export" to download as a text file
   - Share with your team!

### Tips for Best Results

✅ **Include names** - "John will handle the API"  
✅ **Mention deadlines** - "by Friday" or "next week"  
✅ **Be specific** - "finalize the design" not just "design"  
✅ **Add context** - Include meeting date and project name  
✅ **Separate topics** - Use line breaks between different discussions  

---

## 🛠️ Commands Reference

### Installation Commands

```bash
# Install Node.js dependencies
npm install

# Check if installation was successful
npm list
```

### Running the Application

```bash
# Start the server (default port 3000)
npm start

# Alternative: Start with Node directly
node server.js
```

### Utility Commands

```bash
# Check if API key is configured (Windows)
check-api-key.bat

# Check if API key is configured (Manual)
node check-api.js

# Verify Node.js installation
node --version
npm --version
```

### Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Check for updates
npm outdated
```

---

## 📁 Project Structure

```
meeting-notes-extractor/
│
├── 🌐 Main Application
│   ├── index.html              # Main web page
│   ├── app.js                  # Client-side logic
│   ├── styles.css              # Modern styling
│   └── file-upload-styles.css  # File upload styles
│
├── 🖥️ Server (AI Mode)
│   ├── server.js               # Express server
│   ├── processor.js            # AI processing engine
│   └── package.json            # Dependencies
│
├── ⚙️ Configuration
│   ├── .env                    # Your API key (create this)
│   ├── .env.example            # Template for .env
│   └── .gitignore              # Git ignore rules
│
├── 🚀 Quick Launch Scripts (Windows)
│   ├── install.bat             # Install dependencies
│   ├── start-server.bat        # Start the server
│   ├── OPEN-WEBSITE.bat        # Open standalone version
│   └── check-api-key.bat       # Verify API configuration
│
└── 📚 Documentation
    ├── README.md               # This file
    ├── QUICKSTART.md           # Quick start guide
    ├── GEMINI_SETUP.md         # Detailed API setup
    └── PROJECT-EXPLANATION.md  # Complete file explanation
```

---

## 🔧 Technology Stack

**Frontend:**
- HTML5, CSS3, Vanilla JavaScript
- Google Fonts (Inter)
- Glassmorphism design
- Responsive layout

**Backend:**
- Node.js & Express.js
- Google Generative AI (Gemini)
- CORS & Body Parser
- dotenv for environment variables

**Features:**
- AI-powered text analysis
- Client-side processing (standalone mode)
- File upload support
- Export functionality
- Modern UI with animations

---

## 🚦 Troubleshooting

### Common Issues & Solutions

**❌ "npm is not recognized"**
```
Solution: Install Node.js from https://nodejs.org/ and restart your computer
```

**❌ "Failed to fetch" or API errors**
```
Solution: 
1. Make sure server is running (npm start)
2. Check .env file has correct API key
3. Verify API key at https://makersuite.google.com/app/apikey
```

**❌ Server won't start**
```
Solution:
1. Run: npm install
2. Check if port 3000 is already in use
3. Try closing other applications
```

**❌ "Cannot find module"**
```
Solution: Delete node_modules folder and run: npm install
```

**❌ Results look incorrect**
```
Solution:
1. Make sure notes include clear action items
2. Use specific names and dates
3. Try the sample data first to verify it works
```

### Verify Installation

```bash
# Check Node.js is installed
node --version
# Should show: v14.0.0 or higher

# Check npm is installed
npm --version
# Should show version number

# Check dependencies are installed
npm list
# Should show all packages

# Check API key (if using AI mode)
node check-api.js
# Should show: API key is configured
```

---

## 🌐 Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome  | ✅ Latest |
| Firefox | ✅ Latest |
| Safari  | ✅ Latest |
| Edge    | ✅ Latest |

---

## 📊 Features Checklist

✅ Accepts unstructured meeting notes  
✅ Generates exactly 5-line summaries  
✅ Extracts action items with owners and deadlines  
✅ Identifies exactly 2 risks  
✅ Identifies exactly 2 follow-up actions  
✅ Marks missing information as "TBD"  
✅ Export results as text file  
✅ Upload .txt files from device  
✅ Sample data for testing  
✅ Beautiful, responsive UI  
✅ Works offline (standalone mode)  
✅ AI-powered analysis (with API key)  

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

- 🐛 Report bugs
- 💡 Suggest features
- 📝 Improve documentation
- 🔧 Submit pull requests

---

## 📜 License

MIT License - Free to use for personal or commercial projects.

---

## 🙏 Acknowledgments

- **Google Gemini AI** - For intelligent text processing
- **Express.js** - For the web server framework
- **Open Source Community** - For inspiration and tools

---

## 📞 Support

Need help?

- 📖 Check the documentation in the `/docs` folder
- 🐛 Report issues on GitHub
- 💬 Read `PROJECT-EXPLANATION.md` for detailed file explanations
- 📧 Contact the maintainer

---

<div align="center">

**Built with ❤️ using modern web technologies**

⭐ Star this repo if you find it useful!

</div>

screen record vedio link : https://drive.google.com/file/d/1hBaQXFBFrlU-v7yghQ-ElaGLqQwnGpiW/view?usp=sharing
