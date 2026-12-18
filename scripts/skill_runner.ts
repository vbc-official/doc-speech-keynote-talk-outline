import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
