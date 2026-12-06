# Cardiology Masterclass — Security Specification & Data Invariants

## 1. Independent Data Isolation Architecture
- **Dedicated Firestore Database**: `ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb` (physically distinct from the original Nephrology Masterclass Firestore database).
- **Strict Collection Namespace**: Every Firestore collection is prefixed with `cardio_*`. All non-`cardio_*` paths are blocked by the global default-deny catch-all (`match /{document=**} { allow read, write: if false; }`).
- **Browser Storage Namespace**: All local/session storage keys use the `cm_*` prefix so local guest state never collides with Nephrology `nm_*` keys.
- **Phase 2 Isolation Verification**: Live Firestore writes are enabled **strictly** after `verifyCardiologyDatabaseIsolation().isolated` passes (confirming dedicated DB `ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb` and strict `cardio_*` collection prefix).

## 2. Role & Access Control Matrix
- **Unauthenticated Visitors**: May read strictly `Published` & specialist-verified cardiology content (`cardio_questions`, `cardio_ecg_cases`, `cardio_echo_cases`, `cardio_clinical_cases`, `cardio_guidelines`, `cardio_trials`, `cardio_uploaded_documents`). Cannot write any document or view `Draft`, `Evidence Verification`, `Specialist Review`, `Approved`, `Returned for Revision`, `Rejected`, or `Withdrawn` records.
- **Verified Signed-In Learners (`request.auth.token.email_verified == true`)**: May create and update their own `/cardio_users/{userId}` profile and owned subcollections (`attempts`, `examSessions`, `flashcards`, `flashcardReviews`, `revisionPlans`, `caseAttempts`) strictly scoped to `request.auth.uid == userId` with Master Gate parent existence checks. May also submit issue reports into `/cardio_question_reports/{reportId}` (`reportedByUid == request.auth.uid`, `status == 'open'`).
- **Authorised Cardiology Specialists / Admins**: Either the bootstrapped admin (`bangled1995@gmail.com` with verified email) or a verified user with a document in `/cardio_admins/{uid}`. May manage editorial drafts, review workflows, issue reports, media provenance records, guidelines, trials, evidence logs, and pilot checkpoints.

## 3. Clinical Governance Invariants
1. **5-Stage Workflow Enforcement**: Content items (`cardio_questions`, `cardio_ecg_cases`, `cardio_echo_cases`, `cardio_clinical_cases`) use `workflowStatus` in `['Draft', 'Evidence Verification', 'Specialist Review', 'Approved', 'Published', 'Returned for Revision', 'Rejected', 'Withdrawn']`.
2. **Zero Unreviewed AI Publishing & Quality Gate**: No `cardio_questions` document may set `published == true` unless `workflowStatus == 'Published'`, `reviewedBy` is a verified specialist attribution string (`>= 3` characters), and if `qualityReport` is attached, `qualityReport.passed == true` (which blocks unverified references, PHI, invalid options, or unvalidated media).
3. **Monotonic Version Concurrency**: Updates to `cardio_questions` enforce `incoming().version == existing().version + 1` inside Firestore transactions to prevent silent overwrites during concurrent specialist review.
4. **Media Provenance & De-Identification**: Every ECG or Echocardiography case requires a `provenance` map with `originalSource`, `licence`, `deIdentificationStatus`, and `specialistValidationStatus`. Cases cannot be `Published` unless `deIdentificationStatus != 'Pending Verification'` and `specialistValidationStatus == 'Validated'`.
5. **Immutable Audit Fields**: `id`, `userId`/`createdBy`, and `createdAt` are immutable across updates; `createdAt` and `updatedAt` must strictly equal `request.time`.

## 4. Adversarial "Dirty Dozen" Payload Defenses
1. **Unverified AI Publish Bypass**: Submitting `{ published: true, workflowStatus: 'Draft', isAiGenerated: true }` to `cardio_questions` -> **BLOCKED** by governance gate.
2. **Missing Specialist Attribution**: Submitting `{ published: true, workflowStatus: 'Published', reviewedBy: '' }` -> **BLOCKED** by `reviewedBy.size() >= 3` and `isAuthenticatedReviewerAttribution`.
3. **Unvalidated Visual Media Release**: Publishing a `cardio_ecg_cases` or `cardio_echo_cases` document with `deIdentificationStatus: 'Pending Verification'` -> **BLOCKED**.
4. **Cross-Tenant / Legacy Path Access**: Reading or writing `/questions`, `/users`, or `/admins` -> **BLOCKED** by global default-deny rule.
5. **Privilege Escalation**: Non-admin attempting to create `/cardio_admins/{uid}` -> **BLOCKED** by `isAdmin()`.
6. **Horizontal User Tampering**: User A writing `/cardio_users/{userB}/attempts/{id}` -> **BLOCKED** by `isOwner(userId)` + `incoming().userId == userId`.
7. **Orphan Subcollection Injection**: Writing `/cardio_users/{uid}/attempts/{id}` before `/cardio_users/{uid}` exists -> **BLOCKED** by Master Gate `exists(...)`.
8. **Timestamp Spoofing**: Sending client-side `createdAt` or `updatedAt` != `request.time` -> **BLOCKED**.
9. **Path Traversal / Malformed IDs**: Using IDs with spaces, slashes, or length > 128 -> **BLOCKED** by `isValidId(id)`.
10. **Extra Unmodeled Field Injection**: Adding `role: 'admin'` or arbitrary payload fields -> **BLOCKED** by strict `hasOnly(...)` allowlists.
11. **Oversized Payload / Denial-of-Wallet**: Submitting stems > 4,000 chars or lists > cap -> **BLOCKED** by `.size()` bounds evaluated before any DB lookup.
12. **Unverified Email Sign-in**: Using an account with `email_verified != true` -> **BLOCKED** by `isVerified()`.
