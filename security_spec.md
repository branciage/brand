# Security Specification — Ironwood Fence & Gate

## 1. Data Invariants
- `/leads/{leadId}` is strictly **write-only** for public site visitors (`allow create` only; `allow read, update, delete: if false`).
- Every document ID `{leadId}` must satisfy `^[a-zA-Z0-9_-]{1,128}$`.
- Every lead document must contain all required fields (`name`, `phone`, `email`, `zip`, `fenceType`, `message`, `source`, `createdAt`) and no unexpected shadow fields (`hasOnly` check).
- `createdAt` must equal `request.time` (server timestamp).
- PII (`name`, `phone`, `email`, `zip`) is never readable via client SDK queries (`get` and `list` both return `PERMISSION_DENIED`).

## 2. Adversarial "Dirty Dozen" Payloads (All Must Fail with PERMISSION_DENIED)
1. **Shadow Field Injection**: `{ ...validLead, isAdmin: true }` -> Blocked by `hasOnly(...)`.
2. **Oversized Name (Resource Poisoning)**: `{ ...validLead, name: "A".repeat(200) }` -> Blocked by `size() <= 100`.
3. **Invalid Email Format**: `{ ...validLead, email: "not-an-email" }` -> Blocked by email regex.
4. **Invalid ZIP Format**: `{ ...validLead, zip: "ABCDE" }` -> Blocked by US ZIP regex.
5. **Invalid Fence Type Enum**: `{ ...validLead, fenceType: "Bamboo" }` -> Blocked by `in [...]` allowlist.
6. **Spoofed Past/Future Timestamp**: `{ ...validLead, createdAt: Timestamp.fromMillis(0) }` -> Blocked by `createdAt == request.time`.
7. **Oversized Message**: `{ ...validLead, message: "X".repeat(2000) }` -> Blocked by `size() <= 1500`.
8. **Invalid Document ID Path Poisoning**: `doc(db, 'leads', 'bad/id..123')` or 200-char ID -> Blocked by `isValidId(leadId)`.
9. **Type Confusion (Number instead of String)**: `{ ...validLead, phone: 5550100142 }` -> Blocked by `is string`.
10. **Public Read / Scrape Attempt (`get` / `list`)**: `getDocs(collection(db, 'leads'))` -> Blocked by `allow read: if false`.
11. **Public Update Tampering**: `updateDoc(doc(db, 'leads', id), { message: 'tampered' })` -> Blocked by `allow update: if false`.
12. **Public Delete Attempt**: `deleteDoc(doc(db, 'leads', id))` -> Blocked by `allow delete: if false`.
