# Security Specification: Aurelius System

## 1. Data Invariants
- Each task and folder structure belongs exclusively to an authenticated user node matching `request.auth.uid`.
- Read and write queries must explicitly target and enforce the `userId` relational bound.
- String properties such as `id`, `name`, and `title` must have defined size limits (e.g., `< 128` characters) to prevent Denial of Wallet storage attacks.

## 2. The "Dirty Dozen" Payloads
The following payloads are designed to challenge user isolation, structural integrity, and status updates:

1. **User Identity Spoofing**: Attempt to create a user profile mapping `userId = 'hacker_1'` using credentials from `request.auth.uid = 'victim_1'`.
2. **Folder Ownership Violation**: Attempt to write a Folder document to `/users/victim_1/folders/jee-prep` when authenticated as `attacker_2`.
3. **Invalid Folder Structure (Too Big)**: Create a folder where the name length exceeds 256 characters.
4. **Task Orphanage**: Create a task belonging to `/users/user_1/tasks/task-1` specifying a `folderId` that doesn't exist.
5. **No Auth Access**: Attempt to read list of all `/users/user_1/folders` without an authorization header/auth object.
6. **Task Cross-Write**: Attacker logs in and tries to write a task for `user_1` under `/users/user_1/tasks/task-2`.
7. **Malicious ID Injection**: Send a folder creation request with ID `./` or containing junk characters to attempt directory traversal.
8. **Mutable Creation Timestamp**: Try to update a task and change its immutable `createdAt` property.
9. **Status Fast-Tracking**: Creating/updating with a spoofed high throughput rate without correct completed metrics.
10. **Admin Claim Hijacking**: Attempt to write direct custom admin status into user documents.
11. **Negative Focus Duration**: Try to establish a task with a focus duration of `-120` minutes.
12. **PII Reading Leak**: Read personal data or details of other users.

## 3. Security Rules Outline
See `firestore.rules` for the implemented ABAC fortress rules mapping these checks.
