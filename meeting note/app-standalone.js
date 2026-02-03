// ===========================
// STANDALONE VERSION - Works without server
// Uses client-side processing only
// ===========================

// DOM Elements
const meetingForm = document.getElementById('meeting-form');
const meetingNotesTextarea = document.getElementById('meeting-notes');
const charCount = document.getElementById('char-count');
const processBtn = document.getElementById('process-btn');
const loadingState = document.getElementById('loading-state');
const resultsSection = document.getElementById('results-section');
const summaryList = document.getElementById('summary-list');
const actionItemsBody = document.getElementById('action-items-body');
const risksList = document.getElementById('risks-list');
const followupList = document.getElementById('followup-list');
const exportBtn = document.getElementById('export-btn');

// Character Counter
meetingNotesTextarea.addEventListener('input', (e) => {
    const count = e.target.value.length;
    charCount.textContent = count.toLocaleString();
});

// Form Submission
meetingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const meetingNotes = meetingNotesTextarea.value.trim();

    if (!meetingNotes) {
        alert('Please enter meeting notes before processing.');
        return;
    }

    await processMeetingNotes(meetingNotes);
});

// Process Meeting Notes (Client-side)
async function processMeetingNotes(notes) {
    // Show loading state
    loadingState.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    processBtn.disabled = true;

    // Simulate processing delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
        // Extract structured information
        const data = extractInformation(notes);

        // Display results
        displayResults(data);

    } catch (error) {
        console.error('Error processing meeting notes:', error);
        alert('Failed to process meeting notes. Please try again.');
    } finally {
        loadingState.classList.add('hidden');
        processBtn.disabled = false;
    }
}

// Extract Information (Client-side AI simulation)
function extractInformation(text) {
    const summary = generateSummary(text);
    const actionItems = extractActionItems(text);
    const risks = identifyRisks(text);
    const followUpActions = extractFollowUpActions(text);

    return { summary, actionItems, risks, followUpActions };
}

// Generate Summary (Exactly 5 lines)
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
    const keywords = ['discussed', 'decided', 'agreed', 'mentioned', 'noted', 'proposed', 'suggested', 'reviewed'];
    for (const sentence of sentences.slice(1)) {
        const lowerSentence = sentence.toLowerCase();
        if (keywords.some(kw => lowerSentence.includes(kw)) && sentence.length > 20) {
            summary.push(sentence.substring(0, 150));
            if (summary.length >= 4) break;
        }
    }

    // Fill remaining slots
    while (summary.length < 4 && sentences.length > summary.length) {
        summary.push(sentences[summary.length].substring(0, 150));
    }

    // 5. Conclusion
    const conclusionKeywords = ['next', 'follow', 'action', 'will', 'should', 'need'];
    for (let i = sentences.length - 1; i >= 0; i--) {
        const sentence = sentences[i];
        const lowerSentence = sentence.toLowerCase();
        if (conclusionKeywords.some(kw => lowerSentence.includes(kw)) && sentence.length > 20) {
            summary.push(sentence.substring(0, 150));
            break;
        }
    }

    // Ensure exactly 5 lines
    while (summary.length < 5) {
        summary.push('Additional context from the meeting discussion.');
    }

    return summary.slice(0, 5);
}

// Extract Action Items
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

// Identify Risks (Exactly 2)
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

// Extract Follow-up Actions (Exactly 2)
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

// Display Results
function displayResults(data) {
    // Clear previous results
    summaryList.innerHTML = '';
    actionItemsBody.innerHTML = '';
    risksList.innerHTML = '';
    followupList.innerHTML = '';

    // Display Summary (exactly 5 lines)
    if (data.summary && data.summary.length === 5) {
        data.summary.forEach(line => {
            const li = document.createElement('li');
            li.textContent = line;
            summaryList.appendChild(li);
        });
    }

    // Display Action Items
    if (data.actionItems && data.actionItems.length > 0) {
        data.actionItems.forEach(item => {
            const tr = document.createElement('tr');

            const taskCell = document.createElement('td');
            taskCell.textContent = item.task;

            const ownerCell = document.createElement('td');
            if (item.owner === 'TBD' || item.ownerAssumed) {
                ownerCell.innerHTML = `${item.owner} <span class="tbd-badge">TBD</span>`;
            } else {
                ownerCell.textContent = item.owner;
            }

            const deadlineCell = document.createElement('td');
            if (item.deadline === 'TBD' || item.deadlineAssumed) {
                deadlineCell.innerHTML = `${item.deadline} <span class="tbd-badge">TBD</span>`;
            } else {
                deadlineCell.textContent = item.deadline;
            }

            tr.appendChild(taskCell);
            tr.appendChild(ownerCell);
            tr.appendChild(deadlineCell);
            actionItemsBody.appendChild(tr);
        });
    }

    // Display Risks (exactly 2)
    if (data.risks && data.risks.length === 2) {
        data.risks.forEach((risk, index) => {
            const div = document.createElement('div');
            div.className = 'risk-item';
            div.innerHTML = `
                <span class="risk-item-number">${index + 1}</span>
                <span>${risk}</span>
            `;
            risksList.appendChild(div);
        });
    }

    // Display Follow-up Actions (exactly 2)
    if (data.followUpActions && data.followUpActions.length === 2) {
        data.followUpActions.forEach((action, index) => {
            const div = document.createElement('div');
            div.className = 'followup-item';
            div.innerHTML = `
                <span class="followup-item-number">${index + 1}</span>
                <span>${action}</span>
            `;
            followupList.appendChild(div);
        });
    }

    // Show results section
    resultsSection.classList.remove('hidden');

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Export Functionality
exportBtn.addEventListener('click', () => {
    const summary = Array.from(summaryList.children).map(li => li.textContent).join('\n');

    const actionItems = Array.from(actionItemsBody.children).map(tr => {
        const cells = tr.children;
        return `${cells[0].textContent} | ${cells[1].textContent.replace(/\s*TBD\s*/g, ' (TBD)')} | ${cells[2].textContent.replace(/\s*TBD\s*/g, ' (TBD)')}`;
    }).join('\n');

    const risks = Array.from(risksList.children).map(div => {
        const text = div.textContent.trim();
        return text.substring(1).trim(); // Remove number
    }).join('\n');

    const followups = Array.from(followupList.children).map(div => {
        const text = div.textContent.trim();
        return text.substring(1).trim(); // Remove number
    }).join('\n');

    const exportText = `
MEETING NOTES SUMMARY
=====================

SUMMARY:
${summary}

ACTION ITEMS:
Task | Owner | Deadline
${actionItems}

IDENTIFIED RISKS:
${risks}

FOLLOW-UP ACTIONS:
${followups}

Generated on: ${new Date().toLocaleString()}
    `.trim();

    // Create and download file
    const blob = new Blob([exportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meeting-notes-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    meetingNotesTextarea.focus();
});
