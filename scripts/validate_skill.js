#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
