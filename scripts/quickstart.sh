#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="417"
SKILL_SLUG="doc-speech-keynote-talk-outline"
REPO_URL="https://github.com/vbc-official/doc-speech-keynote-talk-outline.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Talk Title & Core Thesis" "Working title and the single central takeaway the audience should remember."
  printf '  - %s: %s\n' "Audience & Event" "Conference/event name, audience expertise level, and what they care about."
  printf '  - %s: %s\n' "Time Slot" "Exact speaking duration (e.g., 5 min, 20 min, 35 min + 10 min Q&A)."
  printf '  - %s: %s\n' "Stories, Demos & Data" "Personal war stories, live/recorded demos, or key metrics to include."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Complete time-budgeted Talk Outline or Script with `[SLIDE]`, `[PAUSE]`, and `[DEMO]` cues."
  printf '%s\n' "2. [ ] 90-second opening hook and clearly stated Core Thesis."
  printf '%s\n' "3. [ ] Word count and section timings calibrated to ~130 WPM with 15% buffer."
  printf '%s\n' "4. [ ] Closing callback, actionable takeaway, and 3 prepared Q&A responses."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
