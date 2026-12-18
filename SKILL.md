---
name: res-fact-checking-source-triangulation
description: >-
  Use when: Auditing high-stakes reports, pitch decks, AI-generated summaries, or external articles before publication or executive use. Verifies factual claims, statistics, and quotes by tracing secondary assertions back to primary records and triangulating across independent authoritative sources. Produces: Atomic claim inventory extracted from the target document. | Kích hoạt khi cần: Kiểm chứng thông tin chặt chẽ qua tam giác hóa nguồn gốc - Xác minh tuyên bố thực tế, số liệu thống kê và trích dẫn bằng cách truy ngược từ nguồn thứ cấp về hồ sơ gốc và đối chiếu chéo qua nhiều nguồn uy tín độc lập..
---

# Rigorous Fact-Checking via Primary Source Triangulation (Kiểm chứng thông tin chặt chẽ qua tam giác hóa nguồn gốc)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-fact-checking-source-triangulation`
> **VI Summary:** Xác minh tuyên bố thực tế, số liệu thống kê và trích dẫn bằng cách truy ngược từ nguồn thứ cấp về hồ sơ gốc và đối chiếu chéo qua nhiều nguồn uy tín độc lập.

## 1. When to Use / Khi nào kích hoạt
- Auditing high-stakes reports, pitch decks, AI-generated summaries, or external articles before publication or executive use.
- Resolving discrepancies when two reports cite conflicting numbers for the same metric.
- Detecting circular citations, fabricated statistics, or out-of-context quotes.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Primary Source Priority: Never rely on a blog post, news summary, or secondary citation when the original dataset, filing, or paper is accessible.
- Independent Triangulation: Require at least two independent primary or authoritative sources for critical factual claims.
- Chain-of-Custody Transparency: Log exact URLs, publication dates, page/table numbers, and definitions for every verified number.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Claims List** | Specific factual statements, numbers, dates, or quotes requiring verification. |
| **Original Draft or Context** | Document or context where the claims appear so intent and scope are preserved. |
| **Verification Standard** | Required rigor level (e.g., publication-grade legal/medical check vs. internal brief). |
| **Available Access** | Known repositories, filings, databases, or constraints (e.g., paywalled journals). |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Circular Citation Rule: Two articles quoting the same single press release count as one source, not two independent confirmations.
- Denominator Parity Check: Never compare or merge statistics with mismatched units, populations, or time windows without explicit conversion.
- Exactness Rule: If a primary source cannot be located, label the claim 'Unverified' rather than assuming secondary repetition makes it true.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Treating search-engine snippets or AI summaries as authoritative without opening the underlying primary document.
- [!] Missing subtle scope shifts (e.g., global vs. US figure, revenue vs. GMV, nominal vs. real dollars).
- [!] Leaving outdated statistics uncorrected when newer official releases exist.

### Verification Checklist
- [ ] Atomic claim inventory extracted from the target document.
- [ ] Verification ledger with status verdicts, primary source citations, and exact notes.
- [ ] Redlined corrections for any inaccurate, outdated, or over-broad claims.
- [ ] List of unverified claims flagged for removal or replacement.
