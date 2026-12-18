#!/usr/bin/env python3
"""Python runner and input validator for doc-speech-keynote-talk-outline."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "417",
  "slug": "doc-speech-keynote-talk-outline",
  "title": "Structuring Memorable Conference Talks and Keynote Presentations",
  "description": "Structures compelling conference talks, lightning talks, and keynotes with a strong opening hook, narrative arc, concrete demos/stories, pacing cues, and a memorable closing call to action.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Talk Title & Core Thesis",
      "detail": "Working title and the single central takeaway the audience should remember."
    },
    {
      "field": "Audience & Event",
      "detail": "Conference/event name, audience expertise level, and what they care about."
    },
    {
      "field": "Time Slot",
      "detail": "Exact speaking duration (e.g., 5 min, 20 min, 35 min + 10 min Q&A)."
    },
    {
      "field": "Stories, Demos & Data",
      "detail": "Personal war stories, live/recorded demos, or key metrics to include."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Craft the 90-Second Opening Hook",
      "actions": [
        "Skip the 'Hi, I'm X, here is my bio' opener; start with a surprising stat, a relatable war story, or a provocative question.",
        "State the Core Thesis clearly by minute 2 so the audience knows why this talk matters to them."
      ]
    },
    {
      "stepTitle": "Map the 3-Act Narrative Arc with Time Budgets",
      "actions": [
        "Act 1 (20%): Setup, stakes, and why existing approaches fail.",
        "Act 2 (55%): Core framework, 2-3 concrete examples or demos, and lessons learned (including what went wrong).",
        "Act 3 (25%): Synthesis, actionable takeaways for Monday morning, and closing callback."
      ]
    },
    {
      "stepTitle": "Script Transitions and Visual/Demo Cues",
      "actions": [
        "Write explicit transition lines between sections so the talk flows seamlessly.",
        "Mark `[SLIDE]`, `[PAUSE 2s]`, and `[DEMO / BACKUP VIDEO]` cues in the speaker outline."
      ]
    },
    {
      "stepTitle": "Design a Memorable Close",
      "actions": [
        "Callback to the opening story or question to give the talk a satisfying arc.",
        "End with 1-3 concrete next steps (and a clean QR/link slide) rather than trailing off with 'So yeah, that's it... questions?'"
      ]
    },
    {
      "stepTitle": "Run a Spoken-Word Timing Check",
      "actions": [
        "Calculate word budget at ~130 words per minute for scripted sections, leaving a 15% buffer for audience reactions and demos.",
        "Prepare 3 likely Q&A questions and concise 30-second answers."
      ]
    }
  ],
  "rules": [
    "Speaking Pace Formula: Target ~130 spoken words per minute (e.g., 2,600 words max for a 20-minute scripted talk).",
    "10-Minute Reset Rule: Introduce a story, demo, or audience question every 7-10 minutes to re-engage attention.",
    "Zero Apology Opener: Never open with 'I threw these slides together last night' or 'This might be boring.'"
  ],
  "pitfalls": [
    "Spending 10 minutes on company background or agenda slides before getting to the point.",
    "Packing 6 unrelated subtopics into a 25-minute slot instead of going deep on 3.",
    "Relying on a fragile live demo without a pre-recorded backup video."
  ],
  "checklist": [
    "Complete time-budgeted Talk Outline or Script with `[SLIDE]`, `[PAUSE]`, and `[DEMO]` cues.",
    "90-second opening hook and clearly stated Core Thesis.",
    "Word count and section timings calibrated to ~130 WPM with 15% buffer.",
    "Closing callback, actionable takeaway, and 3 prepared Q&A responses."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
