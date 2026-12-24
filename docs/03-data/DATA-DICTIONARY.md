# Data Dictionary

## 1. PostgreSQL Enums & Status Fields

| Enum Name | Values | Used In |
| :--- | :--- | :--- |
| `user_role` | `admin`, `teacher`, `student` | `users.role` |
| `user_status` | `active`, `inactive`, `suspended` | `users.status` |
| `class_member_status` | `active`, `removed` | `class_members.status` |
| `publish_status` | `draft`, `published`, `archived` | `learning_modules.status`, `assessments.status` |
| `validation_status` | `REQUIRING_SCHOOL_VALIDATION`, `VALIDATED` | `learning_objectives.validation_status` |
| `material_type` | `text`, `diagram`, `video`, `pdf` | `learning_materials.type` |
| `attempt_status` | `in_progress`, `submitted`, `expired` | `assessment_attempts.status` |
| `ai_message_role` | `user`, `assistant`, `system` | `ai_messages.role` |
| `feedback_status` | `pending`, `completed`, `failed` | `ai_feedback.status` |
| `progress_status` | `not_started`, `in_progress`, `completed`, `mastered` | `learning_progress.status` |
| `notification_type` | `assessment_graded`, `diagnostic_ready`, `class_announcement`, `badge_unlocked`, `system` | `notifications.type` |

---

## 2. Identity & Classroom Tables

### `users`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `name` | `varchar(120)` | N | — | Full name |
| `email` | `varchar(255)` | N | — | Unique |
| `email_verified` | `boolean` | N | `false` | Better Auth field |
| `password_hash` | `text` | N | — | Salted KDF hash |
| `role` | `user_role` | N | `'student'` | RBAC role |
| `status` | `user_status` | N | `'active'` | Account state |
| `created_at` | `timestamptz` | N | `now()` | — |
| `updated_at` | `timestamptz` | N | `now()` | — |

### `sessions`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `user_id` | `uuid` | N | — | FK → `users.id` |
| `token` | `text` | N | — | Unique session token |
| `expires_at` | `timestamptz` | N | — | Expiry timestamp |
| `ip_address` | `varchar(45)` | Y | — | Client IP |
| `user_agent` | `text` | Y | — | Browser UA |
| `created_at` | `timestamptz` | N | `now()` | — |

### `classes`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `subject_id` | `uuid` | N | — | FK → `subjects.id` |
| `teacher_id` | `uuid` | N | — | FK → `users.id` (owner) |
| `name` | `varchar(120)` | N | — | e.g., `X TITL 1` |
| `academic_year` | `varchar(20)` | N | — | e.g., `2026/2027` |
| `is_active` | `boolean` | N | `true` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

### `class_codes`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `class_id` | `uuid` | N | — | FK → `classes.id` |
| `code` | `varchar(16)` | N | — | Unique alphanumeric code |
| `is_active` | `boolean` | N | `true` | Deactivated on regeneration |
| `max_uses` | `integer` | Y | — | Optional enrollment cap |
| `used_count` | `integer` | N | `0` | Incremented on join |
| `expires_at` | `timestamptz` | Y | — | Optional expiry |
| `created_by` | `uuid` | N | — | FK → `users.id` |
| `created_at` | `timestamptz` | N | `now()` | — |

### `class_members`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `class_id` | `uuid` | N | — | FK → `classes.id` |
| `student_id` | `uuid` | N | — | FK → `users.id` |
| `joined_via_code_id` | `uuid` | Y | — | FK → `class_codes.id` |
| `status` | `class_member_status` | N | `'active'` | — |
| `joined_at` | `timestamptz` | N | `now()` | — |

---

## 3. Curriculum & Simulation Tables

### `subjects`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `code` | `varchar(32)` | N | — | Unique, e.g., `EL-X-E` |
| `name` | `varchar(150)` | N | — | e.g., `Basic Electricity` |
| `grade_level` | `varchar(20)` | N | `'X'` | — |
| `phase` | `varchar(20)` | N | `'Phase E'` | — |
| `school_name` | `varchar(150)` | N | `'SMK Nasional Berbah'` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

### `learning_objectives`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `subject_id` | `uuid` | N | — | FK → `subjects.id` |
| `code` | `varchar(32)` | N | — | Unique per subject, e.g., `LO-01` |
| `title` | `varchar(200)` | N | — | — |
| `description` | `text` | N | — | — |
| `cp_reference` | `varchar(100)` | Y | — | Official CP code |
| `atp_reference` | `varchar(100)` | Y | — | Official ATP code |
| `validation_status` | `validation_status` | N | `'REQUIRING_SCHOOL_VALIDATION'` | — |
| `sort_order` | `integer` | N | `0` | — |

### `learning_modules`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `subject_id` | `uuid` | N | — | FK → `subjects.id` |
| `learning_objective_id` | `uuid` | N | — | FK → `learning_objectives.id` |
| `created_by` | `uuid` | N | — | FK → `users.id` |
| `title` | `varchar(200)` | N | — | — |
| `summary` | `text` | Y | — | — |
| `estimated_minutes` | `integer` | N | `30` | — |
| `sort_order` | `integer` | N | `0` | — |
| `status` | `publish_status` | N | `'draft'` | — |
| `created_at` | `timestamptz` | N | `now()` | — |
| `updated_at` | `timestamptz` | N | `now()` | — |

