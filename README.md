# Security & Governance

[Open the course](https://snowwulf96.github.io/security-and-governance/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Access control, secrets, encryption, auditing, and responsible data handling.

24 lessons across 8 modules. Each lesson includes a core explanation, a worked example, an exercise, hints, a solution, and a quiz. The course also has a searchable reference, downloads, and browser-local progress.

## Learning path

Useful first: [SQL Foundations](https://snowwulf96.github.io/sql-basics/), [Systems & Tooling](https://snowwulf96.github.io/systems-and-tooling/).

| Module | Topic | Lessons | Coverage |
| --- | --- | --- | --- |
| 1 | Identity and access | 3 | Authentication is not authorization; Give roles the permissions they need; Workloads need owned, reviewable identities |
| 2 | Secrets and configuration | 3 | Configuration is not a secret store; Track secret consumers and lifetime; Rotate through verified consumers |
| 3 | Encryption and trusted connections | 3 | At-rest protection and TLS cover different paths; A secure connection must verify its peer; Key custody and backup recovery belong together |
| 4 | Classify and minimise | 3 | Classification is a handling decision; Collect and publish only the necessary fields; Pseudonyms are not automatically anonymous |
| 5 | Audit without creating another data leak | 3 | Make an audit event explain a decision; Logs need an explicit data policy; Protect the evidence and its lifecycle |
| 6 | Scope data access and review it | 3 | Row filtering belongs to a trusted access context; Project approved columns and control underlying access; Access needs an owner, purpose, and continued need |
| 7 | Ownership, contracts, and lifecycle | 3 | Lineage tells you where a change can travel; A contract includes handling and ownership; Retention and deletion need a complete lifecycle |
| 8 | Secure change and incident response | 3 | Make security-relevant changes reviewable; Preserve evidence while containing the incident; Project: review a governed data publication |

## Practice environment

Browser exercises run locally in a pinned Pyodide 0.27.7 Python runtime, with SQLite when needed. They do not connect to a production database or cloud account. SQL practice uses SQLite; database-specific syntax and behaviour are labelled. Each run starts with fresh sample data and temporary files.

1 lessons also include explicitly labelled external-tool labs. Those need the named tool or platform and suitable access; they are not executed by the browser or the local curriculum test suite. Cloud labs may incur costs if you choose to run them.

Progress and drafts are saved in this browser only, without an account or cross-device sync. Clearing browser storage clears progress. Download code you want to retain. Do not paste secrets.

## Develop and verify

Use Node.js 22+ and Python 3 with SQLite. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The server prints a localhost URL. Serve over HTTP rather than opening index.html directly. GitHub Actions checks the course and deploys main-branch pushes to GitHub Pages.

Content is in curriculum.js. Branding is in course.js. Static output is built into dist/.

## Verification and limits

The recorded run passed 107 execution checks and 8 engine/metadata tests. See [REVIEW.md](REVIEW.md) and [verification.json](verification.json). These checks catch specified mistakes, not every possible incorrect program.

## Primary references

- [OWASP authentication guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [PostgreSQL object privileges](https://www.postgresql.org/docs/current/ddl-priv.html)
- [OWASP secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
- [OWASP transport-layer security](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html)
- [OWASP protected storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)
- [Microsoft Purview classification concepts](https://learn.microsoft.com/en-us/purview/data-classification-overview)
- [OWASP user privacy protection](https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html)
- [OWASP logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
- [Microsoft retention concepts](https://learn.microsoft.com/en-us/purview/retention)
- [PostgreSQL row-security policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [Microsoft data lineage concepts](https://learn.microsoft.com/en-us/purview/data-governance-classic-lineage-user-guide)
- [OWASP threat modelling](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html)
- [Microsoft incident operations](https://learn.microsoft.com/en-us/security/compass/incident-response-overview)
