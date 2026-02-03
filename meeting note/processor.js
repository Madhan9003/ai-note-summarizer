/**
 * Meeting Notes Processor with Google Gemini API
 * AI-powered text processing engine for extracting structured information from meeting notes
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

// Validate API key exists
if (!process.env.GEMINI_API_KEY) {
    console.error('\n❌ ERROR: GEMINI_API_KEY is not set!');
    console.error('Please create a .env file with your API key.');
    console.error('See GEMINI_SETUP.md for instructions.\n');
}

// Initialize Gemini API
const genAI = process.env.GEMINI_API_KEY
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;

// ===========================
// Main Processing Function
// ===========================
async function processMeetingNotes(meetingNotes) {
    const text = meetingNotes.trim();

    try {
        // Use Gemini API for intelligent extraction
        const result = await extractWithGemini(text);
        return result;
    } catch (error) {
        console.error('Gemini API error, falling back to basic extraction:', error);
        // Fallback to basic extraction if API fails
        return fallbackExtraction(text);
    }
}

// ===========================
// Gemini API Extraction
// ===========================
async function extractWithGemini(text) {
    // Check if API key is configured
    if (!genAI) {
        throw new Error('Gemini API key is not configured. Please add GEMINI_API_KEY to your .env file.');
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `You are an expert meeting notes analyzer. Analyze the following meeting notes and extract structured information.

MEETING NOTES:
${text}

INSTRUCTIONS:
1. Generate a meeting summary with EXACTLY 5 lines. Each line should capture key discussions, decisions, or important points.
2. Extract action items in the format: Task | Owner | Deadline
   - If owner is not mentioned, use "TBD" and set ownerAssumed to true
   - If deadline is not mentioned, use "TBD" and set deadlineAssumed to true
   - Extract as many action items as you can find
3. Identify EXACTLY 2 risks or concerns mentioned or implied in the meeting
4. Identify EXACTLY 2 follow-up actions that should be taken

IMPORTANT RULES:
- Do NOT invent information that isn't in the notes
- Mark missing information as "TBD" with appropriate flags
- Be precise and concise
- Ensure exactly 5 summary lines, 2 risks, and 2 follow-ups

Return your response as a valid JSON object with this exact structure:
{
  "summary": ["line1", "line2", "line3", "line4", "line5"],
  "actionItems": [
    {
      "task": "task description",
      "owner": "person name or TBD",
      "ownerAssumed": false,
      "deadline": "date or TBD",
      "deadlineAssumed": false
    }
  ],
  "risks": ["risk1", "risk2"],
  "followUpActions": ["action1", "action2"]
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();

    // Extract JSON from response (handle markdown code blocks)
    let jsonText = responseText.trim();

    // Remove markdown code blocks if present
    if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```\n?/g, '');
    }

    // Parse the JSON response
    const parsed = JSON.parse(jsonText);

    // Validate and ensure correct structure
    return {
        summary: ensureExactLength(parsed.summary || [], 5, 'Key discussion point from the meeting.'),
        actionItems: parsed.actionItems || [],
        risks: ensureExactLength(parsed.risks || [], 2, 'Potential risk identified during analysis.'),
        followUpActions: ensureExactLength(parsed.followUpActions || [], 2, 'Follow-up action required.')
    };
}

// ===========================
// Utility: Ensure Exact Array Length
// ===========================
function ensureExactLength(array, targetLength, defaultValue) {
    const result = [...array];

    // Trim if too long
    if (result.length > targetLength) {
        return result.slice(0, targetLength);
    }

    // Pad if too short
    while (result.length < targetLength) {
        result.push(defaultValue);
    }

    return result;
}

// ===========================
// Fallback Extraction (Basic Pattern Matching)
// ===========================
function fallbackExtraction(text) {
    const summary = generateSummary(text);
    const actionItems = extractActionItems(text);
    const risks = identifyRisks(text);
    const followUpActions = extractFollowUpActions(text);

    return {
        summary,
        actionItems,
        risks,
        followUpActions
    };
}

// ===========================
// Summary Generator (Exactly 5 Lines)
// ===========================
function generateSummary(text) {
    const sentences = text
        .replace(/\n+/g, ' ')
        .split(/[.!?]+/)
        .map(s => s.trim())
        .filter(s => s.length > 10);

    const summary = [];

    // 1. Meeting context/topic
    const firstSentence = sentences[0] || 'Meeting discussion';
    summary.push(firstSentence.substring(0, 150));

    // 2-4. Main discussion points
    const keyPoints = extractKeyPoints(text, sentences);
    summary.push(...keyPoints.slice(0, 3));

    // 5. Conclusion or next steps
    const conclusion = extractConclusion(sentences);
    summary.push(conclusion);

    // Ensure exactly 5 lines
    while (summary.length < 5) {
        summary.push('Additional context from the meeting discussion.');
    }

    return summary.slice(0, 5);
}

function extractKeyPoints(text, sentences) {
    const keywords = ['discussed', 'decided', 'agreed', 'mentioned', 'noted', 'proposed', 'suggested', 'reviewed'];
    const points = [];

    for (const sentence of sentences) {
        const lowerSentence = sentence.toLowerCase();
        if (keywords.some(kw => lowerSentence.includes(kw)) && sentence.length > 20) {
            points.push(sentence.substring(0, 150));
            if (points.length >= 3) break;
        }
    }

    while (points.length < 3 && sentences.length > points.length + 1) {
        const nextSentence = sentences[points.length + 1];
        if (nextSentence && nextSentence.length > 20) {
            points.push(nextSentence.substring(0, 150));
        } else {
            break;
        }
    }

    while (points.length < 3) {
        points.push('Key discussion point from the meeting.');
    }

    return points;
}

function extractConclusion(sentences) {
    const conclusionKeywords = ['next', 'follow', 'action', 'will', 'should', 'need'];

    for (let i = sentences.length - 1; i >= 0; i--) {
        const sentence = sentences[i];
        const lowerSentence = sentence.toLowerCase();
        if (conclusionKeywords.some(kw => lowerSentence.includes(kw)) && sentence.length > 20) {
            return sentence.substring(0, 150);
        }
    }

    return sentences[sentences.length - 1]?.substring(0, 150) || 'Meeting concluded with action items identified.';
}

// ===========================
// Action Items Extractor
// ===========================
function extractActionItems(text) {
    const actionItems = [];
    const actionKeywords = ['will', 'need to', 'should', 'must', 'has to', 'responsible for', 'assigned to', 'handle', 'complete', 'finish', 'deliver'];
    const namePattern = /\b[A-Z][a-z]+(?:\s[A-Z][a-z]+)?\b/g;
    const datePattern = /\b(?:next\s+week|this\s+week|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|january|february|march|april|may|june|july|august|september|october|november|december)\b/gi;

    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 10);

    for (const sentence of sentences) {
        const lowerSentence = sentence.toLowerCase();
        const hasAction = actionKeywords.some(kw => lowerSentence.includes(kw));

        if (hasAction) {
            const task = sentence.substring(0, 100);
            const names = sentence.match(namePattern);
            let owner = 'TBD';
            let ownerAssumed = true;

            if (names && names.length > 0) {
                const commonWords = ['Next', 'This', 'That', 'Meeting', 'Team', 'Project'];
                const validNames = names.filter(n => !commonWords.includes(n));
                if (validNames.length > 0) {
                    owner = validNames[0];
                    ownerAssumed = false;
                }
            }

            const dates = sentence.match(datePattern);
            let deadline = 'TBD';
            let deadlineAssumed = true;

            if (dates && dates.length > 0) {
                deadline = dates[0];
                deadlineAssumed = false;
            }

            actionItems.push({ task, owner, ownerAssumed, deadline, deadlineAssumed });
        }
    }

    if (actionItems.length === 0) {
        actionItems.push({
            task: 'Follow up on meeting discussion points',
            owner: 'TBD',
            ownerAssumed: true,
            deadline: 'TBD',
            deadlineAssumed: true
        });
    }

    return actionItems;
}

// ===========================
// Risk Identifier (Exactly 2)
// ===========================
function identifyRisks(text) {
    const risks = [];
    const riskKeywords = ['risk', 'concern', 'issue', 'problem', 'challenge', 'blocker', 'obstacle', 'delay', 'threat', 'vulnerability', 'security'];
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 10);

    for (const sentence of sentences) {
        const lowerSentence = sentence.toLowerCase();
        if (riskKeywords.some(kw => lowerSentence.includes(kw))) {
            risks.push(sentence.substring(0, 150));
            if (risks.length >= 2) break;
        }
    }

    if (risks.length < 2) {
        const implicitRiskKeywords = ['pending', 'waiting', 'unclear', 'uncertain', 'missing', 'incomplete', 'not ready', 'behind schedule'];
        for (const sentence of sentences) {
            if (risks.length >= 2) break;
            const lowerSentence = sentence.toLowerCase();
            if (implicitRiskKeywords.some(kw => lowerSentence.includes(kw))) {
                risks.push(sentence.substring(0, 150));
            }
        }
    }

    while (risks.length < 2) {
        if (risks.length === 0) {
            risks.push('Potential timeline delays if action items are not completed on schedule');
        } else {
            risks.push('Resource allocation and availability may impact project delivery');
        }
    }

    return risks.slice(0, 2);
}

// ===========================
// Follow-up Actions Extractor (Exactly 2)
// ===========================
function extractFollowUpActions(text) {
    const followUps = [];
    const followUpKeywords = ['follow up', 'follow-up', 'next steps', 'next meeting', 'schedule', 'review', 'check in', 'update', 'report back', 'circle back'];
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 10);

    for (const sentence of sentences) {
        const lowerSentence = sentence.toLowerCase();
        if (followUpKeywords.some(kw => lowerSentence.includes(kw))) {
            followUps.push(sentence.substring(0, 150));
            if (followUps.length >= 2) break;
        }
    }

    if (followUps.length < 2) {
        const futureKeywords = ['will', 'plan to', 'going to', 'scheduled', 'upcoming', 'later'];
        for (const sentence of sentences) {
            if (followUps.length >= 2) break;
            const lowerSentence = sentence.toLowerCase();
            if (futureKeywords.some(kw => lowerSentence.includes(kw)) && !followUps.includes(sentence.substring(0, 150))) {
                followUps.push(sentence.substring(0, 150));
            }
        }
    }

    while (followUps.length < 2) {
        if (followUps.length === 0) {
            followUps.push('Schedule follow-up meeting to review progress on action items');
        } else {
            followUps.push('Send meeting summary and action items to all participants');
        }
    }

    return followUps.slice(0, 2);
}

// ===========================
// Exports
// ===========================
module.exports = {
    processMeetingNotes
};
