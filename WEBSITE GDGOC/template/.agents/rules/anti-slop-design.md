---
trigger: always_on
description: "Strict anti-slop rules, typography discipline, curated palettes, and human-crafted visual standards distilled from taste-skill and impeccable."
---

# Anti-Slop Design & Human Craftsmanship

This rule defines the aesthetic, typographic, and architectural invariants for public-facing web pages and application interfaces. It is distilled directly from the principles of **`taste-skill`** (art direction from 247 award-winning gallery sites) and **`impeccable`** (production-grade design director standards).

> **The Core Problem**: Unchecked AI generation produces "the statistical average of every website on the internet": centered 3-line headlines, pill badges, rows of 3 identical icon cards, soft purple SaaS gradients, and thin hairlines. Nothing was decided.
> **The Requirement**: Every element must be an intentional, authored decision rooted in the subject's unique truth.

---

## 1. Absolute Bans: What to Refuse (AI Slop)

The following patterns are banned across all surfaces:

1. 🚫 **No Eyebrows or Kickers**:
   - Never place a tiny uppercase label or pill badge above a heading (`NEW ·`, `FEATURES`, `SOLUTIONS`).
   - *Instead*: The heading must carry its own weight and authority. Delete the label.
2. 🚫 **No Lazy 3-Card Grids**:
   - Never structure a page or section around identical rows of cards with an icon + heading + 2-sentence paragraph.
   - *Instead*: Compose layout from the actual content and argument. Alternate geometry between sections.
3. 🚫 **No AI SaaS Gradients & Purple Halos**:
   - No gradient text. No purple/indigo/violet SaaS gradients. No zero-offset colored glow halos (`box-shadow: 0 0 20px #...`).
   - *Instead*: Flat, confident color fields or authentic photographic backdrop. Depth comes from realistic offset and soft blur.
4. 🚫 **No Fake Monospace**:
   - Never use monospace as a decorative costume for "tech" or "modern".
   - *Instead*: Use the primary text face. Monospace is permitted only for actual code blocks (`<pre>`, `<code>`) and numbers in tabular data.
5. 🚫 **No Decorative Glassmorphism & Random Blur**:
   - Avoid `backdrop-filter: blur(...)` panels placed purely as decoration.
   - *Instead*: Clear surface steps in tone and flat contrast.
6. 🚫 **No Fake Dashboards & Grey Bars**:
   - Never show dummy rectangles or grey bar placeholders masquerading as software.
   - *Instead*: Show real interface fragments built in semantic HTML/CSS, with real numbers and real typography.
7. 🚫 **No Emoji or Unicode Glyphs as Icons**:
   - Never use emoji (🚀, 💡, 🔥) as interface icons.
   - *Instead*: Authored SVGs or a verified icon library in consistent stroke weight and style.

---

## 2. Laws of Human Craft

### A. The 4 Surface Modes (From Impeccable)
Identify the surface mode before drafting:
- **Persuade** (Landing pages, marketing, campaigns): The design *is* the product. Bold, distinct point of view, confident type, real imagery.
- **Operate** (Dashboards, admin, tools, editors): Task completion. High scanability, tight spacing, consistency, quiet borders.
- **Read** (Documentation, articles, guides): Optimal reading measure (65–75ch), structured headings, comfortable line heights.
- **Experience** (Portfolios, showcases, galleries): The artifact leads from the first viewport; interface chrome recedes.

### B. Confident Typography
- **The Two-Line Headline Rule**:
  - Every headline (`h1`–`h6`) must fit in **two lines or fewer at all viewport widths** (desktop, tablet, mobile). Aim for ~32–40 characters. Cut words before shrinking font size.
- **High Scale Ratio**:
  - Use confident contrast between headline and body (median ratio > 4.3x). Avoid having 5 different mid-sized headings that blur hierarchy.
- **Alignment**:
  - Left-aligned by default. Center at most one deliberate moment on a page.
- **Text Measure & Contrast**:
  - Body copy runs 45–75 characters per line at ≥16px. Running text in full ink (never washed-out light grey). Contrast ratio ≥ 4.5:1.

### C. Editorial Palette & Tone Steps
- **The 3-Role Palette**:
  - 1 Ground (background), 1 Ink (primary text), 1 Accent (action button or singular focus).
- **Tone Steps over Thin Lines**:
  - Separate surfaces by subtle steps in background tone, not 1px hairline divider lines or border outlines.
- **Tinted Secondary Text**:
  - On colored surfaces, tint secondary text from that surface hue or ink; never use neutral grey.

### D. Authentic Imagery & The Subject's World
- **Priority Order**:
  1. Project's own authentic photographs or real UI screenshots.
  2. Authentic open archive/museum collections (historical maps, engravings, genuine documents).
  3. Clean vector illustrations drawn directly in code matching the exact palette.
- **No Stock Clichés**: Avoid generic corporate 3D characters, isometric floating blobs, and fake smiling office workers.

### E. The "One Live Thing"
Every public page must contain **one working interactive element** that embodies the product's idea (e.g., an interactive pricing estimator, live configurator, real-time code snippet tester, interactive filter).
- Must work seamlessly on mobile with a thumb.
- Must have a clean non-JavaScript fallback.
- Must use real, truthful content.

### F. Themed Browser Surfaces
The parts the browser provides must be themed to match the project's design system:
- `::selection`: Custom background and foreground from the palette.
- Custom scrollbar (`scrollbar-color` or `::-webkit-scrollbar`).
- Caret color (`caret-color: var(--accent)`).
- Accessible, custom `:focus-visible` rings.

### G. Purposeful Motion
- Motion is an authored entrance, not scattered continuous animations.
- Stagger children entrance by 60–90ms, rising 16–32px with opacity.
- Exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`).
- Use `transform` and `opacity` only; always respect `@media (prefers-reduced-motion: reduce)`.
