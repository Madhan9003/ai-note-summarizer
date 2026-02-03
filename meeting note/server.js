const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { processMeetingNotes } = require('./processor');

const app = express();
const PORT = process.env.PORT || 3000;

// ===========================
// Middleware
// ===========================
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(__dirname));

// ===========================
// API Routes
// ===========================

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Meeting Notes Extractor API is running' });
});

// Process meeting notes
app.post('/api/process', async (req, res) => {
    try {
        const { meetingNotes } = req.body;

        // Validation
        if (!meetingNotes || typeof meetingNotes !== 'string') {
            return res.status(400).json({
                error: 'Invalid input',
                message: 'Meeting notes must be provided as a string'
            });
        }

        if (meetingNotes.trim().length === 0) {
            return res.status(400).json({
                error: 'Empty input',
                message: 'Meeting notes cannot be empty'
            });
        }

        // Process the meeting notes
        const result = await processMeetingNotes(meetingNotes);

        // Return the structured result
        res.json(result);

    } catch (error) {
        console.error('Error processing meeting notes:', error);
        res.status(500).json({
            error: 'Processing failed',
            message: error.message || 'An error occurred while processing the meeting notes'
        });
    }
});

// ===========================
// Error Handling Middleware
// ===========================
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: 'An unexpected error occurred'
    });
});

// ===========================
// Start Server
// ===========================
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════╗
║   Meeting Notes to Action Extractor Server            ║
║   Running on: http://localhost:${PORT}                   ║
║   API Endpoint: http://localhost:${PORT}/api/process     ║
╚════════════════════════════════════════════════════════╝
    `);

    // Check API key status
    if (process.env.GEMINI_API_KEY) {
        const keyPreview = process.env.GEMINI_API_KEY.substring(0, 10) + '...';
        console.log('✅ Gemini API Key: Configured (' + keyPreview + ')');
        console.log('🤖 AI Mode: Google Gemini Pro\n');
    } else {
        console.log('⚠️  Gemini API Key: NOT CONFIGURED');
        console.log('📝 Fallback Mode: Basic pattern matching');
        console.log('💡 To enable AI: Add GEMINI_API_KEY to .env file\n');
    }
});

module.exports = app;