### `learning_materials`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `module_id` | `uuid` | N | — | FK → `learning_modules.id` |
| `title` | `varchar(200)` | N | — | — |
| `type` | `material_type` | N | `'text'` | — |
| `content_markdown` | `text` | Y | — | Rich text / formulas |
| `media_url` | `text` | Y | — | Diagram / video / PDF URL |
| `sort_order` | `integer` | N | `0` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

### `simulations`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `module_id` | `uuid` | N | — | FK → `learning_modules.id` |
| `code` | `varchar(32)` | N | — | Unique, e.g., `SIM-01` |
| `title` | `varchar(200)` | N | — | — |
| `description` | `text` | N | — | — |
| `engine_type` | `varchar(64)` | N | — | e.g., `dc_ohms_law`, `series_parallel`, `ac_waveform` |
| `default_config` | `jsonb` | N | `'{}'` | Initial $V, R, f$ parameters |
| `created_at` | `timestamptz` | N | `now()` | — |

### `simulation_attempts`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `simulation_id` | `uuid` | N | — | FK → `simulations.id` |
| `student_id` | `uuid` | N | — | FK → `users.id` |
| `input_state` | `jsonb` | N | `'{}'` | Last/submitted circuit inputs |
| `computed_output` | `jsonb` | N | `'{}'` | Deterministic outputs ($I, V, P$) |
| `completed` | `boolean` | N | `false` | Milestone reached |
| `duration_seconds` | `integer` | N | `0` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

---

## 4. Assessment & Scoring Tables

### `assessments`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `class_id` | `uuid` | N | — | FK → `classes.id` |
| `created_by` | `uuid` | N | — | FK → `users.id` (Teacher) |
| `title` | `varchar(200)` | N | — | — |
| `description` | `text` | Y | — | — |
| `passing_score` | `numeric(5,2)` | N | `75.00` | % threshold |
| `time_limit_minutes` | `integer` | Y | — | Null = untimed |
| `max_attempts` | `integer` | Y | — | Null = unlimited |
| `show_correct_after_submit` | `boolean` | N | `true` | Teacher review policy |
| `status` | `publish_status` | N | `'draft'` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

### `questions`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `assessment_id` | `uuid` | N | — | FK → `assessments.id` |
| `prompt` | `text` | N | — | Question stem |
| `image_url` | `text` | Y | — | Optional circuit diagram |
| `points` | `integer` | N | `1` | Deterministic weight |
| `sort_order` | `integer` | N | `0` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

### `question_options`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `question_id` | `uuid` | N | — | FK → `questions.id` |
| `label` | `varchar(8)` | N | — | `A`, `B`, `C`, `D`, `E` |
| `option_text` | `text` | N | — | — |
| `is_correct` | `boolean` | N | `false` | **Protected server-only answer key** |

### `question_indicators`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `question_id` | `uuid` | N | — | FK → `questions.id` |
| `learning_objective_id` | `uuid` | N | — | FK → `learning_objectives.id` |
| `indicator_code` | `varchar(32)` | N | — | e.g., `IND-03` |
| `indicator_text` | `text` | N | — | Measurable competency indicator |

### `assessment_attempts`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `assessment_id` | `uuid` | N | — | FK → `assessments.id` |
| `student_id` | `uuid` | N | — | FK → `users.id` |
| `attempt_number` | `integer` | N | `1` | Sequential per student+assessment |
| `status` | `attempt_status` | N | `'in_progress'` | — |
| `started_at` | `timestamptz` | N | `now()` | — |
| `submitted_at` | `timestamptz` | Y | — | Set on submission |

### `student_answers`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `attempt_id` | `uuid` | N | — | FK → `assessment_attempts.id` |
| `question_id` | `uuid` | N | — | FK → `questions.id` |
| `selected_option_id` | `uuid` | Y | — | FK → `question_options.id` (Null if skipped) |
| `is_correct_snapshot` | `boolean` | N | — | Deterministic evaluation snapshot |
| `points_awarded` | `integer` | N | `0` | — |
| `answered_at` | `timestamptz` | N | `now()` | — |

### `assessment_results`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `attempt_id` | `uuid` | N | — | Unique FK → `assessment_attempts.id` |
| `total_score` | `integer` | N | — | Earned points |
| `max_score` | `integer` | N | — | Total possible points |
| `percentage` | `numeric(5,2)` | N | — | `0.00` to `100.00` |
| `passed` | `boolean` | N | — | `percentage >= passing_score` |
| `lo_breakdown` | `jsonb` | N | `'{}'` | Per-LO accuracy summary |
| `graded_at` | `timestamptz` | N | `now()` | — |

---

## 5. AI, RAG & Diagnostics Tables

