

Act as a Senior QA Engineer and AI Agent Workflow Validation Engineer.



\# TASK

Test and validate C00-03.



\# TARGET

M00 – Project Foundation

C00-03 – AI Agent Workflow and Instruction Setup



\# READ



\- AGENTS.md

\- docs/08-workflow/AI-AGENT-WORKFLOW.md

\- docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md

\- docs/10-tasks/milestones/M00/IMPLEMENTATION-PLAN.md

\- docs/10-tasks/milestones/M00/TASK-BREAKDOWN.md

\- docs/10-tasks/milestones/M00/TEST-PLAN.md

\- docs/10-tasks/milestones/M00/ACCEPTANCE-CRITERIA.md

\- C00-03 implementation files



\# TEST OBJECTIVES



Verify:



1\. AGENTS.md contains clear project instructions.

2\. Agent roles have clear responsibilities.

3\. Plan, Build, Test, and Review workflows are consistent.

4\. Human approval gates are preserved.

5\. Commands reference the correct documentation.

6\. Commands enforce chapter boundaries.

7\. Token-efficient context loading is defined.

8\. Documentation update workflow is defined.

9\. Progress tracking workflow is defined.

10\. Resume workflow can recover project state from documentation.

11\. Instructions do not conflict with the approved SDD.

12\. No tasks outside C00-03 were implemented.



\# VALIDATION



Where practical:



\- Validate Markdown syntax.

\- Validate internal relative links.

\- Check referenced files and directories.

\- Check command naming consistency.

\- Check duplicate or contradictory instructions.

\- Check that tool-specific instructions are accurate.

\- Verify that commands do not assume unavailable tools.



Do not claim that a workflow was executed if it was only inspected.



\# CREATE



Create:



docs/10-tasks/milestones/M00/C00-03-TEST-REPORT.md



Update:



\- docs/10-tasks/PROGRESS.md

\- docs/10-tasks/IMPLEMENTATION-LOG.md



\# FINAL STATUS



Choose:



\- PASS

\- FAIL

\- PARTIAL

\- BLOCKED



Provide test evidence and actual results.



STOP.



Do not implement C00-04.

Wait for human approval.



