# SAHYOG — Project Report & Submission Guide
**Together Towards a Healthier Tomorrow. | साथ मिलकर, नशा-मुक्त जीवन की ओर।**

**Event:** Veer Madho Singh Bhandari Uttarakhand Technical University (VMSBUTU), Dehradun — National-Level App Development Hackathon  
**Theme:** CODE FOR A DRUG-FREE INDIA — `#NashaMuktYuva`

---

## 1. Executive Summary & Problem Statement
Young people, college students, and families across Uttarakhand — spanning urban campuses in Dehradun, Haridwar, and Haldwani as well as high-altitude hill districts such as Uttarkashi, Chamoli, Rudraprayag, Pithoragarh, Bageshwar, and Champawat — face four interconnected barriers when dealing with substance-use concerns:
1. **Stigma and fear of surveillance:** Students rarely seek early guidance if an app demands login credentials, college IDs, or shares personal logs with institutions.
2. **Connectivity and device gaps:** Hill districts and hostel areas frequently experience intermittent or low-bandwidth connectivity, and many students use entry-level Android phones (~2 GB RAM).
3. **Fragmented care navigation:** Finding language-appropriate counselling, understanding the difference between health helplines (`14446`, `14416`) and narcotics reporting (`1933`), and planning next steps offline are unnecessarily difficult.
4. **Lack of ethical community engagement:** Fear-based messaging and public individual rankings increase shame rather than fostering supportive campus culture.

**Sahyog** addresses these gaps as an **offline-first, anonymous-by-default, multilingual (English, Hindi, Garhwali, Kumaoni)** digital support ecosystem built for **three strictly separated public roles** (`Patient / Individual`, `Volunteer / Supporter`, and `Organisation`), with **zero public Admin role**, zero hidden network calls, zero third-party trackers, and transparent implementation honesty.

---

## 2. Official Hackathon Requirement Mapping (100-Mark Alignment)

| Evaluation Area | Marks | How Sahyog Addresses It |
|---|---:|---|
| **AI & Technical Innovation** | 25 | Explainable on-device rule-based patterns (`NavChetna`), optional real Web Crypto API (`PBKDF2` + `AES-GCM 256-bit`) journal encryption, SHA-256 local PIN Stealth Mode, offline-first IndexedDB (`Dexie.js`) + manual Service Worker PWA, transparent AI/ML Roadmap separating active MVP rules from simulated demos and future LSTM research. |
| **Policy & Local Relevance** | 20 | All **13 Uttarakhand districts** (Garhwal & Kumaon) bundled offline with schematic SVG map + opt-in online OpenStreetMap view; English, Hindi, Garhwali, and Kumaoni scripts (with honest native-speaker review status); exact emergency & public helpline architecture (`112`, `14446`, `14416`, and strictly separated `1933`); aligned with Nasha Mukt Bharat Abhiyaan & DPDP Act, 2023 principles. |
| **User Experience & Accessibility** | 20 | Calm Himalayan Uttarakhand palette (Deep Pine `#12372A`, Forest Green `#1F5B45`, Himalayan Sky `#8CC9E8`, Warm Sand `#F4E9D5`, Sunrise Saffron `#E6A84A`), accessible light & dark modes, minimum 44–48 px touch targets, persistent **Get Help** button on every screen, signature **Sahyog Trail** positive engagement system (never deducts points or resets progress on difficult days). |
| **Privacy, Security & Responsible Tech** | 20 | Anonymous by default; **3 public roles only (no public Admin role)**; strict role privacy boundaries; zero GPS/camera/contacts permissions; real optional Web Crypto encryption; small-count suppression (`< 5` displays `"Too few responses to display."`); honest `DEMO DATA`, `UNVERIFIED`, `FUNCTIONAL MVP`, `SIMULATED DEMONSTRATION`, and `FUTURE SCOPE` labels throughout. |
| **Scalability, Feasibility & Presentation** | 15 | Lightweight React + Vite + Tailwind CSS static bundle (~<2 MB web assets), zero backend cost to operate offline, Capacitor Android packaging configuration ready (`capacitor.config.ts`) targeting an APK well under 25 MB (official limit <40 MB) for Android 7.0+ / 2 GB RAM devices. |

