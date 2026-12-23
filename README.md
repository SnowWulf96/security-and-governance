# Security & Governance

[Open the course](https://snowwulf96.github.io/security-and-governance/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Access control, secrets, encryption, auditing, and responsible data handling.

24 focused lessons in 8 modules, with 16 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice includes runnable examples, challenges, hints, solutions, and a quick concept question. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

Useful first: [SQL Foundations](https://snowwulf96.github.io/sql-basics/), [Systems & Tooling](https://snowwulf96.github.io/systems-and-tooling/).

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | Identity and access | Authentication is not authorization; Give roles the permissions they need; Workloads need owned, reviewable identities |
| 2 | Secrets and configuration | Configuration is not a secret store; Track secret consumers and lifetime; Rotate through verified consumers |
| 3 | Encryption and trusted connections | At-rest protection and TLS cover different paths; A secure connection must verify its peer; Key custody and backup recovery belong together |
| 4 | Classify and minimise | Classification is a handling decision; Collect and publish only the necessary fields; Pseudonyms are not automatically anonymous |
| 5 | Audit without creating another data leak | Make an audit event explain a decision; Logs need an explicit data policy; Protect the evidence and its lifecycle |
| 6 | Scope data access and review it | Row filtering belongs to a trusted access context; Project approved columns and control underlying access; Access needs an owner, purpose, and continued need |
| 7 | Ownership, contracts, and lifecycle | Lineage tells you where a change can travel; A contract includes handling and ownership; Retention and deletion need a complete lifecycle |
| 8 | Secure change and incident response | Make security-relevant changes reviewable; Preserve evidence while containing the incident; Project: review a governed data publication |

## Practice environment

Python and SQLite exercises run in pinned Pyodide 0.27.7 with fresh sample data. Vendor-specific syntax and platform labs are labelled. Browser models do not run DAX/M, Spark, Terraform, Kubernetes, Argo, or cloud administration.

1 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+ and Python 3 with SQLite. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

11 engine/metadata tests and 107 execution checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).
