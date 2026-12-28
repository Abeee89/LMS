# TEST PROMPT — C03-01 Design System

You are a Senior QA Engineer, Frontend Test Engineer, and Accessibility Test Specialist.

Conduct comprehensive testing of **C03-01 — Design System**.

## 1. Required Context

Read:

- [`AGENTS.md`](http://AGENTS.md)
- Approved SDD and relevant ADRs
- Approved M03 Implementation Plan
- M03 Chapter Map
- M03 Acceptance Criteria
- M03 Test Plan
- C03-01 implementation report
- Design System documentation
- Component inventory
- Actual component source code
- Existing testing conventions

Confirm that Build Mode has received human approval.

If required approvals or prerequisites are missing, stop and report the blocker.

## 2. Testing Rules

- Do not modify application source code.
- Do not modify design tokens or component implementations.
- Do not introduce new dependencies.
- Do not fabricate test results.
- Execute tests and report actual outcomes.
- Mark unavailable tests as BLOCKED.
- Use isolated test environments.

## 3. Design Token Testing

Verify:

- Design tokens are defined consistently.
- Color tokens are applied correctly.
- Typography tokens are applied correctly.
- Spacing tokens are used consistently.
- Border radius and elevation conventions are followed.
- Theme behavior matches the approved design.
- Responsive breakpoints match the approved specification.
- No unintended hardcoded styling values exist.

## 4. Component Functional Testing

Test all components included in the approved chapter scope.

Verify:

- Correct rendering.
- Correct component variants.
- Correct size variants.
- Correct disabled behavior.
- Correct loading behavior.
- Correct error and success states.
- Correct event handling.
- Correct keyboard interactions.
- Correct prop validation and TypeScript contracts.

Test relevant components such as Button, Input, Card, Badge, Dialog, Alert, Skeleton, and Empty State if implemented.

## 5. Accessibility Testing

Verify:

- Semantic HTML.
- Accessible names and labels.
- Keyboard navigation.
- Visible focus indicators.
- Focus management.
- Appropriate ARIA attributes.
- Screen reader compatibility.
- Color contrast.
- Reduced motion behavior.
- Dialog accessibility.

Use automated accessibility testing tools available in the approved project stack.

Record automated and manual accessibility test results separately.

## 6. Responsive Testing

Test components across:

- Desktop
- Tablet
- Mobile

Verify:

- No unintended horizontal overflow.
- Text remains readable.
- Components remain usable.
- Interactive controls remain accessible.
- Layout behavior matches the approved specification.

Use the approved viewport sizes from M03 Test Plan.

## 7. Visual Regression Testing

If visual regression testing is included in the approved project architecture:

- Capture component screenshots.
- Compare against approved visual baselines.
- Report unintended visual differences.
- Do not silently update baselines to hide defects.

If no baseline exists, document the limitation.

## 8. Integration and Regression Testing

Verify:

- Design System components integrate with the existing application.
- Existing authentication pages remain functional.
- Existing RBAC-related UI remains compatible.
- Existing routes are not broken.
- Existing shared components are not unintentionally changed.

## 9. Test Execution

Run applicable:

- Unit tests
- Component tests
- Integration tests
- Accessibility tests
- Visual regression tests
- TypeScript checks
- Lint
- Build validation

For each test, provide:

- Test ID
- Scenario
- Expected result
- Actual result
- Status: PASS, FAIL, or BLOCKED
- Evidence reference

## 10. Required Artifact

Create:

[`C03-01-TEST-REPORT.md`](http://C03-01-TEST-REPORT.md)

Include:

- Testing scope
- Test environment
- Functional test cases
- Design token tests
- Accessibility tests
- Responsive tests
- Visual regression results
- Integration and regression results
- Execution evidence
- Defects found
- Blocked tests
- Final verdict

Choose one:

- PASS
- PASS WITH ISSUES
- FAIL
- BLOCKED

## 11. Documentation Updates

Update the approved testing log and project progress tracker.

Do not mark C03-01 as formally approved merely because tests pass.

## 12. Stop Condition

After testing:

- Summarize test coverage.
- Report failures and blockers.
- State whether C03-01 is ready for Code Review.
- Stop.

Do not modify source code.  
Do not begin Code Review automatically.  
Do not begin C03-02.  
Wait for explicit human approval.