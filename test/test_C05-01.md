```
Act as a Senior QA Engineer and Test Automation Engineer.

TASK:
Test M05 — C05-01.

MODE:
TEST MODE ONLY.

PRECONDITION:

Read:

- AGENTS.md
- Approved project documentation.
- Approved M05 implementation plan.
- C05-01 specification.
- C05-01 acceptance criteria.
- C05-01-BUILD-REPORT.md
- Relevant architecture and security documentation.
- Relevant database and API specifications.

Verify:

1. Build Mode reports READY FOR TEST.
2. Implementation matches approved requirements.
3. All chapter prerequisites are satisfied.

If the build is incomplete or blocked:
- Do not report PASS.
- Report BLOCKED or FAIL as appropriate.

PHASE 1 — FUNCTIONAL TESTING

Test every approved C05-01 acceptance criterion.

Verify:

- Expected user workflows.
- Valid input handling.
- Invalid input handling.
- Correct business-rule enforcement.
- Correct application responses.
- Loading, empty, error, and success states.
- Persistence and data retrieval, where applicable.

Do not require unapproved functionality.

PHASE 2 — AUTHENTICATION AND AUTHORIZATION

Where relevant, verify:

- Unauthenticated access is rejected.
- Authorized roles can access permitted features.
- Unauthorized roles are rejected.
- Server-side authorization is enforced.
- Client-side manipulation cannot bypass permissions.
- Direct API requests cannot bypass access controls.
- Cross-user and cross-class data isolation is maintained.

PHASE 3 — DATABASE AND API TESTING

Where applicable, verify:

- Data validation.
- Database relationships.
- Data integrity.
- Transaction behavior.
- Duplicate operation handling.
- API request and response contracts.
- Correct error handling.
- Unauthorized data access prevention.

PHASE 4 — SECURITY TESTING

Check relevant risks:

- IDOR.
- Injection.
- Invalid input.
- Sensitive information leakage.
- Unauthorized modification.
- Authentication bypass.
- Authorization bypass.
- External API misuse.
- Other risks identified in the approved M05 risk register.

If the chapter involves AI:

- Test untrusted input handling.
- Test prompt injection defenses.
- Verify that responses follow approved grounding rules.
- Verify that secrets and sensitive data are not exposed.

If the chapter involves electrical calculations:

- Verify calculation accuracy against independently
  established test cases.
- Test boundary values.
- Test invalid units and inputs.
- Verify that results are not silently rounded
  in ways that change educational correctness.

Only apply relevant tests.

PHASE 5 — REGRESSION TESTING

Verify that C05-01 does not break:

- Existing authentication.
- Existing RBAC.
- M04 functionality.
- Previously approved chapters.
- Existing database behavior.
- Other relevant application workflows.

PHASE 6 — EXECUTION

Run appropriate:

- Unit tests.
- Integration tests.
- API tests.
- Security tests.
- UI tests.
- End-to-end tests.
- TypeScript checks.
- Lint.
- Production build when appropriate.

Record actual execution results.

Do not fabricate evidence.
Do not modify source code to make tests pass.

PHASE 7 — TEST REPORT

Create:

docs/10-tasks/reports/C05-01-TEST-REPORT.md

Include:

1. Test objectives.
2. Environment.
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
C05-01 may proceed to Code Review.

If FAIL or BLOCKED:
Document required remediation.

Do not perform Code Review.
Do not grant Human Approval.
Do not start C05-02.

Wait for the next explicit instruction.
```