# Structuring Memorable Conference Talks and Keynote Presentations (Cấu trúc bài nói chuyện hội nghị và diễn văn Keynote ấn tượng)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-speech-keynote-talk-outline` | **License:** MIT

- **EN:** Structures compelling conference talks, lightning talks, and keynotes with a strong opening hook, narrative arc, concrete demos/stories, pacing cues, and a memorable closing call to action.
- **VI:** **Cấu trúc bài nói chuyện hội nghị và diễn văn Keynote ấn tượng** - Xây dựng dàn ý bài thuyết trình hội nghị, lightning talk và keynote với mở đầu thu hút, mạch kể chuyện, demo thực tế, nhịp điệu trình bày và lời kêu gọi hành động.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Structuring Memorable Conference Talks and Keynote Presentations** (**Cấu trúc bài nói chuyện hội nghị và diễn văn Keynote ấn tượng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Drafting a CFP abstract and full talk outline for a technical or industry conference.
- Scripting a 5-minute lightning talk, 30-minute breakout session, or 45-minute keynote.
- Refining a meandering talk draft so it lands one unforgettable idea.

**Sample Prompts (EN / VI):**
- *"Use `doc-speech-keynote-talk-outline` to execute Structuring Memorable Conference Talks and Keynote Presentations for my current project."*
- *"Áp dụng skill `doc-speech-keynote-talk-outline` (Cấu trúc bài nói chuyện hội nghị và diễn văn Keynote ấn tượng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Structuring Memorable Conference Talks and Keynote Presentations."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- One Big Idea: if the audience remembers only one sentence a week later, build the entire talk around that sentence.
- Spoken rhythm, not essay prose: write short, punchy sentences meant to be heard aloud, with deliberate pauses and transitions.
- Contrast and story: alternate between tension (the problem/mistake) and resolution (the insight/demo) to sustain attention.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Talk Title & Core Thesis** | Working title and the single central takeaway the audience should remember. |
| **Audience & Event** | Conference/event name, audience expertise level, and what they care about. |
| **Time Slot** | Exact speaking duration (e.g., 5 min, 20 min, 35 min + 10 min Q&A). |
| **Stories, Demos & Data** | Personal war stories, live/recorded demos, or key metrics to include. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Talk Title & Core Thesis": "<Working title and the single central takeaway th>",
  "Audience & Event": "<Conference/event name, audience expertise level,>",
  "Time Slot": "<Exact speaking duration (e.g., 5 min, 20 min, 35>",
  "Stories, Demos & Data": "<Personal war stories, live/recorded demos, or ke>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Craft the 90-Second Opening Hook
  - Skip the 'Hi, I'm X, here is my bio' opener; start with a surprising stat, a relatable war story, or a provocative question.
  - State the Core Thesis clearly by minute 2 so the audience knows why this talk matters to them.

### Step 2: Map the 3-Act Narrative Arc with Time Budgets
  - Act 1 (20%): Setup, stakes, and why existing approaches fail.
  - Act 2 (55%): Core framework, 2-3 concrete examples or demos, and lessons learned (including what went wrong).
  - Act 3 (25%): Synthesis, actionable takeaways for Monday morning, and closing callback.

### Step 3: Script Transitions and Visual/Demo Cues
  - Write explicit transition lines between sections so the talk flows seamlessly.
  - Mark `[SLIDE]`, `[PAUSE 2s]`, and `[DEMO / BACKUP VIDEO]` cues in the speaker outline.

### Step 4: Design a Memorable Close
  - Callback to the opening story or question to give the talk a satisfying arc.
  - End with 1-3 concrete next steps (and a clean QR/link slide) rather than trailing off with 'So yeah, that's it... questions?'

### Step 5: Run a Spoken-Word Timing Check
  - Calculate word budget at ~130 words per minute for scripted sections, leaving a 15% buffer for audience reactions and demos.
  - Prepare 3 likely Q&A questions and concise 30-second answers.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Speaking Pace Formula: Target ~130 spoken words per minute (e.g., 2,600 words max for a 20-minute scripted talk).
- 10-Minute Reset Rule: Introduce a story, demo, or audience question every 7-10 minutes to re-engage attention.
- Zero Apology Opener: Never open with 'I threw these slides together last night' or 'This might be boring.'

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Spending 10 minutes on company background or agenda slides before getting to the point.
- [!] Packing 6 unrelated subtopics into a 25-minute slot instead of going deep on 3.
- [!] Relying on a fragile live demo without a pre-recorded backup video.

### Verification Checklist
- [ ] Complete time-budgeted Talk Outline or Script with `[SLIDE]`, `[PAUSE]`, and `[DEMO]` cues.
- [ ] 90-second opening hook and clearly stated Core Thesis.
- [ ] Word count and section timings calibrated to ~130 WPM with 15% buffer.
- [ ] Closing callback, actionable takeaway, and 3 prepared Q&A responses.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-speech-keynote-talk-outline.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-speech-keynote-talk-outline` (Windows) or `~/.gemini/config/plugins/doc-speech-keynote-talk-outline` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-speech-keynote-talk-outline/` into `.agents/skills/doc-speech-keynote-talk-outline` or `.claude/skills/doc-speech-keynote-talk-outline`.

### Repository Layout / Cấu trúc tệp
```text
doc-speech-keynote-talk-outline/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-speech-keynote-talk-outline/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