---

## 3. Architecture & Technology Stack
- **Frontend Framework:** React 19 + TypeScript + Vite 8 + Tailwind CSS 4 (system font stack; zero Google Fonts or external CDN scripts).
- **Offline Persistence:** IndexedDB via `Dexie.js` (`SahyogOfflineDB` v2) storing settings, daily check-ins, nicotine logs, movement logs, private journal entries, care appointments, saved support centres, volunteer events, pledges, Sahyog Points, and access logs locally on-device.
- **Offline App Shell:** Manual Service Worker (`/public/sw.js`) + Web App Manifest (`/public/manifest.webmanifest`) + locally generated PNG & SVG icons.
- **Client-Side Cryptography:** Native browser Web Crypto API (`/src/lib/webCrypto.ts`) providing optional `PBKDF2` (100,000 iterations, SHA-256) key derivation + `AES-GCM` (256-bit) encryption for Private Reflection Journal, plus `SHA-256` local PIN hashing for Stealth Mode.
- **Mapping:** Bundled 100% offline 13-district Uttarakhand schematic SVG map (`UttarakhandSvgMap.tsx`) + optional user-triggered online `Leaflet` + OpenStreetMap viewer (`OpenStreetMapView.tsx`) that loads zero external tiles unless explicitly clicked while online.

---

## 4. Three Public User Roles & Privacy Boundaries (DPDP Act, 2023)
Sahyog intentionally implements **exactly three public roles** and **no public Admin role**:
1. **Patient / Individual (`patient`):** Anonymous default. Full access to personal wellbeing tools (`Sahyog Trail`, `CalmNow`, `Private Journal`, `Trackers`, `Care Calendar`, `Personal Support Plan`, `Self-Check Demo`).
2. **Volunteer / Supporter (`volunteer`):** Nasha Mukt Mitra Hub, offline Event Planner, awareness kit, Family Corner, campaigns. **Strictly blocked** from viewing any personal journals, self-check screens, or recovery logs.
3. **Organisation (`organisation`):** Demo organisation profile (`DEMO PROFILE`), Community Prevention Observatory (`< 5` suppression), and Doctor Collaboration Demo. **Strictly blocked** from private patient data by default; consented briefs require explicit patient opt-in and can be withdrawn immediately.

---

## 5. Treatment-Centre Verification Methodology
- **Current Hackathon Prototype:** All 15 sample centres spanning all 13 Uttarakhand districts are explicitly labelled **`DEMO DATA`** or **`UNVERIFIED`** with source and last-checked metadata. OpenStreetMap pins are explicitly disclosed as geographic reference only — never clinical accreditation.
- **Production Rollout Protocol (Post-Hackathon):**
  1. Ingest only officially verified public registries from the Ministry of Social Justice & Empowerment (IRCAs/ODICs), Uttarakhand Department of Medical Health & Family Welfare, and Tele-MANAS nodal centres.
  2. Record verification source, official registration ID, verification date, and quarterly re-verification expiry before displaying any `VERIFIED` badge.
  3. Automatically downgrade records to `NEEDS RE-VERIFICATION` if not re-confirmed within 180 days.

---

## 6. Complete Feature-Status Matrix

