// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "authentication-authorisation-and-identities",
    "title": "Authentication, authorisation, and identities",
    "pattern": "authentic|authoris|authoriz|identity",
    "explanation": "Authentication establishes which identity is making a request. Authorisation decides what that identity may do. An identity can represent a person or a workload. A valid login does not imply permission to read every table or perform every operation.",
    "example": "An application may authenticate successfully but receive a permission error when attempting to read a payroll table.",
    "reading": "https://www.postgresql.org/docs/current/client-authentication.html"
  },
  {
    "id": "rbac-and-least-privilege",
    "title": "RBAC and least privilege",
    "pattern": "RBAC|role|least.privilege|permission",
    "explanation": "RBAC means role-based access control: permissions are assigned to roles, then identities receive appropriate roles. Least privilege means granting only the access needed for a defined purpose and duration. Roles still need ownership and review.",
    "example": "A reporting reader normally needs selected read permissions, not the ability to drop tables or create privileged users.",
    "reading": "https://www.postgresql.org/docs/current/user-manag.html"
  },
  {
    "id": "service-identities-and-workload-ownership",
    "title": "Service identities and workload ownership",
    "pattern": "service.identit|workload|owner|consumer",
    "explanation": "A service identity represents software rather than an individual person. Its owner is accountable for its purpose, access, credentials, and retirement. Shared or unowned identities make it harder to attribute actions and safely remove access.",
    "example": "A scheduled ingestion job should have an identifiable owner and scoped access to its source and destination, rather than using an unrelated administrator’s account.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  },
  {
    "id": "secrets-references-and-secret-stores",
    "title": "Secrets, references, and secret stores",
    "pattern": "secret|credential|configuration|vault",
    "explanation": "A secret is a value such as a password or token whose disclosure can grant access. A secret store manages controlled retrieval and lifecycle. A reference identifies which secret to retrieve without embedding its value in source code. Environment variables are configuration transport, not automatically a secret-management system.",
    "example": "Store a reference such as the approved secret name in configuration; retrieve the value through the platform’s supported identity and access controls.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
  },
  {
    "id": "rotation-and-verified-consumers",
    "title": "Rotation and verified consumers",
    "pattern": "rotation|rotate|lifetime",
    "explanation": "Rotation replaces a credential or key according to a supported plan. A consumer is a system that uses it. Safe rotation coordinates new value availability, consumer adoption, verification, and old-value retirement, rather than only changing a stored value.",
    "example": "After issuing a new database credential, verify the scheduled jobs actually use it before revoking the previous credential under the approved transition plan.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
  },
  {
    "id": "encryption-at-rest-and-in-transit",
    "title": "Encryption at rest and in transit",
    "pattern": "encrypt|at.rest|transit|TLS",
    "explanation": "Encryption at rest protects stored representations under a key-management design. Encryption in transit protects communication between endpoints, commonly through TLS. Neither automatically decides which authenticated users may read data or prevents an authorised application from exposing it.",
    "example": "An encrypted storage volume can still serve readable records to an authorised application. That application’s access and logging policies remain necessary.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html"
  },
  {
    "id": "tls-certificates-hostname-checks-and-trust",
    "title": "TLS certificates, hostname checks, and trust",
    "pattern": "TLS|certificate|hostname|peer|transport",
    "explanation": "TLS can verify a peer using certificate identity and a trusted certificate chain. A hostname check ensures the certificate is for the intended destination. Merely negotiating encryption without the required identity checks can protect a connection to the wrong endpoint.",
    "example": "Use the driver’s documented certificate and hostname verification mode; investigate trust failures rather than disabling the checks to make a connection work.",
    "reading": "https://www.postgresql.org/docs/current/libpq-ssl.html"
  },
  {
    "id": "key-custody-and-recovery-dependencies",
    "title": "Key custody and recovery dependencies",
    "pattern": "key.custody|key|backup|recovery",
    "explanation": "Key custody defines who or what may manage and use encryption keys, with lifecycle and recovery responsibilities. A protected backup may be unusable without its required keys and permissions. Recovery plans must test those dependencies together.",
    "example": "A backup restore test should include access to its approved key-management path, rather than only copying the backup file.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html"
  },
  {
    "id": "classification-and-data-minimisation",
    "title": "Classification and data minimisation",
    "pattern": "classif|minimis|minimiz|necessary|sensitive",
    "explanation": "Classification assigns handling rules based on a dataset’s sensitivity and purpose. Data minimisation collects, copies, and retains only the fields and detail necessary for that purpose. A field being technically available does not establish a need to publish it.",
    "example": "A daily sales report may need a region and amount but no customer email, full address, or original private payload.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html"
  },
  {
    "id": "pseudonymisation-versus-anonymity",
    "title": "Pseudonymisation versus anonymity",
    "pattern": "pseudonym|anonymous|anonym",
    "explanation": "Pseudonymisation replaces identifying values with substitutes while some link or re-identification possibility remains. Anonymity requires a stronger assessment that people cannot reasonably be identified under the relevant context. Removing names alone does not establish that result.",
    "example": "A stable customer token can still link a person’s activity across datasets, especially if a separate mapping or identifying combinations remain available.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html"
  },
  {
    "id": "audit-events-redaction-and-evidence-protection",
    "title": "Audit events, redaction, and evidence protection",
    "pattern": "audit|redact|log|evidence",
    "explanation": "An audit event records a relevant action or access decision with enough context to investigate it. Redaction removes or masks disallowed content before exposure. Evidence protection includes access, delivery monitoring, retention, and recovery so records remain useful without creating a second data leak.",
    "example": "Record who accessed which approved resource and whether access was allowed; do not copy a password or full sensitive response into the audit message.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
  },
  {
    "id": "row-and-column-access-controls",
    "title": "Row and column access controls",
    "pattern": "row|column|filter|scope",
    "explanation": "Row controls restrict which records an identity may access. Column controls restrict which fields it may access. A display filter or omitted visual is not a server-side access boundary if the same identity can query the underlying unrestricted data.",
    "example": "A region filter in a report must not be mistaken for enforced database access limited to that region.",
    "reading": "https://www.postgresql.org/docs/current/ddl-rowsecurity.html"
  },
  {
    "id": "access-reviews-and-revocation",
    "title": "Access reviews and revocation",
    "pattern": "access.review|continued.need|revok",
    "explanation": "An access review checks whether an identity still needs its granted permissions, with an accountable decision and follow-up. Revocation removes access that is no longer justified. Approval in the past is not proof of a continuing business need.",
    "example": "A contractor whose project ended should not retain indefinite access merely because their original request was approved.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  },
  {
    "id": "lineage-ownership-and-data-contracts",
    "title": "Lineage, ownership, and data contracts",
    "pattern": "lineage|contract|govern|ownership",
    "explanation": "Lineage records where data came from and how it reached an output. Ownership identifies who can make and answer for decisions. A data contract records agreed meaning, quality, access, and lifecycle requirements so producers and consumers know their responsibilities.",
    "example": "Changing an email field can affect downstream logs, exports, and retention rules, so lineage helps find more than the immediate table reader.",
    "reading": "https://learn.microsoft.com/en-us/purview/data-governance-overview"
  },
  {
    "id": "retention-deletion-and-lifecycle",
    "title": "Retention, deletion, and lifecycle",
    "pattern": "retention|deletion|lifecycle",
    "explanation": "Retention defines how long particular data is needed or required under an applicable policy. Deletion is a controlled lifecycle process that must consider active stores, derived copies, backups, and lawful exceptions. Marking a row deleted in one screen does not prove all copies have been handled.",
    "example": "A documented policy should state what happens to source records, exported files, derived tables, and retained backups when a deletion is approved.",
    "reading": "https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html"
  },
  {
    "id": "incident-containment-recovery-and-explicit-approval",
    "title": "Incident containment, recovery, and explicit approval",
    "pattern": "incident|contain|publication|review|secure.change|approved",
    "explanation": "Containment limits ongoing harm; evidence preservation keeps information needed to understand what happened. Recovery verifies an acceptable operating state. An approval flag must represent a genuine explicit decision, not merely the presence of a field or a truthy text value.",
    "example": "{\"approved\": false} is evidence of a negative decision. The string \"false\" must not become an approval just because non-empty text is truthy in a model.",
    "reading": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  }
];
