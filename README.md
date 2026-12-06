# VaultChat Command Center

Animated, mobile-friendly navigation dashboard prototype.

## Run locally
1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

## Included
- Animated dark command-center UI.
- OpenStreetMap display and browser GPS (permission required; HTTPS required outside localhost).
- Personal markers and GeoJSON import/export.
- Route alternatives through OSRM and destination lookup through Nominatim.
- AES-GCM encrypted, single-use location links. The server consumes each token once.

## Important prototype limitations
- Location sharing uses in-memory server storage. Restarting the server clears outstanding links. It is not a durable production service.
- The encryption key is placed in the URL fragment; do not post links publicly. A recipient can still screenshot or copy a location after opening it.
- Public OpenStreetMap, Nominatim, and OSRM endpoints have usage policies, availability limits, and no guaranteed live-traffic feed.
- Route planning returns ordinary road routes; it does not route around traffic controls or encourage unsafe driving.
- This is not end-to-end encrypted chat, and it is not emergency navigation. Authentication, rate limiting, persistent storage, contact identity verification, and production security review are still required.

## Deploy
Deploy as a Node web service with the start command `npm start`. Use HTTPS. Configure a persistent database and hardened rate limits before using real personal locations.
