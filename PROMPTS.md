# Prompt Engineering Workflow Documentation (`PROMPTS.md`)

**Project:** NarmadaMitra (नर्मदा मित्र) — Project Narmada  
**Track / Submission:** PromptWars ZeroTheory — Problem Statement 03 (Civic-Tech & River Conservation, Jabalpur)

This document records the iterative 5-stage prompt engineering progression used to design, build, and polish **NarmadaMitra** without paid external APIs or private user data collection.

---

## Stage 1 — Core Architecture, Universal Accessibility (Ages 12–60) & Bilingual Engine

**Objective:** Establish an accessible civic-tech foundation usable by both 12-year-old students and 60+ morning walkers.

**Prompt Focus:**
- Brand identity: Deep river teal (`#0F4C5C`), crisp white (`#FFFFFF`), soft slate (`#F4F7F8`), and accessible traffic-light badges (color + icon + text).
- Top Accessibility & Language Bar:
  - Instant `English / हिंदी` toggle wired across the entire state tree.
  - Root font-size switcher (`A / A+ / A++`) scaling `html[data-font-scale]`.
  - `Simple Citizen View` vs. `Analyst View` toggle to separate plain-language bathing verdicts from technical charts.
- Explicit synthetic/simulated dataset disclosure banner and footer notice.

**Outcome:** A clean, responsive React + Tailwind CSS shell with Devanagari typography (`Noto Sans Devanagari`) and zero layout breakage when switching languages or scaling text to `A++`.

---

## Stage 2 — Virtual River Health Dashboard & Jabalpur NGT Drain Intelligence

**Objective:** Ground the dashboard in real Jabalpur geography and National Green Tribunal (NGT) sewage diversion challenges.

**Prompt Focus:**
- Interactive ghat selector for 5 real Jabalpur locations: **Bhedaghat, Gwarighat, Tilwaraghat, Lamhetaghat, and Jamtara**.
- 4 simulated water quality metrics (`DO`, `pH`, `Turbidity`, `Fecal Coliform`) paired with 12-year-old-friendly explanations.
- Interactive `Chart.js` 7-day and 12-month comparisons across ghats, dynamically translated in English and Hindi.
- Real-time **"Simulate STP Drain Diversion"** and **"Simulate Monsoon Runoff"** controls demonstrating how intercepting *Omti Nallah*, *Khandari Nallah*, and *Gwarighat Nallah* into *Kathonda* and *Lalpur STPs* restores Gwarighat from *Moderate* to *Safe*.

**Outcome:** An interactive simulation engine connecting municipal drain engineering directly to citizen bathing safety.

---

## Stage 3 — 3-Tap Citizen Pollution Reporting ("Narmada Prahari")

**Objective:** Enable effortless 15-second civic reporting with zero confidential personal data.

**Prompt Focus:**
- Strict privacy constraint: No Aadhaar, phone number, email, or home address.
- 3-tap flow:
  1. Big visual issue buttons (*Untreated Drain, Plastic/Pooja Waste, Industrial Foam, Dead Fish/Algae*).
  2. Ghat dropdown + one-click *"Use Current Demo Pin"* + Severity selector + browser-local photo preview (`FileReader`).
  3. Instant Tracking ID (`NRM-2026-XXX`), live Action Tracker feed (`Reported -> Verified -> Municipal Cleanup Assigned`), `+50 Narmada Seva Points`, and a printable/downloadable **Narmada Guardian Certificate** SVG/PDF.

**Outcome:** Frictionless citizen participation with positive educational reinforcement for school students and families.

---

## Stage 4 — Zero-API Offline Awareness Assistant ("Narmada Saathi") & Eco-Quiz

**Objective:** Deliver an intelligent, bilingual environmental assistant and family quiz with zero external API keys or runtime costs.

**Prompt Focus:**
- Client-side keyword + intent matching engine supporting English, Hindi Devanagari, and transliterated Hinglish queries, dynamically reading the active simulation scenario for Gwarighat safety questions.
- 6 one-tap quick-question buttons for zero-typing usability by seniors and children.
- 5-question bilingual **"2-Minute Eco-Quiz for Kids & Families"** with instant educational feedback and bonus Seva Points.

**Outcome:** Instantaneous offline Q&A and interactive environmental literacy embedded directly on the page.

---

## Stage 5 — Polish, Judge Demo Walkthrough & Submission Documentation

**Objective:** Make evaluation effortless for hackathon judges across phones, tablets, and projector screens.

**Prompt Focus:**
- Added a **"Judge / Demo Walkthrough"** modal accessible from the toolbar and footer with one-click interactive triggers to preview Hindi + `A++` accessibility, Analyst STP Diversion simulation, 3-Tap Reporting, and Narmada Saathi.
- Audited mobile responsiveness, keyboard focus rings, color-blind accessibility, and `tabular-nums` alignment.
- Generated `README.md` and `PROMPTS.md` documenting context, architecture, and prompt iteration.
