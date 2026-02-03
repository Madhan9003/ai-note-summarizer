/**
 * Simple script to check if Gemini API key is configured
 * Run with: node check-api.js
 */

require('dotenv').config();

console.log('\n========================================');
console.log('Gemini API Key Configuration Check');
console.log('========================================\n');

// Check if .env file is loaded
if (!process.env.GEMINI_API_KEY) {
    console.log('❌ GEMINI_API_KEY is NOT configured\n');
    console.log('Please create a .env file with:');
    console.log('GEMINI_API_KEY=your_api_key_here\n');
    console.log('See GEMINI_SETUP.md for detailed instructions.\n');
    process.exit(1);
}

// API key is configured
const apiKey = process.env.GEMINI_API_KEY;
const keyPreview = apiKey.substring(0, 10) + '...';

console.log('✅ GEMINI_API_KEY is configured\n');
console.log('🔑 API Key Preview:', keyPreview);
console.log('📏 Key Length:', apiKey.length, 'characters');

// Validate key format
if (apiKey.startsWith('AIza')) {
    console.log('✅ Key format looks valid (starts with AIza)');
} else {
    console.log('⚠️  Warning: Key doesn\'t start with "AIza"');
    console.log('   This might not be a valid Gemini API key.');
}

console.log('\n🎉 Configuration check complete!');
console.log('🚀 You can now start the server with: npm start\n');
