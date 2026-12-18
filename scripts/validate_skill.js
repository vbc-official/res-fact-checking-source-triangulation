#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
