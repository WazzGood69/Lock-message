# VaultChat Command Center

A mobile-friendly private communications and navigation system prototype. The visual identity is **Command Center**: charcoal-black surfaces, cyan/teal status lighting, restrained glow, animated map signals, and compact professional panels.

> **Security status:** this repository is a prototype, not a hardened secure messenger. Do not use it to protect sensitive or high-risk communications until the security architecture has been implemented, reviewed, and independently audited.

## Product direction

VaultChat is planned as one unified system with six connected areas:

1. **Messenger** — one-to-one and group conversations, attachments, voice/video calling, contact verification, and end-to-end encryption.
2. **Navigation** — interactive maps, GPS with explicit permission, ordinary route planning, custom markers, map layers, offline map support, and consent-based location sharing.
3. **Contacts** — trusted contacts, device identity, verification status, and user-controlled presence.
4. **Private Files** — client-side encrypted notes, files, and deliberate file sharing.
5. **Security Center** — device approvals, active sessions, revocation, recovery, security events, and privacy controls.
6. **System Control** — appearance, notifications, permissions, accessibility, and account settings.

## Security principles

- Use established, independently reviewed end-to-end encryption protocols and maintained cryptographic libraries. Do not invent a custom cipher or protocol.
- Encrypt message and file contents on the sending device before they reach the server. The server must not have plaintext content keys.
- Use per-device identity keys and separate conversation/session keys, with forward secrecy and post-compromise recovery where supported by the selected protocol.
- Keep private keys in platform-protected storage where available; minimize key exposure in browser memory.
- Make location access opt-in and visible. Do not transmit GPS coordinates unless the user explicitly starts a sharing action.
- Minimize metadata and retention. Explain clearly what the service still needs to process (for example, delivery routing and abuse prevention).
- Provide safe account recovery without a universal master key or hidden backdoor.
- Apply authentication, authorization, rate limiting, secure session handling, dependency updates, logging minimization, and independent security review before production.
- Treat the user's device, operating system, backups, and recipient device as part of the security boundary. No software can promise immunity from a capable attacker.

## Current prototype features

- Animated dark command-center dashboard.
- OpenStreetMap display and browser GPS (permission required; HTTPS required outside localhost).
- Personal markers and GeoJSON import/export.
- Route alternatives through OSRM and destination lookup through Nominatim.
- AES-GCM encrypted, single-use location links. The server consumes each token once.

## Current limitations — important

- Location sharing uses in-memory server storage. Restarting the server clears outstanding links. It is not a durable production service.
- The encryption key is placed in the URL fragment; do not post links publicly. A recipient can still screenshot or copy a location after opening it.
- Public OpenStreetMap, Nominatim, and OSRM endpoints have usage policies, availability limits, and no guaranteed live-traffic feed.
- Route planning returns ordinary road routes; it does not route around traffic controls or encourage unsafe driving.
- There is no actual end-to-end encrypted chat yet. Authentication, contact/device identity verification, durable storage, rate limiting, metadata minimization, and production security review remain unfinished.
- The current prototype is not emergency navigation and should not be treated as a safety-critical service.

## Development roadmap

### Phase 1 — Core foundation
- Establish a documented threat model and data-flow inventory.
- Define account, device, contact, and session models.
- Build authentication and device management with secure session handling.
- Add a Security Center UI that reports real, verified state rather than decorative security indicators.

### Phase 2 — Encrypted communications
- Select a maintained, audited protocol/library appropriate for the target platforms.
- Implement device identity, contact verification, session setup, message encryption/decryption, and key changes.
- Add encrypted attachments and group messaging only after the core protocol is reviewed.
- Ensure servers store ciphertext and required delivery metadata only.

### Phase 3 — Private navigation
- Separate local GPS state from explicitly shared location state.
- Add user-controlled, time-limited sharing with clear recipient and expiry details.
- Move away from the current in-memory prototype store before real use.
- Add offline map support and document third-party map-provider data exposure.

### Phase 4 — Files, calls, and hardening
- Add encrypted private files and notes.
- Evaluate calling architecture and its metadata implications.
- Add dependency scanning, security tests, abuse controls, backups, incident response, and independent audit.
- Do not describe the app as secure or production-ready until the implementation has been reviewed.

## Run locally

1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

## Deploy

Deploy as a Node web service with the start command `npm start`. Use HTTPS. Configure durable storage, authentication, authorization, rate limits, and production security controls before using real personal locations.
