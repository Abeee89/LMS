

Act as a Senior QA Engineer and Software Test Engineer.



\# TASK

Test and validate chapter C00-01.



\# TARGET

M00 – Project Foundation

C00-01 – Repository and Project Initialization



\# READ

\- AGENTS.md

\- docs/02-architecture/SDD.md

\- docs/10-tasks/milestones/M00/IMPLEMENTATION-PLAN.md

\- docs/10-tasks/milestones/M00/TASK-BREAKDOWN.md

\- docs/10-tasks/milestones/M00/TEST-PLAN.md

\- docs/10-tasks/milestones/M00/ACCEPTANCE-CRITERIA.md

\- Actual implementation files



\# TEST OBJECTIVES



Verify:



1\. Repository structure matches the approved project structure.

2\. Required configuration files exist.

3\. Configuration values follow approved conventions.

4\. No unnecessary dependencies were introduced.

5\. No existing user modifications were lost.

6\. Type checking passes if applicable.

7\. Linting passes if applicable.

8\. Applicable automated tests pass.

9\. Documentation reflects the actual implementation.

10\. No tasks from C00-02 or later chapters were implemented.



\# TEST EXECUTION



For each test:



\- Test ID

\- Test description

\- Preconditions

\- Test steps

\- Expected result

\- Actual result

\- Status

\- Evidence or command output



Execute the tests whenever possible.



Do not fabricate test results.



\# DEFECT MANAGEMENT



If a test fails:



\- Identify the root cause.

\- Classify the severity.

\- Identify the affected files.

\- Suggest a minimal fix.

\- Do not silently change approved architecture.

\- Do not proceed to the next chapter.



\# CREATE



Create or update:



docs/10-tasks/milestones/M00/C00-01-TEST-REPORT.md



Also update:

\- docs/10-tasks/PROGRESS.md

\- docs/10-tasks/IMPLEMENTATION-LOG.md



\# FINAL STATUS



Choose one:



\- PASS: All required tests and acceptance criteria pass.

\- FAIL: Critical required tests fail.

\- PARTIAL: Some tests pass, but some criteria remain incomplete.

\- BLOCKED: Testing cannot proceed due to missing prerequisites.



\# STOP



Do not implement C00-02.



Wait for human review and approval.



