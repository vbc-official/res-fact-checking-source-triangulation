# Rigorous Fact-Checking via Primary Source Triangulation (Kiểm chứng thông tin chặt chẽ qua tam giác hóa nguồn gốc)

> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-fact-checking-source-triangulation` | **License:** MIT

- **EN:** Verifies factual claims, statistics, and quotes by tracing secondary assertions back to primary records and triangulating across independent authoritative sources.
- **VI:** **Kiểm chứng thông tin chặt chẽ qua tam giác hóa nguồn gốc** - Xác minh tuyên bố thực tế, số liệu thống kê và trích dẫn bằng cách truy ngược từ nguồn thứ cấp về hồ sơ gốc và đối chiếu chéo qua nhiều nguồn uy tín độc lập.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Rigorous Fact-Checking via Primary Source Triangulation** (**Kiểm chứng thông tin chặt chẽ qua tam giác hóa nguồn gốc**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Auditing high-stakes reports, pitch decks, AI-generated summaries, or external articles before publication or executive use.
- Resolving discrepancies when two reports cite conflicting numbers for the same metric.
- Detecting circular citations, fabricated statistics, or out-of-context quotes.

**Sample Prompts (EN / VI):**
- *"Use `res-fact-checking-source-triangulation` to execute Rigorous Fact-Checking via Primary Source Triangulation for my current project."*
- *"Áp dụng skill `res-fact-checking-source-triangulation` (Kiểm chứng thông tin chặt chẽ qua tam giác hóa nguồn gốc) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Rigorous Fact-Checking via Primary Source Triangulation."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Primary Source Priority: Never rely on a blog post, news summary, or secondary citation when the original dataset, filing, or paper is accessible.
- Independent Triangulation: Require at least two independent primary or authoritative sources for critical factual claims.
- Chain-of-Custody Transparency: Log exact URLs, publication dates, page/table numbers, and definitions for every verified number.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Claims List** | Specific factual statements, numbers, dates, or quotes requiring verification. |
| **Original Draft or Context** | Document or context where the claims appear so intent and scope are preserved. |
| **Verification Standard** | Required rigor level (e.g., publication-grade legal/medical check vs. internal brief). |
| **Available Access** | Known repositories, filings, databases, or constraints (e.g., paywalled journals). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Claims List": "<Specific factual statements, numbers, dates, or >",
  "Original Draft or Context": "<Document or context where the claims appear so i>",
  "Verification Standard": "<Required rigor level (e.g., publication-grade le>",
  "Available Access": "<Known repositories, filings, databases, or const>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Decompose Claims into Atomic Assertions
  - Break compound sentences into single, testable claims (entity, metric, value, geography, timeframe).
  - Flag subjective opinions separately so fact-checking focuses on verifiable propositions.

### Step 2: Trace to Primary Sources
  - Follow citation chains backward until reaching the originating dataset, regulatory filing, peer-reviewed paper, or official transcript.
  - Flag 'dead-end' or circular citations where multiple outlets cite each other without an original source.

### Step 3: Triangulate Across Independent Authorities
  - Cross-check the primary claim against at least one independent dataset or authoritative institution.
  - Inspect methodology, denominators, currency/inflation adjustments, and date cutoffs for subtle mismatches.

### Step 4: Assign Verification Verdicts
  - Classify each claim: Verified, Partially Verified (needs qualifier), Disputed, False/Fabricated, or Unverifiable.
  - Draft exact corrected wording with proper qualifiers for any Partially Verified or Disputed claims.

### Step 5: Compile Audit Log
  - Record primary source links, access dates, and exact excerpts supporting each verdict.
  - Highlight high-risk unverified claims that must be removed or re-sourced prior to release.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Circular Citation Rule: Two articles quoting the same single press release count as one source, not two independent confirmations.
- Denominator Parity Check: Never compare or merge statistics with mismatched units, populations, or time windows without explicit conversion.
- Exactness Rule: If a primary source cannot be located, label the claim 'Unverified' rather than assuming secondary repetition makes it true.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Treating search-engine snippets or AI summaries as authoritative without opening the underlying primary document.
- [!] Missing subtle scope shifts (e.g., global vs. US figure, revenue vs. GMV, nominal vs. real dollars).
- [!] Leaving outdated statistics uncorrected when newer official releases exist.

### Verification Checklist
- [ ] Atomic claim inventory extracted from the target document.
- [ ] Verification ledger with status verdicts, primary source citations, and exact notes.
- [ ] Redlined corrections for any inaccurate, outdated, or over-broad claims.
- [ ] List of unverified claims flagged for removal or replacement.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/res-fact-checking-source-triangulation.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\res-fact-checking-source-triangulation` (Windows) or `~/.gemini/config/plugins/res-fact-checking-source-triangulation` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/res-fact-checking-source-triangulation/` into `.agents/skills/res-fact-checking-source-triangulation` or `.claude/skills/res-fact-checking-source-triangulation`.

### Repository Layout / Cấu trúc tệp
```text
res-fact-checking-source-triangulation/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/res-fact-checking-source-triangulation/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