| Feature | Module | Status | Screen / Route | Data Source | Limitation / Honesty Note |
|---|---|---|---|---|---|
| Sahyog Trail, Sahyog Points & 6 Positive Badges | Core Home | `FUNCTIONAL MVP` | `/` | Local IndexedDB | Device-local only; no cloud sync |
| Multilingual Learn Hub (6 topics, quizzes, offline audio) | Phase 1 | `FUNCTIONAL MVP` | `/learn`, `/learn/:topic` | Bundled offline datasets | Garhwali & Kumaoni full clinical review pending native-speaker sign-off |
| Private Self-Check Safeguarded Pathway | Phase 1 | `SIMULATED DEMONSTRATION` | `/check` | Fictional demo walkthrough | Labelled `SELF-CHECK DEMO — NOT CLINICALLY ACTIVE`; requires clinical sign-off before activation |
| Helpline & Emergency Connect (`112`, `14446`, `14416`, `1933`) | Phase 1 | `FUNCTIONAL MVP` | `/help` | Bundled public numbers & `tel:`/`sms:` | Device dialler places calls; `1933` strictly separated as reporting only |
| Treatment Centre Finder + 13 Districts + Opt-In OSM | Phase 1 & D | `SIMULATED DEMONSTRATION` | `/finder`, `/finder/:id`, `/districts` | 15 `DEMO DATA`/`UNVERIFIED` entries + SVG map + opt-in OSM | Sample directory only; OSM requires internet and is not accreditation |
| Recovery, Nicotine & Movement Trackers | Phase 1 & B | `FUNCTIONAL MVP` | `/tracker`, `/nicotine`, `/movement` | Local IndexedDB | Self-reported local tracking; compassionate (no zero reset) |
| Digital Pledge, Campaigns & Safe Aggregate Campus Board | Phase 1 | `FUNCTIONAL MVP` | `/pledge`, `/campaigns` | Local IndexedDB + DEMO baselines | Strictly aggregate campus totals; zero individual rankings |
| Myth vs Fact, Learning Paths, Local Voice, Simulator, Naloxone | Module A | `FUNCTIONAL MVP` | `/discover` & sub-routes | Bundled offline datasets | Educational only; requires formal medical & native-language review |
| Private Reflection Journal (Optional Web Crypto AES-GCM) | Module B | `FUNCTIONAL MVP` | `/journal` | Local IndexedDB + Web Crypto | Zero-knowledge: forgotten passphrase cannot be recovered |
| Stealth Mode & Local SHA-256 PIN Lock | Module B | `FUNCTIONAL MVP` | `/stealth` | Local IndexedDB + SHA-256 | Softens UI; does not hide app from OS launcher; Get Help stays accessible |
| Gratitude Wall | Module B | `SIMULATED DEMONSTRATION` | `/gratitude` | Static pre-moderated samples | Live user posting is `FUTURE SCOPE` pending human moderation |
| Care Continuity Calendar & Family Learning Corner | Module C | `FUNCTIONAL MVP` | `/calendar`, `/family` | Local IndexedDB + offline guides | Missed sessions stay private to user |
| Doctor & Counsellor Collaboration Demo & Org Workspace | Module C | `SIMULATED DEMONSTRATION` | `/collaboration`, `/organisation` | Simulated consent & `DEMO PROFILE` | No real clinical/hospital network connected |
| Nasha Mukt Mitra Volunteer Hub, Observatory & Help Passport | Module D | `FUNCTIONAL MVP` | `/volunteer`, `/observatory`, `/passport` | Local IndexedDB + DEMO baselines | Observatory enforces `< 5` small-count suppression |
| NavChetna Rule Patterns vs. LSTM / Keywords / Tips / Selfie | AI / ML | `SIMULATED DEMONSTRATION` / `FUTURE SCOPE` | `/navchetna`, `/ai-prototypes` | Rule-based MVP + local demo forms | No trained LSTM, no camera/face analysis, no server tip routing |
| Geofencing Alerts | Module D | `FUTURE SCOPE` | `/geofencing` | Not implemented | Zero GPS permissions; manual 13-district selection used instead |
| Android APK Packaging (Capacitor Ready) | Delivery | `FUTURE SCOPE` (Build Ready) | `capacitor.config.ts` | Static `dist/` build | Must be compiled with Android SDK/Gradle on a local workstation |

---

## 7. Android APK Packaging Guide (Local Workstation Steps)
> **Transparency Note:** The cloud build sandbox does not include `java`, `javac`, `gradle`, or the Android SDK. Therefore, no APK was compiled or tested on a physical Android device inside this sandbox. The web app is verified with `npm run build` and pre-configured in `capacitor.config.ts` so your team can generate the official APK locally in ~5 minutes:

