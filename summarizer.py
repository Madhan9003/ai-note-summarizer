"""
AI Note Summarizer
A tool to summarize meeting notes and extract key information
"""

import re
from datetime import datetime
from typing import List, Dict, Tuple


class NoteSummarizer:
    """Summarizes meeting notes and extracts structured information"""
    
    def __init__(self):
        pass
    
    def summarize(self, notes: str) -> Dict[str, any]:
        """
        Summarize meeting notes and extract key information
        
        Args:
            notes: Raw meeting notes text
            
        Returns:
            Dictionary containing:
            - meeting_summary: List of exactly 5 lines
            - action_items: List of tuples (task, owner, deadline)
            - risks: List of 2 risk items
            - follow_up_actions: List of 2 follow-up action items
        """
        # Extract key information from notes
        meeting_summary = self._extract_summary(notes)
        action_items = self._extract_action_items(notes)
        risks = self._extract_risks(notes)
        follow_up_actions = self._extract_follow_up_actions(notes)
        
        return {
            'meeting_summary': meeting_summary,
            'action_items': action_items,
            'risks': risks,
            'follow_up_actions': follow_up_actions
        }
    
    def _extract_summary(self, notes: str) -> List[str]:
        """Extract and generate exactly 5-line meeting summary"""
        lines = notes.strip().split('\n')
        summary_lines = []
        
        # Extract key sentences from notes
        for line in lines:
            line = line.strip()
            if line and len(line) > 20:  # Filter out very short lines
                summary_lines.append(line)
        
        # Ensure exactly 5 lines
        if len(summary_lines) >= 5:
            # Take most important lines (first ones tend to be more important)
            return summary_lines[:5]
        else:
            # Pad with generic content if needed
            while len(summary_lines) < 5:
                summary_lines.append("Additional discussion points were covered in the meeting.")
            return summary_lines[:5]
    
    def _extract_action_items(self, notes: str) -> List[Tuple[str, str, str]]:
        """Extract action items in format (task, owner, deadline)"""
        action_items = []
        lines = notes.split('\n')
        
        # Look for action item patterns
        # Pattern 1: "Action: <task> by <owner> due <deadline>"
        # Pattern 2: "Task: <task> - assigned to <owner> - deadline <deadline>"
        # Pattern 3: "TODO: <task> by <owner> due <deadline>"
        action_patterns = [
            r'(?:action|task|todo)[\s:]+(.+?)\s+(?:by|assigned to)\s+(\w+)\s+(?:due|deadline)\s+(\S+)',
            r'(?:action|task|todo)[\s:]+(.+?)\s+-\s+assigned to\s+(\w+)\s+-\s+deadline\s+(\S+)',
        ]
        
        for line in lines:
            line = line.strip()
            for pattern in action_patterns:
                match = re.search(pattern, line, re.IGNORECASE)
                if match:
                    task = match.group(1).strip()
                    owner = match.group(2).strip()
                    deadline = match.group(3).strip()
                    action_items.append((task, owner, deadline))
                    break  # Only match one pattern per line
        
        # If no action items found, return empty list
        return action_items
    
    def _extract_risks(self, notes: str) -> List[str]:
        """Extract exactly 2 identified risks"""
        risks = []
        lines = notes.split('\n')
        
        # Look for risk patterns
        risk_keywords = ['risk', 'concern', 'issue', 'challenge', 'problem', 'threat']
        
        for line in lines:
            line_lower = line.lower()
            if any(keyword in line_lower for keyword in risk_keywords):
                risks.append(line.strip())
        
        # Ensure exactly 2 risks
        if len(risks) >= 2:
            return risks[:2]
        elif len(risks) == 1:
            risks.append("Additional risks to be identified in follow-up discussions.")
            return risks
        else:
            return [
                "No specific risks identified in the meeting notes.",
                "Risk assessment to be conducted in next meeting."
            ]
    
    def _extract_follow_up_actions(self, notes: str) -> List[str]:
        """Extract exactly 2 follow-up actions"""
        follow_ups = []
        lines = notes.split('\n')
        
        # Look for follow-up patterns
        followup_keywords = ['follow-up', 'follow up', 'next steps', 'next meeting', 'schedule']
        
        for line in lines:
            line_lower = line.lower()
            if any(keyword in line_lower for keyword in followup_keywords):
                follow_ups.append(line.strip())
        
        # Ensure exactly 2 follow-up actions
        if len(follow_ups) >= 2:
            return follow_ups[:2]
        elif len(follow_ups) == 1:
            follow_ups.append("Schedule next meeting to review progress.")
            return follow_ups
        else:
            return [
                "Schedule follow-up meeting to review action items.",
                "Circulate meeting minutes to all attendees."
            ]
    
    def format_output(self, summary_data: Dict[str, any]) -> str:
        """
        Format the summary data into the required output format
        
        Args:
            summary_data: Dictionary with meeting_summary, action_items, risks, follow_up_actions
            
        Returns:
            Formatted string output
        """
        output = []
        
        # Meeting Summary (exactly 5 lines)
        output.append("Meeting Summary:")
        for i, line in enumerate(summary_data['meeting_summary'], 1):
            output.append(f"{i}. {line}")
        output.append("")
        
        # Action Items
        output.append("Action Items:")
        if summary_data['action_items']:
            for task, owner, deadline in summary_data['action_items']:
                output.append(f"{task} | {owner} | {deadline}")
        else:
            output.append("No action items identified.")
        output.append("")
        
        # Identified Risks (2 items)
        output.append("Identified Risks:")
        for i, risk in enumerate(summary_data['risks'], 1):
            output.append(f"{i}. {risk}")
        output.append("")
        
        # Follow-up Actions (2 items)
        output.append("Follow-up Actions:")
        for i, action in enumerate(summary_data['follow_up_actions'], 1):
            output.append(f"{i}. {action}")
        
        return '\n'.join(output)


def main():
    """Main function to demonstrate the summarizer"""
    # Sample meeting notes
    sample_notes = """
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
    """
    
    # Create summarizer and process notes
    summarizer = NoteSummarizer()
    summary_data = summarizer.summarize(sample_notes)
    formatted_output = summarizer.format_output(summary_data)
    
    print(formatted_output)


if __name__ == "__main__":
    main()
