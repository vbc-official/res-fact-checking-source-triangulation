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
