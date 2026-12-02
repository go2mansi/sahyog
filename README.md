# Sahyog — Together Towards a Healthier Tomorrow
**साथ मिलकर, नशा-मुक्त जीवन की ओर।**

Offline-first, privacy-first, multilingual web & Android-ready (Capacitor) digital support companion built for the **VMSB Uttarakhand Technical University (VMSBUTU), Dehradun — Code for a Drug-Free India (`#NashaMuktYuva`)** National-Level App Development Hackathon.

> **Important Notice:** Sahyog provides educational and self-help support. It does not diagnose, treat, or replace care from a qualified professional. **In an emergency, call 112. For support, call 14446 or 14416.**

---

## Key Highlights
- **100% Offline-First PWA:** Runs without a backend, API keys, trackers, ads, or external fonts. Local persistence via IndexedDB (`Dexie.js`) and manual Service Worker (`/public/sw.js`).
- **Exactly Three Public Roles (No Public Admin Role):**
  1. **Patient / Individual** (anonymous by default)
  2. **Volunteer / Supporter** (Nasha Mukt Mitra Hub — blocked from personal records)
  3. **Organisation** (Demo profile & Observatory — blocked from private records by default)
- **Uttarakhand-First Local Relevance:** All **13 Uttarakhand districts** (Garhwal & Kumaon) on a bundled offline SVG map + opt-in online OpenStreetMap (`Leaflet`) view; English, Hindi, Garhwali, and Kumaoni support (with honest review status).
- **Positive Engagement — Sahyog Trail:** 5 Himalayan trail stages, Sahyog Points for voluntary learning/wellbeing/community actions, 6 positive badges, Pause Week, and **zero guilt or score resets**.
- **Real Local Security:** Optional Web Crypto API (`PBKDF2` + `AES-GCM 256-bit`) encryption in Private Reflection Journal, local `SHA-256` PIN lock & Stealth Mode, DPDP Act 2023 controls, and one-tap local data erasure.
- **Full Transparency:** Every capability is honestly labelled as `FUNCTIONAL MVP`, `SIMULATED DEMONSTRATION`, or `FUTURE SCOPE`, and every sample centre is labelled `DEMO DATA` or `UNVERIFIED`.

---

## Quick Start (Development & Production Build)
```bash
npm install
npm run dev       # Starts local Vite dev server on port 3000
npm run build     # Builds optimized offline-first bundle into dist/
npm run lint      # Runs TypeScript type checking
```

## Android APK Packaging & Full Documentation
See [`PROJECT_REPORT.md`](./PROJECT_REPORT.md) for the complete Feature-Status Matrix, DPDP privacy architecture, 5-minute hackathon demo script, and step-by-step Capacitor Android APK build commands (`TeamName_Sahyog_v1.0.apk`, `< 40 MB`, Android 7.0+ / 2 GB RAM ready).
