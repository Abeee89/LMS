```
Act as a Senior QA Engineer and Test Automation Engineer.

TASK:
Test M05 — C05-02.

MODE:
TEST MODE ONLY.

PRECONDITION:

Read:

- AGENTS.md
- Approved project documentation.
- Approved M05 implementation plan.
- C05-02 specification.
- C05-02 acceptance criteria.
- C05-02-BUILD-REPORT.md
- C05-01 approval records.
- Relevant architecture documentation.
- Relevant database and API specifications.
- M05 risk register.

Verify:

1. C05-02 Build Mode reports READY FOR TEST.
2. C05-01 formal approval exists.
3. C05-02 dependencies are satisfied.
4. Implementation follows the approved specification.

If any precondition is missing:
- Report BLOCKED.
- Do not report PASS.

PHASE 1 — FUNCTIONAL TESTING

Test every mandatory C05-02 acceptance criterion.

Verify:

- Approved user workflows.
- Correct business-rule enforcement.
- Valid and invalid input handling.
- Correct application responses.
- Data persistence and retrieval, where applicable.
- Loading, empty, error, and success states.

Do not test or require unapproved functionality.

PHASE 2 — AUTHENTICATION AND AUTHORIZATION

Where relevant, verify:

- Unauthenticated requests are rejected.
- Authorized users have the correct permissions.
- Unauthorized roles are denied.
- Server-side authorization is enforced.
- Client-side manipulation cannot bypass permissions.
- Direct API requests cannot bypass access control.
- Cross-user and cross-class data isolation is maintained.

PHASE 3 — DATABASE AND API TESTING

Where applicable, verify:

- Data integrity.
- Relationship consistency.
- Transaction behavior.
- Duplicate operation handling.
- Input validation.
- API contract compliance.
- Correct error handling.
- Unauthorized data access prevention.

PHASE 4 — SECURITY TESTING

Test relevant threats:

- IDOR.
- Injection.
- Invalid input.
- Sensitive information leakage.
- Authentication bypass.
- Authorization bypass.
- Unauthorized modification.
- External service misuse.

If AI functionality is involved, additionally verify:

- Prompt injection handling.
- Untrusted input handling.
- Approved grounding requirements.
- Sensitive information protection.
- AI output behavior against approved requirements.

If electrical calculations are involved, additionally verify:

- Formula correctness.
- Unit consistency.
- Boundary values.
- Invalid input handling.
- Numerical precision.

Only apply relevant scenarios.

PHASE 5 — REGRESSION TESTING

Verify that C05-02 does not break:

- C05-01.
- Previously approved M04 functionality.
- Authentication.
- RBAC.
- Relevant existing APIs.
- Existing database behavior.

PHASE 6 — TEST EXECUTION

Run applicable:

- Unit tests.
- Integration tests.
- API tests.
- Authorization tests.
- Security tests.
- UI tests.
- End-to-end tests.
- TypeScript checks.
- Lint.
- Production build when appropriate.

Record actual execution results.

Do not fabricate test evidence.
Do not modify application source code to make tests pass.

PHASE 7 — TEST REPORT

Create:

docs/10-tasks/reports/C05-02-TEST-REPORT.md

Include:

1. Test objectives.
2. Test environment.
3. Prerequisites.
4. Test cases.
5. Expected results.
6. Actual results.
7. Passed cases.
8. Failed cases.
9. Blocked cases.
10. Security findings.
11. Regression findings.
12. Evidence and logs.
13. Final verdict.

FINAL VERDICT:

- PASS
- FAIL
- BLOCKED

PASS requires all mandatory acceptance criteria
and critical security requirements to pass.

If PASS:
C05-02 may proceed to Code Review.

If FAIL or BLOCKED:
Document findings and required remediation.

Do not perform Code Review.
Do not grant Human Approval.
Do not start C05-03.

Wait for the next explicit instruction.
```