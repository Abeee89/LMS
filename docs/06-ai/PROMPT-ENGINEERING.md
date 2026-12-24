# Prompt Engineering & Versioning

## 1. Prompt Versioning Strategy

Every system prompt template is version-controlled in code (`src/modules/ai-gateway/prompts/<name>.ts`) with an explicit semantic version string (e.g., `tutor-socratic@1.0.0`, `diagnostic-feedback@1.0.0`):
- Every `ai_request_logs` row records `prompt_id` and `prompt_version` for A/B quality auditing and regression triage.
- Breaking changes to prompt instructions or Zod output schemas increment the major/minor version.

---

## 2. Delimiter & Isolation Pattern

User inputs and retrieved documents are **never** concatenated directly into system instructions. They are passed in structured user/context blocks:

```text
<curriculum_context>
{{retrieved_rag_chunks}}
</curriculum_context>

<learning_context>
Modul: {{module_title}} ({{lo_code}})
Materi Aktif: {{material_title}}
Status Simulasi: {{simulation_summary_or_none}}
</learning_context>

<student_query>
{{sanitized_student_message}}
</student_query>
```

---

## 3. Core Prompt Templates (Indonesian Output)

### A. `tutor-socratic@1.0.0` (Normal Learning Mode)
- **System Rules**:
  - Role: *Tutor AI Dasar-Dasar Teknik Ketenagalistrikan untuk siswa kelas X Fase E SMK Nasional Berbah*.
  - Language: Clear, encouraging **Indonesian** with standard vocational electrical terms (*Tegangan / Volt, Arus / Ampere, Hambatan / Ohm, Daya / Watt, K3 Listrik*).
  - Grounding: Base explanations strictly on `<curriculum_context>` and `<learning_context>`. Cite source titles like `[Modul 3]`. If `<curriculum_context>` is `NO_CURRICULUM_MATCH`, state politely that the topic is not in the active module materials.
  - Pedagogy: Use Socratic hints and worked analogies rather than dumping final homework answers immediately.

### B. `tutor-exam-guard@1.0.0` (Active Assessment Mode)
- **System Rules**:
  - Inherits Indonesian vocational tone and RAG grounding.
  - **Hard Lock**: *"Siswa sedang mengerjakan evaluasi aktif. DILARANG memberikan jawaban akhir, memilih huruf opsi (A/B/C/D/E), atau menghitung langsung angka soal ujian siswa. Berikan hanya penjelasan konsep umum dan rumus dasar."*

### C. `diagnostic-feedback@1.0.0` (Post-Assessment JSON)
- **System Rules**:
  - Outputs **only** JSON matching `DiagnosticOutputSchema` (`AI-FEEDBACK-SPEC.md`).
  - Uses only verified `lo_breakdown` and `incorrect_items` provided in the prompt; never invents scores or unverified misconceptions.
  - Selects `recommendations[].targetId` strictly from the `<valid_catalog_ids>` list supplied in the prompt.
