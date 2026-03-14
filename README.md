## Acne & Skin Companion App

This project is an **all‑in‑one acne and skincare companion**. It focuses on:

- **Personalized routines** with hormone‑aware context
- **Ingredient checking** and interaction warnings across your whole routine
- **Skin analysis over time** to estimate whether products are working
- **Dermatologist discovery** with filters for location, telehealth, and specialties
- A **free tier** plus **brand‑sponsored featured products** that only appear when they meet quality thresholds

It is currently implemented as a **responsive web app** using React and Bootstrap, designed to mirror a mobile app experience.

---

## Core Personas (Prioritized)

### 1. Hormonal Acne Student / Young Professional (Primary)

- **Goals**: Clear acne while balancing budget and busy schedule.
- **Needs from the app**:
  - Understand how breakouts relate to cycle phases or hormonal conditions.
  - Avoid harsh ingredient combinations that make purging or irritation worse.
  - Simple, clear recommendations (\"keep\", \"adjust\", or \"stop\" a product).

### 2. Sensitive‑Skin Professional (Primary)

- **Goals**: Keep skin calm and presentable for work; avoid flare‑ups.
- **Needs from the app**:
  - Ingredient breakdowns that clearly flag fragrance, drying alcohols, and known irritants.
  - Suggestions for gentler alternatives when a product looks risky.
  - Confidence that sponsored products still respect a high safety/quality bar.

### 3. Evidence‑Focused Skincare Enthusiast (Secondary)

- **Goals**: See real trends over time, not just vibes.
- **Needs from the app**:
  - Logs of skin metrics and photos over weeks.
  - Product‑by‑product verdicts (likely helping / neutral / possibly worsening).
  - The ability to compare routines and experiment in a structured way.

Dermatologists/clinics are treated as a **partner persona** for lead generation and education in later phases.

---

## Onboarding Flow & Consent

The onboarding flow is designed to be **fast**, **empathetic**, and **transparent about data use**.

1. **Welcome & Privacy Snapshot**
   - Plain‑language summary of what the app does and does *not* do (no diagnosis, does not replace a dermatologist).
   - Link to full privacy policy.

2. **High‑Level Goals**
   - Multi‑select: acne, dark spots/PIH, redness, sensitivity, oiliness, dryness, texture.
   - Optional free‑text note (e.g., “I’m on isotretinoin”, “history of eczema”).

3. **Skin Profile**
   - Skin type: oily, dry, combination, normal, sensitive.
   - Fitzpatrick type (I–VI) with simple photo/description examples.
   - Sensitivity slider (low → high) and known conditions (acne, rosacea, eczema, etc.).
   - Known allergies or ingredients to avoid (e.g., lanolin, fragrance).

4. **Hormone Context (Optional, Explicit Consent)**
   - Clear explanation: why cycle data is helpful and how it’s stored/used.
   - Yes/No consent toggle to enable hormone‑aware insights.
   - If **Yes**:
     - Average cycle length and period length.
     - Period regularity (regular / somewhat irregular / very irregular).
     - Optional: contraception type, diagnosed conditions (e.g., PCOS).
   - If **No**:
     - Skip all hormone questions and related insights.

5. **Current Routine Snapshot**
   - Quick questions:
     - Do you already use: cleanser / treatment / moisturizer / SPF? (Yes/No per step).
     - Option to list 1–3 current products per step now, or skip and add later.
   - For users who add products here:
     - Simple search/manual entry with ingredient‑list paste option.
     - Immediate ingredient flags for obvious issues (e.g., heavy fragrance + very sensitive profile).

6. **Consent Summary & Settings**
   - Short recap of:
     - What data is stored (profile, logs, optional hormone/medical context).
     - Where to change or delete this data later (Profile → Privacy).
   - Explicit confirmation checkbox: \"I understand this app does not provide medical diagnosis and I should see a dermatologist for medical concerns.\"

7. **First Home Screen**
   - Shows:
     - A gentle starting recommendation (e.g., “Focus on consistency with a simple routine for 4 weeks”).
     - Prompt to log today’s skin status.
     - Shortcut to \"Find a dermatologist\".

---

## Running the App

In the project directory:

- **`yarn start`** – run the app in development at `http://localhost:3000`.
- **`yarn build`** – build an optimized production bundle.
- **`yarn test`** – run the test runner.

This project uses **Create React App** with TypeScript and **React Bootstrap** for UI components.

