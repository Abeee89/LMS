# M03 Risks and Blockers

| ID | Description | Impact | Likelihood | Mitigation | Chapter | Blocking |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `BLK-M01-03` | No isolated Neon dev/test branch | DB-backed routes and dashboards unverified at runtime | High | Provision isolated branch and run integration tests | All | YES |
| `RISK-M03-01` | Dashboard queries unverified against real data | Query or join errors at runtime | Medium | Integration test once DB available | C03-03, C03-04 | YES |
| `RISK-M03-02` | `drizzle-orm/neon-serverless` pool per request | Connection overhead | Medium | Reuse pooled client when runtime verified | C03-02–C03-04 | NO |
| `RISK-M03-03` | No independent code review performed this session | Findings may exist | High | Run Code Review Mode before acceptance | All | YES |
| `RISK-M03-04` | No E2E/accessibility automation installed | WCAG regressions undetected | Medium | Install Playwright + axe after approval | All | NO |
| `RISK-M03-05` | `C03-05` Student dashboard deferred | Student role lands on placeholder | Medium | Complete as its own chapter | C03-05 | NO |
| `RISK-M03-06` | Audit log table (`C01-03C`) absent | Admin audit section unavailable | Medium | Implement `C01-03C` | C03-03 | NO |
| `RISK-M03-07` | Docs tracker states historical `REJECTED` records | Tracker may conflict with new implementation | Medium | Update trackers honestly with new evidence | All | NO |
