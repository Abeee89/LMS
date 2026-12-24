# Seed Data Strategy

## 1. Purpose

Provide deterministic, idempotent seed scripts (`src/db/seed.ts`) for local development, automated testing, and initial pilot setup at **SMK Nasional Berbah (Grade X — Phase E, Basic Electricity)**.

---

## 2. Idempotent Seeding Rules

- Use `ON CONFLICT DO NOTHING` (or `ON CONFLICT DO UPDATE` on natural keys like `subjects.code`, `learning_objectives.code`, `simulations.code`, `badges.code`).
- Never seed hardcoded production Admin/Teacher passwords in git; read initial Admin credentials from environment variables (`SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`) in production/staging.

---

## 3. Seed Datasets

| Dataset | Environment | Contents |
| :--- | :--- | :--- |
| **1. Core Subject** | All | `subjects`: `EL-X-E` — *Basic Electricity* (Grade X, Phase E, SMK Nasional Berbah). |
| **2. Draft Learning Objectives** | All | `LO-01` through `LO-06` from [CURRICULUM-MAPPING.md](../01-discovery/CURRICULUM-MAPPING.md) with `validation_status = 'REQUIRING_SCHOOL_VALIDATION'`. |
| **3. Simulations & Badges** | All | `SIM-01`..`SIM-05` presets (`dc_ohms_law`, `series_parallel`, `multimeter`, `ac_waveform`) + initial gamification `badges`. |
| **4. Sample Accounts & Class** | Dev / Test Only | 1 Admin, 1 Teacher (`Bu Sari`), 3 Students (`Raka`, etc.), 1 Class (`X TITL 1`) with active `class_code` (e.g., `SMKNB26`). |
| **5. Sample Modules & MCQs** | Dev / Test / Pilot | 2–3 starter Basic Electricity modules + 10 sample MCQs with `question_options` (`is_correct` set) and `question_indicators`. |
