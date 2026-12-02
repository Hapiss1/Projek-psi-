# Project Blueprint & Architecture Plan

> **Note**: This file represents the strategic, architectural, and design decisions of the project. It acts as long-term memory to prevent drift and ensure consistency.

---

## 1. Project Overview & Scope
- **Project Name**: [Project Name]
- **Vision**: [1-2 sentences describing the core purpose, the audience, and what value it delivers]
- **Surface Mode**: [Persuade (Landing/Marketing) | Operate (App/Dashboard) | Read (Docs/Content) | Experience (Showcase/Portfolio)]
- **Primary User Action**: [The single most critical action the user takes on this project]

---

## 2. Technical Architecture & Invariants
- **Core Stack**: [e.g., HTML/Vanilla CSS/JavaScript, Vite + React, Next.js, Python FastAPI]
- **Styling Methodology**: [e.g., CSS Custom Properties (Tokens) in `assets/base.css`, strictly tokenized]
- **State Management & Data Flow**: [e.g., Local state, URL search params, REST/GraphQL API, LocalStorage]
- **Hard Technical Invariants**:
  - Invariant 1: No external CSS frameworks unless explicitly mandated.
  - Invariant 2: Semantic HTML5 elements throughout with complete ARIA labeling where needed.
  - Invariant 3: Zero console errors, zero lint warnings.

---

## 3. Design System & Visual World
- **Palette Roles**:
  - `ground`: `#[hex]` (Primary background)
  - `ink`: `#[hex]` (Primary readable foreground)
  - `accent`: `#[hex]` (Singular action/highlight tone)
  - `surface-elevated`: `#[hex]` (Tone-step contrast for panels)
- **Typography Scale**:
  - Display Font: `[Family Name]` (Used for confident, ≤2-line headlines)
  - Body Font: `[Family Name]` (Used for readable, 65–75ch running copy)
- **The Signature "One Live Thing"**:
  - [Describe the working, interactive element that visitors can touch and use immediately to prove the project's value]

---

## 4. Architectural Decisions Log (ADR)

| Date | Decision | Rationale | Alternatives Considered |
| :--- | :--- | :--- | :--- |
| 2026-10-28 | Adopt Dual-File Tracking (PLAN + TASK) | Guarantees multi-turn continuity and eliminates agent drift | Single unified file, scratchpad memory |
| 2026-10-28 | Enforce Taste & Impeccable Anti-Slop Rules | Eliminates generic AI templates; produces human-director quality | Standard UI component library defaults |

---

## 5. Phase Milestones

- [ ] **Phase 1**: Architecture & Token Foundation
- [ ] **Phase 2**: Semantic Skeleton & The Live Interactive Element
- [ ] **Phase 3**: Responsive Geometry & Typography Calibration (Desktop 1440, Tablet 768, Mobile 390)
- [ ] **Phase 4**: Edge Cases, Error States & Themed Browser Surfaces
- [ ] **Phase 5**: Final Anti-Slop Audit & Verification Gate
