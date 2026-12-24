# AI Diagnostic Feedback & Recommendation Specification

## 1. Execution Flow (`FR-AI-004`, `FR-AI-005`)

```mermaid
flowchart LR
    SUB["Deterministic Grading Saved<br/>(assessment_results + student_answers)"] --> AGG["Indicator & LO Aggregator<br/>(Pure TypeScript)"]
    AGG --> RAG["RAG Retrieval for Weak LOs<br/>(pgvector)"]
    RAG --> LLM["LLMGateway.generateObject()<br/>(Structured Output + Zod)"]
    LLM --> VAL["Post-Generation Grounding Validator"]
    VAL --> SAVE["Save ai_feedback &<br/>learning_recommendations"]
```

---

## 2. Input Assessment Data (Server-Verified Only)

The diagnostic service reads **only persisted database truth** for `attemptId`:
1. `assessment_results`: `total_score`, `max_score`, `percentage`, `passed`, `lo_breakdown`.
2. `student_answers` joined with `questions`, `question_options` (selected text vs. correct text), and `question_indicators` (`learning_objective_id`, `indicator_code`, `indicator_text`).
3. Existing catalog of `learning_modules` and `simulations` in the subject (used as an allowlist for valid recommendations).

---

## 3. Competency Indicator Analysis & Rules

- **Strength Identification**: Only `LO-xxx` / `IND-xx` items where deterministic accuracy `>= passing_score` (e.g., `≥ 75%`) may be listed as strengths.
- **Weakness Identification**: Only `LO-xxx` / `IND-xx` items with `>= 1` incorrect/skipped answer (`accuracy < 100%` or `< passing_score`) may be listed as weaknesses.
- **No Unsupported Misconceptions**: Every weakness narrative must cite the specific `indicator_code` / topic from the student's actual incorrect answers; if the student scored `100%`, `weaknesses` must be empty (`[]`).
- **Learning Recommendations (`FR-AI-005`)**: Each recommendation selects an existing `targetType` (`module` | `simulation` | `flashcard`) and `targetId` directly from the DB catalog—never fabricated URLs or nonexistent module IDs.

---

## 4. Structured Output Schema (Zod)

```typescript
const DiagnosticOutputSchema = z.object({
  strengths: z.array(z.object({
    loCode: z.string(),
    indicatorCode: z.string(),
    summaryId: z.string().min(10).max(300) // Indonesian
  })),
  weaknesses: z.array(z.object({
    loCode: z.string(),
    indicatorCode: z.string(),
    observedGapId: z.string().min(10).max(350), // Must align with wrong answers
    remediationTipId: z.string().min(10).max(300)
  })),
  narrativeFeedbackId: z.string().min(20).max(1200), // Encouraging Indonesian summary
  recommendations: z.array(z.object({
    targetType: z.enum(["module", "simulation"]),
    targetId: z.string().uuid(),
    reasonId: z.string().min(10).max(250)
  })).max(3)
});
```

---

## 5. Validation Rules Before Persistence

1. **Zod Schema Parse**: Reject malformed JSON or out-of-bounds strings; retry once on `LLMGateway` before marking `ai_feedback.status = 'failed'`.
2. **Truthfulness Cross-Check**:
   - Verify every `loCode` in `strengths` has verified accuracy `>= passing_score` in `lo_breakdown`.
   - Verify every `loCode` in `weaknesses` actually had `< 100%` accuracy in `lo_breakdown`.
   - Verify every `recommendations[].targetId` exists in the pre-fetched valid `learning_modules` / `simulations` allowlist.
3. **Failure Isolation**: If validation or LLM fails, `ai_feedback.status` becomes `'failed'` while deterministic `assessment_results` remain intact and visible to the student.