### Prerequisites
- Node.js 20+, JDK 17+, Android Studio (with Android SDK API 34+ & Build Tools), optional physical Android device (2 GB RAM test recommended).

### Build Commands
```bash
# 1. Install dependencies and build optimized offline web bundle
npm install
npm run build

# 2. Add Capacitor core, CLI, and Android platform
npm install @capacitor/core @capacitor/android
npm install -D @capacitor/cli
npx cap add android

# 3. Sync built dist/ assets into the Android project
npx cap sync android

# 4. Verify Android configuration (android/variables.gradle):
#    minSdkVersion = 24  (Android 7.0+)
#    targetSdkVersion = 34
#    Ensure AndroidManifest.xml requests NO location, camera, or contacts permissions.

# 5. Build Release / Debug APK
cd android
./gradlew assembleDebug
# (Or configure signingConfigs in android/app/build.gradle and run ./gradlew assembleRelease)

# 6. Rename APK per VMSBUTU submission convention & verify size (< 40 MB; target < 25 MB)
cp app/build/outputs/apk/debug/app-debug.apk ../TeamName_Sahyog_v1.0.apk
ls -lh ../TeamName_Sahyog_v1.0.apk
```

---

## 8. 5-Minute Hackathon Demonstration Script
1. **0:00–0:45 — Identity, Offline Mode & Sahyog Trail (`/`):** Open Sahyog in airplane/offline mode. Highlight the Himalayan UI, **persistent Get Help button**, **Sahyog Trail** (5 mountain stages, Sahyog Points, 6 positive badges, Pause Week), and zero-login privacy.
2. **0:45–1:45 — Discover & Multilingual Uttarakhand Education (`/discover`, `/myth-vs-fact`, `/local-voice`, `/naloxone`):** Switch to Hindi/Garhwali/Kumaoni (showing transparent native-review status), answer one Myth vs Fact card, play offline local-voice script, and open Naloxone & `112` emergency awareness.
3. **1:45–2:45 — Private Wellbeing & Real Client-Side Security (`/wellbeing`, `/check`, `/journal`, `/stealth`):** Show the safeguarded `SELF-CHECK DEMO` banner, demonstrate optional **PBKDF2 + AES-GCM** encryption in Private Journal, and toggle **Stealth Mode** while proving emergency help remains reachable.
4. **2:45–3:45 — Care Navigation & All 13 Districts (`/help`, `/finder`, `/calendar`, `/campaigns`):** Show exact `112 / 14446 / 14416` emergency wording and separated `1933` channel; tap districts on the offline 13-district Uttarakhand SVG map; toggle the opt-in online OpenStreetMap view; show Safe Aggregate Campus Leaderboard.
5. **3:45–5:00 — Three Public Roles, Observatory & Honesty Matrix (`/roles`, `/volunteer`, `/observatory`, `/trust`):** Switch across **Patient**, **Volunteer**, and **Organisation** (highlighting zero Admin role and blocked access to private wellbeing logs); trigger `< 5` small-count suppression (`"Too few responses to display."`); close on the **Feature-Status Matrix** in Trust Centre.

---

## 9. Remaining Submission Checklist (Team Action Required)
- [ ] Compile & sign `TeamName_Sahyog_v1.0.apk` on a local workstation with Android Studio/Gradle and verify APK size is `< 40 MB` (target `< 25 MB`).
- [ ] Test APK installation, offline airplane mode, `tel:` dialler intents, and smooth scrolling on a real ~2 GB RAM Android device.
- [ ] Complete VMSBUTU Institute NOC, Team Declaration form, and short demo video recording.
- [ ] Obtain native-speaker review for Garhwali and Kumaoni audio/text scripts and clinical review before any live public deployment.

---

## 10. Third-Party Open-Source Licences
- React & React DOM (MIT) · React Router DOM (MIT) · Vite (MIT) · Tailwind CSS (MIT) · Dexie.js (Apache-2.0) · Lucide React (ISC) · date-fns (MIT) · Leaflet (BSD-2-Clause) · OpenStreetMap map tiles (ODbL, loaded only on explicit user opt-in when online).
