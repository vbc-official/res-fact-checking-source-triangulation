#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="456"
SKILL_SLUG="res-fact-checking-source-triangulation"
REPO_URL="https://github.com/vbc-official/res-fact-checking-source-triangulation.git"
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
  printf '  - %s: %s\n' "Claims List" "Specific factual statements, numbers, dates, or quotes requiring verification."
  printf '  - %s: %s\n' "Original Draft or Context" "Document or context where the claims appear so intent and scope are preserved."
  printf '  - %s: %s\n' "Verification Standard" "Required rigor level (e.g., publication-grade legal/medical check vs. internal brief)."
  printf '  - %s: %s\n' "Available Access" "Known repositories, filings, databases, or constraints (e.g., paywalled journals)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Atomic claim inventory extracted from the target document."
  printf '%s\n' "2. [ ] Verification ledger with status verdicts, primary source citations, and exact notes."
  printf '%s\n' "3. [ ] Redlined corrections for any inaccurate, outdated, or over-broad claims."
  printf '%s\n' "4. [ ] List of unverified claims flagged for removal or replacement."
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
