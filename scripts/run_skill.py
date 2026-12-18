#!/usr/bin/env python3
"""Python runner and input validator for res-fact-checking-source-triangulation."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "456",
  "slug": "res-fact-checking-source-triangulation",
  "title": "Rigorous Fact-Checking via Primary Source Triangulation",
  "description": "Verifies factual claims, statistics, and quotes by tracing secondary assertions back to primary records and triangulating across independent authoritative sources.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Claims List",
      "detail": "Specific factual statements, numbers, dates, or quotes requiring verification."
    },
    {
      "field": "Original Draft or Context",
      "detail": "Document or context where the claims appear so intent and scope are preserved."
    },
    {
      "field": "Verification Standard",
      "detail": "Required rigor level (e.g., publication-grade legal/medical check vs. internal brief)."
    },
    {
      "field": "Available Access",
      "detail": "Known repositories, filings, databases, or constraints (e.g., paywalled journals)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Decompose Claims into Atomic Assertions",
      "actions": [
        "Break compound sentences into single, testable claims (entity, metric, value, geography, timeframe).",
        "Flag subjective opinions separately so fact-checking focuses on verifiable propositions."
      ]
    },
    {
      "stepTitle": "Trace to Primary Sources",
      "actions": [
        "Follow citation chains backward until reaching the originating dataset, regulatory filing, peer-reviewed paper, or official transcript.",
        "Flag 'dead-end' or circular citations where multiple outlets cite each other without an original source."
      ]
    },
    {
      "stepTitle": "Triangulate Across Independent Authorities",
      "actions": [
        "Cross-check the primary claim against at least one independent dataset or authoritative institution.",
        "Inspect methodology, denominators, currency/inflation adjustments, and date cutoffs for subtle mismatches."
      ]
    },
    {
      "stepTitle": "Assign Verification Verdicts",
      "actions": [
        "Classify each claim: Verified, Partially Verified (needs qualifier), Disputed, False/Fabricated, or Unverifiable.",
        "Draft exact corrected wording with proper qualifiers for any Partially Verified or Disputed claims."
      ]
    },
    {
      "stepTitle": "Compile Audit Log",
      "actions": [
        "Record primary source links, access dates, and exact excerpts supporting each verdict.",
        "Highlight high-risk unverified claims that must be removed or re-sourced prior to release."
      ]
    }
  ],
  "rules": [
    "Circular Citation Rule: Two articles quoting the same single press release count as one source, not two independent confirmations.",
    "Denominator Parity Check: Never compare or merge statistics with mismatched units, populations, or time windows without explicit conversion.",
    "Exactness Rule: If a primary source cannot be located, label the claim 'Unverified' rather than assuming secondary repetition makes it true."
  ],
  "pitfalls": [
    "Treating search-engine snippets or AI summaries as authoritative without opening the underlying primary document.",
    "Missing subtle scope shifts (e.g., global vs. US figure, revenue vs. GMV, nominal vs. real dollars).",
    "Leaving outdated statistics uncorrected when newer official releases exist."
  ],
  "checklist": [
    "Atomic claim inventory extracted from the target document.",
    "Verification ledger with status verdicts, primary source citations, and exact notes.",
    "Redlined corrections for any inaccurate, outdated, or over-broad claims.",
    "List of unverified claims flagged for removal or replacement."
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


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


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
