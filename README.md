# NarmadaMitra (नर्मदा मित्र) — Project Narmada

**Civic-Tech River Conservation & Environmental Intelligence Prototype for Jabalpur, Madhya Pradesh**

> **Prototype Disclaimer:** All water quality metrics, sensor readings, drain telemetry, and alerts shown in this application are simulated/synthetic datasets created solely for hackathon prototype demonstration.

---

## 1. Jabalpur Problem Context (NGT Compliance & River Stewardship)

The Narmada River is the lifeline of Jabalpur, Madhya Pradesh—supporting sacred morning bathing (*snan*) at **Gwarighat** and **Tilwaraghat**, biodiversity at **Bhedaghat** and **Lamhetaghat**, and downstream ecosystems near **Jamtara**.

National Green Tribunal (NGT) reviews have repeatedly highlighted untreated domestic sewage entering the river through urban *nallahs* (drains) such as **Omti Nallah**, **Khandari Nallah**, and local ghat drains due to incomplete interception and Sewage Treatment Plant (STP) diversion gaps—leading to elevated Fecal Coliform loads and drops in Dissolved Oxygen (DO).

Meanwhile, existing environmental portals are often technical, English-only, and inaccessible to two critical citizen groups: **school students (ages 12+)** and **senior morning walkers (ages 60+)**.

---

## 2. Our Solution: NarmadaMitra

NarmadaMitra bridges environmental engineering data and everyday civic participation through four integrated modules:

1. **Universal Accessibility & Bilingual Engine (Ages 12–60+)**
   - **Instant Bilingual Toggle (`English` / `हिंदी`)**: Translates every heading, button, ghat status, Chart.js legend, drain note, quiz question, and certificate in real time.
   - **Font Size Switcher (`A` / `A+` / `A++`)**: Scales root typography cleanly from `16px` to `20px` for elderly readability without browser zooming.
   - **Simple Citizen View vs. Analyst View**: Citizens see plain-language verdicts (*"Safe for Snan / Bathing"*) and simple explanations; analysts inspect Chart.js multi-ghat trend curves, CPCB thresholds, and MLD STP diversion telemetry.
   - **High-Contrast River Palette**: Deep River Teal (`#0F4C5C`), crisp white (`#FFFFFF`), soft slate (`#F4F7F8`), and color-blind-safe semantic status badges (icon + text + color).

2. **Virtual River Health & NGT Drain Intelligence Dashboard**
   - **5 Real Jabalpur Ghats**: Interactive cards for *Bhedaghat, Gwarighat, Tilwaraghat, Lamhetaghat, and Jamtara*.
   - **4 Core Water Parameters**: Dissolved Oxygen (`mg/L`), `pH`, Turbidity (`NTU`), and Fecal Coliform / Sewage Load (`MPN/100ml`) explained so a 12-year-old understands them.
   - **Interactive Chart.js Trends & Real-Time Simulation**: Switch between 7-Day and 12-Month trends and toggle **"Simulate STP Drain Diversion"** or **"Simulate Monsoon Runoff"** to observe Gwarighat and Jamtara water scores respond dynamically.
   - **NGT Pollution Hotspot & Drain Diversion Tracker**: Visual river-flow corridor and drain table mapping Jabalpur nallahs to **Kathonda STP** and **Lalpur STP**.

3. **3-Tap Citizen Pollution Reporting ("Narmada Prahari")**
   - **Privacy-First**: Collects **zero** confidential personal data (no Aadhaar, phone number, or home address).
   - **15-Second Workflow**: Pick Issue -> Pick Ghat / Demo GPS Pin & Severity (+ local browser photo preview) -> Instant Ticket (`NRM-2026-XXX`).
   - **Action Tracker & Guardian Certificate**: Updates the live tracker (`Reported` → `Verified` → `Municipal Cleanup Assigned`), awards Narmada Seva Points, and generates a printable/downloadable **Narmada Guardian Certificate**.

4. **Offline Environmental Awareness Assistant ("Narmada Saathi") & Eco-Quiz**
   - **Zero-API-Cost Offline Knowledge Engine**: Works 100% client-side in English and Hindi (including Devanagari & Hinglish keywords).
   - **6 One-Tap Question Chips** tailored for elders and students, plus free-text Q&A.
   - **2-Minute Eco-Quiz**: 5 bilingual multiple-choice questions on Jabalpur's Narmada ecosystem with instant explanations and bonus Seva Points.

5. **Judge / Demo Walkthrough Mode**
   - Built-in walkthrough modal in the toolbar and footer with one-click demo triggers for rapid evaluation.

---

## 3. Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 + Google Fonts (`Plus Jakarta Sans`, `Public Sans`, `Noto Sans Devanagari`, `IBM Plex Mono`)
- **Charts:** `chart.js` (zero paid APIs)
- **Icons:** `lucide-react`
- **Persistence:** Client-side `localStorage` (no backend secrets or personal data collection)

---

## 4. Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (port 3000)
npm run dev

# 3. Typecheck and build for production
npm run lint
npm run build
```
