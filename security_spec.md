# Security Specification — Khan's Invitation RSVPs

## 1. Data Invariants
1. **Write-Only Guest Privacy**: Guests do not need to sign in to RSVP, and no guest can read, list, modify, or delete any RSVP document from client SDKs.
2. **Strict Schema Enforcement**: Every RSVP document created at `/rsvps/{rsvpId}` must contain strictly the 6 allowed keys (`guestName`, `attending`, `guestCount`, `attendingEvents`, `message`, `createdAt`) with bounded types and lengths.
3. **Server Timestamp Integrity**: `createdAt` must equal `request.time`.
4. **Path Hardening**: `rsvpId` must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Shadow field injection (`isAdmin: true` or `verified: true`).
2. Missing required field (`guestName` omitted).
3. Empty `guestName` (`""`).
4. Oversized `guestName` (> 120 chars) — Resource poisoning.
5. Invalid `attending` enum (`"maybe"`).
6. Negative or excessive `guestCount` (`-1` or `50`).
7. Non-zero `guestCount` when `attending == "no"`.
8. Oversized `attendingEvents` array (> 5 elements) or non-string element.
9. Oversized `message` (> 500 chars).
10. Spoofed client timestamp (`createdAt` != `request.time`).
11. Unauthenticated or authenticated `get` / `list` read attempt on `/rsvps`.
12. `update` or `delete` attempt on an existing `/rsvps/{rsvpId}` document.
