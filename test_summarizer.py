"""
Tests for the AI Note Summarizer
"""

from summarizer import NoteSummarizer
from sample_data import SAMPLE_NOTES_1, SAMPLE_NOTES_2, SAMPLE_NOTES_3


def test_meeting_summary_has_exactly_5_lines():
    """Test that meeting summary has exactly 5 lines"""
    summarizer = NoteSummarizer()
    
    # Test with sample 1
    result = summarizer.summarize(SAMPLE_NOTES_1)
    assert len(result['meeting_summary']) == 5, f"Expected 5 lines, got {len(result['meeting_summary'])}"
    
    # Test with sample 2
    result = summarizer.summarize(SAMPLE_NOTES_2)
    assert len(result['meeting_summary']) == 5, f"Expected 5 lines, got {len(result['meeting_summary'])}"
    
    # Test with sample 3 (short notes)
    result = summarizer.summarize(SAMPLE_NOTES_3)
    assert len(result['meeting_summary']) == 5, f"Expected 5 lines, got {len(result['meeting_summary'])}"
    
    print("✓ Meeting summary has exactly 5 lines")


def test_action_items_format():
    """Test that action items are in correct format (task, owner, deadline)"""
    summarizer = NoteSummarizer()
    
    # Test with sample 1
    result = summarizer.summarize(SAMPLE_NOTES_1)
    for item in result['action_items']:
        assert len(item) == 3, f"Expected tuple of 3 elements, got {len(item)}"
        assert isinstance(item[0], str), "Task should be a string"
        assert isinstance(item[1], str), "Owner should be a string"
        assert isinstance(item[2], str), "Deadline should be a string"
    
    print("✓ Action items are in correct format (task, owner, deadline)")


def test_identified_risks_has_exactly_2_items():
    """Test that identified risks has exactly 2 items"""
    summarizer = NoteSummarizer()
    
    # Test with sample 1
    result = summarizer.summarize(SAMPLE_NOTES_1)
    assert len(result['risks']) == 2, f"Expected 2 risks, got {len(result['risks'])}"
    
    # Test with sample 2
    result = summarizer.summarize(SAMPLE_NOTES_2)
    assert len(result['risks']) == 2, f"Expected 2 risks, got {len(result['risks'])}"
    
    # Test with sample 3 (no risks)
    result = summarizer.summarize(SAMPLE_NOTES_3)
    assert len(result['risks']) == 2, f"Expected 2 risks, got {len(result['risks'])}"
    
    print("✓ Identified risks has exactly 2 items")


def test_follow_up_actions_has_exactly_2_items():
    """Test that follow-up actions has exactly 2 items"""
    summarizer = NoteSummarizer()
    
    # Test with sample 1
    result = summarizer.summarize(SAMPLE_NOTES_1)
    assert len(result['follow_up_actions']) == 2, f"Expected 2 follow-up actions, got {len(result['follow_up_actions'])}"
    
    # Test with sample 2
    result = summarizer.summarize(SAMPLE_NOTES_2)
    assert len(result['follow_up_actions']) == 2, f"Expected 2 follow-up actions, got {len(result['follow_up_actions'])}"
    
    # Test with sample 3
    result = summarizer.summarize(SAMPLE_NOTES_3)
    assert len(result['follow_up_actions']) == 2, f"Expected 2 follow-up actions, got {len(result['follow_up_actions'])}"
    
    print("✓ Follow-up actions has exactly 2 items")


def test_formatted_output_structure():
    """Test that the formatted output has the correct structure"""
    summarizer = NoteSummarizer()
    result = summarizer.summarize(SAMPLE_NOTES_1)
    formatted = summarizer.format_output(result)
    
    # Check that all sections are present
    assert "Meeting Summary:" in formatted
    assert "Action Items:" in formatted
    assert "Identified Risks:" in formatted
    assert "Follow-up Actions:" in formatted
    
    # Check that action items use pipe delimiter
    if result['action_items']:
        for task, owner, deadline in result['action_items']:
            assert f"{task} | {owner} | {deadline}" in formatted
    
    print("✓ Formatted output has correct structure")


def test_all_samples():
    """Test all sample data"""
    summarizer = NoteSummarizer()
    
    print("\n=== Testing Sample 1 ===")
    result1 = summarizer.summarize(SAMPLE_NOTES_1)
    print(summarizer.format_output(result1))
    
    print("\n=== Testing Sample 2 ===")
    result2 = summarizer.summarize(SAMPLE_NOTES_2)
    print(summarizer.format_output(result2))
    
    print("\n=== Testing Sample 3 ===")
    result3 = summarizer.summarize(SAMPLE_NOTES_3)
    print(summarizer.format_output(result3))


if __name__ == "__main__":
    print("Running AI Note Summarizer Tests...\n")
    
    test_meeting_summary_has_exactly_5_lines()
    test_action_items_format()
    test_identified_risks_has_exactly_2_items()
    test_follow_up_actions_has_exactly_2_items()
    test_formatted_output_structure()
    
    print("\n" + "="*50)
    print("All tests passed! ✓")
    print("="*50)
    
    test_all_samples()