### `ai_feedback`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `attempt_id` | `uuid` | N | — | FK → `assessment_attempts.id` (Traceability) |
| `result_id` | `uuid` | Y | — | FK → `assessment_results.id` |
| `student_id` | `uuid` | N | — | FK → `users.id` |
| `provider_used` | `varchar(64)` | N | — | e.g., `gemini`, `openai` |
| `status` | `feedback_status` | N | `'pending'` | — |
| `summary_markdown` | `text` | Y | — | Diagnostic explanation |
| `weak_objectives` | `jsonb` | N | `'[]'` | Array of weak `LO` IDs |
| `created_at` | `timestamptz` | N | `now()` | — |

### `ai_conversations`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `user_id` | `uuid` | N | — | FK → `users.id` |
| `module_id` | `uuid` | Y | — | FK → `learning_modules.id` |
| `simulation_id` | `uuid` | Y | — | FK → `simulations.id` |
| `title` | `varchar(200)` | N | `'AI Tutor Session'` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

### `ai_messages`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `conversation_id` | `uuid` | N | — | FK → `ai_conversations.id` |
| `role` | `ai_message_role` | N | — | `user`, `assistant`, `system` |
| `content` | `text` | N | — | Message body |
| `citations` | `jsonb` | N | `'[]'` | Retrieved RAG chunk IDs/titles |
| `provider_used` | `varchar(64)` | Y | — | Null for user messages |
| `created_at` | `timestamptz` | N | `now()` | — |

### `knowledge_documents` *(pgvector RAG)*
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `module_id` | `uuid` | Y | — | FK → `learning_modules.id` |
| `title` | `varchar(200)` | N | — | — |
| `source_type` | `varchar(32)` | N | `'curriculum'` | — |
| `is_active` | `boolean` | N | `true` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

### `knowledge_chunks` *(pgvector RAG)*
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `document_id` | `uuid` | N | — | FK → `knowledge_documents.id` |
| `chunk_index` | `integer` | N | — | — |
| `content` | `text` | N | — | Chunk text |
| `embedding` | `vector(1536)` | N | — | Configurable dimension per `ADR-004` |
| `metadata` | `jsonb` | N | `'{}'` | `{ moduleId, loCode }` |

### `learning_recommendations` *(PRD `FR-AI-005`)*
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `student_id` | `uuid` | N | — | FK → `users.id` |
| `attempt_id` | `uuid` | Y | — | FK → `assessment_attempts.id` |
| `target_type` | `varchar(32)` | N | — | `module`, `simulation`, `flashcard` |
| `target_id` | `uuid` | N | — | Referenced resource ID |
| `reason` | `text` | N | — | Why recommended |
| `is_dismissed` | `boolean` | N | `false` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

---

## 6. Progress, Study Tools, Gamification & Governance Tables

### `learning_progress`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `student_id` | `uuid` | N | — | FK → `users.id` |
| `module_id` | `uuid` | Y | — | FK → `learning_modules.id` |
| `learning_objective_id` | `uuid` | Y | — | FK → `learning_objectives.id` |
| `status` | `progress_status` | N | `'not_started'` | — |
| `mastery_score` | `numeric(5,2)` | Y | — | Latest LO accuracy % |
| `updated_at` | `timestamptz` | N | `now()` | — |

### `notifications`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `user_id` | `uuid` | N | — | FK → `users.id` |
| `type` | `notification_type` | N | — | — |
| `title` | `varchar(200)` | N | — | — |
| `body` | `text` | N | — | — |
| `link_url` | `text` | Y | — | Deep link |
| `is_read` | `boolean` | N | `false` | — |
| `created_at` | `timestamptz` | N | `now()` | — |

### `audit_logs`
| Column | Type | Null | Default | Notes |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `uuid` | N | `gen_random_uuid()` | PK |
| `actor_id` | `uuid` | Y | — | FK → `users.id` (Null for system) |
| `action` | `varchar(100)` | N | — | e.g., `CLASS_CODE_CREATED`, `ASSESSMENT_SUBMITTED` |
| `entity_type` | `varchar(64)` | N | — | Table/domain name |
| `entity_id` | `uuid` | Y | — | Target record ID |
| `metadata` | `jsonb` | N | `'{}'` | Non-sensitive context |
| `ip_address` | `varchar(45)` | Y | — | — |
| `created_at` | `timestamptz` | N | `now()` | Immutable |

### Supporting Study & Gamification Tables (`PRD.md` `FR-ADD-004`, `FR-ADD-005`)
- `student_notes` (`id`, `student_id`, `module_id`, `title`, `content`, `created_at`, `updated_at`)
- `flashcard_decks` (`id`, `student_id`, `module_id`, `title`, `created_at`)
- `flashcards` (`id`, `deck_id`, `front_text`, `back_text`, `mastery_level`, `last_reviewed_at`)
- `user_xp` (`user_id` PK/FK, `total_xp`, `current_streak_days`, `last_activity_date`)
- `badges` (`id`, `code`, `name`, `description`, `criteria_json`)
- `user_badges` (`id`, `user_id`, `badge_id`, `earned_at`)
