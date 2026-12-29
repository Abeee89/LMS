# TEST PROMPT — C03-02 Application Layout

You are a Senior QA Engineer, Frontend Test Engineer, and Accessibility Test Specialist.

Conduct comprehensive testing of **C03-02 — Application Layout**.

## 1. Required Context

Read:

- [`AGENTS.md`](http://AGENTS.md)
- Approved SDD and relevant ADRs
- Approved M03 Implementation Plan
- M03 Chapter Map
- M03 Acceptance Criteria
- M03 Test Plan
- M03 Dependency Map
- C03-01 implementation, test, review, and approval artifacts
- C03-02 implementation report
- Application Layout documentation
- Navigation structure documentation
- Actual application layout source code
- Existing authentication and RBAC implementation
- Existing test conventions

Confirm that C03-02 Build Mode has received human approval.

If approval or required prerequisites are missing, stop and report the blocker.

## 2. Testing Rules

- Do not modify application source code.
- Do not modify routes or database schema.
- Do not introduce dependencies.
- Use isolated test accounts and environments.
- Do not use production credentials or data.
- Execute tests and report actual results.
- Do not fabricate test results.
- Mark unavailable tests as BLOCKED.

## 3. Application Shell Testing

Verify:

- Application shell renders correctly.
- Sidebar renders correctly.
- Header renders correctly.
- Main content area renders correctly.
- User profile area renders correctly.
- Shared Design System components are integrated correctly.
- Layout remains consistent across protected pages.
- Loading and error states behave correctly.

## 4. Role-Aware Navigation Testing

Use test accounts representing the approved roles.

Verify:

### Admin

- Admin sees the approved Admin navigation.
- Admin navigation destinations match the Authorization Matrix.

### Teacher

- Teacher sees the approved Teacher navigation.
- Teacher does not see restricted Admin navigation.

### Student

- Student sees the approved Student navigation.
- Student does not see restricted Admin or Teacher navigation.

### Authorization Regression

- Hiding navigation items does not replace server-side authorization.
- Unauthorized route access is still rejected.
- Client-side role manipulation does not grant access.
- Existing RBAC behavior remains intact.

## 5. Authentication and Session Testing

Verify:

- Authenticated users can access the approved application layout.
- Unauthenticated users are redirected or handled according to the approved architecture.
- Invalid sessions are handled safely.
- Logout uses the existing authentication flow.
- Logout invalidates the session according to approved behavior.
- Session secrets and tokens are not exposed in UI output.
- User profile information comes from the authenticated session.

## 6. Responsive Testing

Test the approved viewport sizes for:

- Desktop
- Tablet
- Mobile

Verify:

- Sidebar behavior.
- Header behavior.
- Main content adaptation.
- Mobile navigation opening and closing.
- Touch interactions.
- Keyboard interactions.
- No unintended horizontal overflow.
- No clipped navigation items.
- Content remains readable.

## 7. Accessibility Testing

Verify:

- Navigation landmarks.
- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Accessible navigation labels.
- Mobile drawer focus management.
- Appropriate ARIA attributes.
- Screen reader behavior.
- Heading hierarchy.
- Escape-key behavior where required by the approved interaction design.

## 8. Integration and Regression Testing

Verify:

- C03-01 Design System components work correctly within the application layout.
- Existing authentication pages remain functional.
- Existing protected routes remain functional.
- Existing RBAC behavior remains unchanged.
- Public routes remain accessible as intended.
- No route conflicts or unexpected redirects exist.

## 9. Test Execution

Run applicable:

- Unit tests
- Component tests
- Integration tests
- End-to-end tests
- Authorization tests
- Accessibility tests
- Responsive tests
- TypeScript checks
- Lint
- Build validation

For each test case, provide:

- Test ID
- Scenario
- Expected result
- Actual result
- Status: PASS, FAIL, or BLOCKED
- Evidence reference

## 10. Required Artifact

Create:

[`C03-02-TEST-REPORT.md`](http://C03-02-TEST-REPORT.md)

Include:

- Testing scope
- Test environment
- Application shell tests
- Role-aware navigation tests
- Authentication and session tests
- Responsive tests
- Accessibility tests
- Integration and regression tests
- Execution results
- Defects found
- Blocked tests
- Evidence references
- Final verdict

Choose one:

- PASS
- PASS WITH ISSUES
- FAIL
- BLOCKED

## 11. Documentation Updates

Update the approved testing log and project progress tracker.

Do not mark C03-02 as formally approved merely because tests pass.

## 12. Stop Condition

After testing:

- Summarize test coverage.
- Report failures and blockers.
- State whether C03-02 is ready for Code Review.
- Stop.

Do not modify source code.  
Do not begin Code Review automatically.  
Do not begin C03-03.  
Wait for explicit human approval.