## AI Note Summarizer

A Python-based tool to automatically summarize meeting notes and extract key information in a structured format.

### Features

- **Meeting Summary**: Generates exactly 5 lines summarizing the key points of the meeting
- **Action Items**: Extracts and formats action items as: Task | Owner | Deadline
- **Identified Risks**: Identifies and lists 2 key risks from the meeting
- **Follow-up Actions**: Extracts 2 follow-up actions to be taken

### Installation

No external dependencies required. Uses Python standard library only.

```bash
python3 summarizer.py
```

### Usage

#### As a Python Module

```python
from summarizer import NoteSummarizer

# Your meeting notes
notes = """
Your meeting notes here...
"""

# Create summarizer instance
summarizer = NoteSummarizer()

# Generate summary
summary_data = summarizer.summarize(notes)

# Format and print output
formatted_output = summarizer.format_output(summary_data)
print(formatted_output)
```

#### Run the Demo

```bash
python3 summarizer.py
```

### Output Format

The tool generates output in the following format:

```
Meeting Summary:
1. [First key point]
2. [Second key point]
3. [Third key point]
4. [Fourth key point]
5. [Fifth key point]

Action Items:
[Task] | [Owner] | [Deadline]
[Task] | [Owner] | [Deadline]

Identified Risks:
1. [First risk]
2. [Second risk]

Follow-up Actions:
1. [First follow-up action]
2. [Second follow-up action]
```

### Example

Input meeting notes:
```
Project Kickoff Meeting - Q1 2026
The team discussed the new AI Note Summarizer project timeline and deliverables.
Key milestones were identified for the first quarter of 2026.
Budget allocation was approved by the steering committee.
Technical architecture and implementation approach were reviewed and finalized.

Action: Complete system design by John due 2026-02-15
Action: Set up development environment by Sarah due 2026-02-10

Risk: Timeline might be too aggressive given resource constraints.
Concern: Integration with existing systems may face compatibility issues.

Follow-up: Schedule weekly status meetings every Monday.
Next steps: Review and approve project charter by end of week.
```

Output:
```
Meeting Summary:
1. Project Kickoff Meeting - Q1 2026
2. The team discussed the new AI Note Summarizer project timeline and deliverables.
3. Key milestones were identified for the first quarter of 2026.
4. Budget allocation was approved by the steering committee.
5. Technical architecture and implementation approach were reviewed and finalized.

Action Items:
Complete system design | John | 2026-02-15
Set up development environment | Sarah | 2026-02-10

Identified Risks:
1. Risk: Timeline might be too aggressive given resource constraints.
2. Concern: Integration with existing systems may face compatibility issues.

Follow-up Actions:
1. Follow-up: Schedule weekly status meetings every Monday.
2. Next steps: Review and approve project charter by end of week.
```

### Requirements

- Python 3.6 or higher

### License

MIT License