// DOM Elements
const meetingForm = document.getElementById('meeting-form');
const meetingNotesTextarea = document.getElementById('meeting-notes');
const sampleBtn = document.getElementById('sample-btn');
const uploadBtn = document.getElementById('upload-btn');
const fileInput = document.getElementById('file-input');
const fileName = document.getElementById('file-name');
const loadingState = document.getElementById('loading-state');
const resultsSection = document.getElementById('results-section');
const summaryList = document.getElementById('summary-list');
const actionItemsBody = document.getElementById('action-items-body');
const risksList = document.getElementById('risks-list');
const followupList = document.getElementById('followup-list');
const exportBtn = document.getElementById('export-btn');

// File Upload Handler
uploadBtn.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            meetingNotesTextarea.value = event.target.result;
            fileName.textContent = file.name;
            meetingNotesTextarea.focus();
        };
        reader.readAsText(file);
    }
});


// Sample Notes
sampleBtn.addEventListener('click', () => {
    const sample = `Team meeting on Project Alpha - February 3, 2026

Sarah mentioned we need to finalize the design by next week. The current mockups look good but need refinements.

John will handle the backend API integration by Friday. He's confident but mentioned we might need additional testing resources.

We identified a potential security risk with the authentication flow. The team needs to review the OAuth implementation.

Marketing team needs to prepare campaign materials. Lisa will coordinate with the design team.

We should schedule a follow-up meeting next Tuesday to review progress. Everyone agreed this is critical for staying on track.

There's a concern about the timeline if we encounter delays with the third-party API integration.`;

    meetingNotesTextarea.value = sample;
    meetingNotesTextarea.focus();
});

// Form Submit
meetingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const notes = meetingNotesTextarea.value.trim();
    if (!notes) {
        alert('Please enter meeting notes');
        return;
    }

    await processNotes(notes);
});

// Process Notes
async function processNotes(notes) {
    // Show loading
    loadingState.classList.remove('hidden');
    resultsSection.classList.add('hidden');

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
        const data = extractInfo(notes);
        displayResults(data);
    } catch (error) {
        alert('Error processing notes');
    } finally {
        loadingState.classList.add('hidden');
    }
}

// Extract Information
function extractInfo(text) {
    return {
        summary: getSummary(text),
        actions: getActions(text),
        risks: getRisks(text),
        followups: getFollowups(text)
    };
}

// Get Summary (5 lines)
function getSummary(text) {
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 10);
    const summary = [];

    // First sentence
    if (sentences[0]) summary.push(sentences[0].substring(0, 150));

    // Middle sentences with keywords
    const keywords = ['discussed', 'decided', 'mentioned', 'noted', 'proposed'];
    for (const s of sentences.slice(1)) {
        if (keywords.some(k => s.toLowerCase().includes(k))) {
            summary.push(s.substring(0, 150));
            if (summary.length >= 4) break;
        }
    }

    // Fill remaining
    while (summary.length < 4 && sentences[summary.length]) {
        summary.push(sentences[summary.length].substring(0, 150));
    }

    // Last sentence
    const last = sentences[sentences.length - 1];
    if (last) summary.push(last.substring(0, 150));

    // Ensure 5 lines
    while (summary.length < 5) {
        summary.push('Additional meeting context.');
    }

    return summary.slice(0, 5);
}

// Get Actions
function getActions(text) {
    const actions = [];
    const keywords = ['will', 'need to', 'should', 'must', 'handle', 'prepare'];
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 10);

    for (const s of sentences) {
        if (keywords.some(k => s.toLowerCase().includes(k))) {
            const names = s.match(/\b[A-Z][a-z]+\b/g);
            const dates = s.match(/\b(?:next\s+week|friday|tuesday|monday)\b/gi);

            actions.push({
                task: s.substring(0, 100),
                owner: names && names.length > 0 ? names[0] : 'TBD',
                deadline: dates && dates.length > 0 ? dates[0] : 'TBD'
            });
        }
    }

    if (actions.length === 0) {
        actions.push({ task: 'Follow up on discussion', owner: 'TBD', deadline: 'TBD' });
    }

    return actions;
}

// Get Risks (2)
function getRisks(text) {
    const risks = [];
    const keywords = ['risk', 'concern', 'issue', 'problem', 'delay'];
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 10);

    for (const s of sentences) {
        if (keywords.some(k => s.toLowerCase().includes(k))) {
            risks.push(s.substring(0, 150));
            if (risks.length >= 2) break;
        }
    }

    while (risks.length < 2) {
        risks.push(risks.length === 0
            ? 'Timeline delays if action items not completed'
            : 'Resource availability may impact delivery');
    }

    return risks.slice(0, 2);
}

// Get Follow-ups (2)
function getFollowups(text) {
    const followups = [];
    const keywords = ['follow up', 'next meeting', 'schedule', 'review'];
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 10);

    for (const s of sentences) {
        if (keywords.some(k => s.toLowerCase().includes(k))) {
            followups.push(s.substring(0, 150));
            if (followups.length >= 2) break;
        }
    }

    while (followups.length < 2) {
        followups.push(followups.length === 0
            ? 'Schedule follow-up meeting to review progress'
            : 'Send summary to all participants');
    }

    return followups.slice(0, 2);
}

// Display Results
function displayResults(data) {
    // Clear previous
    summaryList.innerHTML = '';
    actionItemsBody.innerHTML = '';
    risksList.innerHTML = '';
    followupList.innerHTML = '';

    // Summary
    data.summary.forEach(line => {
        const li = document.createElement('li');
        li.textContent = line;
        summaryList.appendChild(li);
    });

    // Actions
    data.actions.forEach(action => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${action.task}</td>
            <td>${action.owner}${action.owner === 'TBD' ? ' <span class="tbd-badge">TBD</span>' : ''}</td>
            <td>${action.deadline}${action.deadline === 'TBD' ? ' <span class="tbd-badge">TBD</span>' : ''}</td>
        `;
        actionItemsBody.appendChild(tr);
    });

    // Risks
    data.risks.forEach((risk, i) => {
        const div = document.createElement('div');
        div.className = 'risk-item';
        div.innerHTML = `
            <span class="risk-item-number">${i + 1}</span>
            <span>${risk}</span>
        `;
        risksList.appendChild(div);
    });

    // Follow-ups
    data.followups.forEach((followup, i) => {
        const div = document.createElement('div');
        div.className = 'followup-item';
        div.innerHTML = `
            <span class="followup-item-number">${i + 1}</span>
            <span>${followup}</span>
        `;
        followupList.appendChild(div);
    });

    // Show results
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Export
exportBtn.addEventListener('click', () => {
    const summary = Array.from(summaryList.children).map(li => li.textContent).join('\n');
    const actions = Array.from(actionItemsBody.children).map(tr => {
        const cells = tr.children;
        return `${cells[0].textContent} | ${cells[1].textContent} | ${cells[2].textContent}`;
    }).join('\n');
    const risks = Array.from(risksList.children).map(div => div.textContent.trim().substring(1)).join('\n');
    const followups = Array.from(followupList.children).map(div => div.textContent.trim().substring(1)).join('\n');

    const text = `MEETING NOTES SUMMARY
=====================

SUMMARY:
${summary}

ACTION ITEMS:
${actions}

RISKS:
${risks}

FOLLOW-UPS:
${followups}

Generated: ${new Date().toLocaleString()}`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meeting-notes-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    meetingNotesTextarea.focus();
});
