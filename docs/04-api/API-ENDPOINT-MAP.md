# API Endpoint Map

| Group | Method | Path | Allowed Roles | Rate Limit | Linked FR(s) |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **1. Auth** | `POST` | `/api/auth/sign-in/email` | Public | 10/min/IP | `FR-AUTH-003` |
| **1. Auth** | `POST` | `/api/auth/sign-out` | All Authenticated | Standard | `FR-AUTH-003` |
| **1. Auth** | `POST` | `/api/v1/auth/register-student` | Public | 10/min/IP | `FR-AUTH-002` |
| **2. Classes** | `GET` | `/api/v1/classes` | Admin, Teacher, Student | Standard | `FR-AUTH-001`, `FR-AUTH-004` |
| **2. Classes** | `POST` | `/api/v1/classes` | Teacher, Admin | Standard | `FR-AUTH-001` |
| **2. Classes** | `GET` | `/api/v1/classes/:classId` | Admin, Teacher (owner), Student (active enrolled) | Standard | `FR-AUTH-001`, `FR-AUTH-004` |
| **2. Classes** | `PATCH` | `/api/v1/classes/:classId` | Teacher (owner), Admin | Standard | `FR-AUTH-001` |
| **2. Classes** | `POST` | `/api/v1/classes/:classId/codes` | Teacher (owner), Admin | 30/min/user | `FR-AUTH-001` |
| **3. Enrollment** | `POST` | `/api/v1/enrollments` | Student | 10/min/user | `FR-AUTH-002` |
| **3. Enrollment** | `GET` | `/api/v1/classes/:classId/members` | Teacher (owner), Admin | Standard | `FR-AUTH-004` |
| **3. Enrollment** | `POST` | `/api/v1/classes/:classId/members/:studentId/remove` | Teacher (owner), Admin | Standard | `FR-AUTH-004` |
| **4. Materials** | `GET` | `/api/v1/modules` | Admin, Teacher, Student | Standard | `FR-LEARN-001`, `FR-LEARN-002` |
| **4. Materials** | `POST` | `/api/v1/modules` | Teacher, Admin | Standard | `FR-LEARN-002` |
| **4. Materials** | `POST` | `/api/v1/modules/:moduleId/materials` | Teacher (owner), Admin | Standard | `FR-LEARN-001`, `FR-LEARN-004` |
| **5. Assessments** | `GET` | `/api/v1/assessments` | Admin, Teacher, Student | Standard | `FR-ASSESS-001`, `FR-ASSESS-002` |
| **5. Assessments** | `POST` | `/api/v1/assessments` | Teacher (owner), Admin | Standard | `FR-ASSESS-002` |
| **5. Assessments** | `GET` | `/api/v1/assessments/:assessmentId` | Admin, Teacher, Student | Standard | `FR-ASSESS-001` |
| **6. Questions** | `POST` | `/api/v1/assessments/:assessmentId/questions` | Teacher (owner), Admin | Standard | `FR-ASSESS-001`, `FR-ASSESS-002` |
| **6. Questions** | `DELETE` | `/api/v1/questions/:questionId` | Teacher (owner), Admin | Standard | `FR-ASSESS-002` |
| **7. Submission** | `POST` | `/api/v1/assessments/:assessmentId/attempts` | Student (enrolled) | 30/min/user | `FR-ASSESS-001` |
| **7. Submission** | `POST` | `/api/v1/attempts/:attemptId/submit` | Student (owner) | 15/min/user | `FR-ASSESS-003` |
| **8. Results** | `GET` | `/api/v1/attempts/:attemptId/result` | Student (owner), Teacher (owner), Admin | Standard | `FR-ASSESS-003`, `FR-ASSESS-004` |
| **8. Results** | `GET` | `/api/v1/students/me/attempts` | Student | Standard | `FR-ASSESS-004` |
| **9. AI Feedback** | `GET` | `/api/v1/attempts/:attemptId/feedback` | Student (owner), Teacher (owner), Admin | Standard | `FR-AI-004` |
| **9. AI Feedback** | `GET` | `/api/v1/recommendations` | Student | Standard | `FR-AI-005` |
| **10. AI Tutor** | `POST` | `/api/v1/ai/tutor` | Student, Teacher | 20/min/user | `FR-AI-001`, `FR-AI-003` |
| **10. AI Tutor** | `GET` | `/api/v1/ai/conversations` | Student, Teacher | Standard | `FR-AI-001` |
| **11. Simulations** | `GET` | `/api/v1/simulations` | Admin, Teacher, Student | Standard | `FR-LEARN-005` |
| **11. Simulations** | `POST` | `/api/v1/simulations/:simulationId/attempts` | Student | 60/min/user | `FR-LEARN-005`, `FR-ADD-002` |
| **12. Analytics** | `GET` | `/api/v1/analytics/classes/:classId` | Teacher (owner), Admin | Standard | `FR-ADD-001` |
| **12. Analytics** | `GET` | `/api/v1/progress/me` | Student | Standard | `FR-ADD-002`, `FR-ADD-005` |
| **13. Admin** | `GET/POST/PATCH` | `/api/v1/admin/users` | Admin | Standard | `FR-AUTH-005` |
| **13. Admin** | `PUT` | `/api/v1/admin/ai-providers` | Admin | 20/min/user | `FR-AI-002` |
| **13. Admin** | `POST` | `/api/v1/admin/knowledge-documents` | Admin, Teacher | 10/min/user | `FR-AI-003` |
| **13. Admin** | `GET` | `/api/v1/admin/audit-logs` | Admin | Standard | `NFR-SEC-002` |
