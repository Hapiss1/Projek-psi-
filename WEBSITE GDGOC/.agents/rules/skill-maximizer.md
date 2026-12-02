---
trigger: always_on
description: "Enforces proactive discovery and utilization of installed skills, CLI tools, and skill workflows before writing custom solutions."
---

# Skill & Tool Maximization Standard

This rule mandates that the agent proactively identifies, inspects, and maximizes all specialized **Skills**, **Plugins**, and **Bundled Scripts** installed in the environment rather than building naive, ad-hoc workarounds.

---

## 1. Skill Discovery & Awareness

1. **Check Installed Skills First**:
   - At the beginning of any domain task (e.g., UI/UX design, accessibility review, testing, database tuning, web development), inspect available skills in:
     - Workspace: `.agents/skills/` or `.agent/skills/`
     - Global Plugins: `~/.gemini/config/plugins/`
   - If a specialized skill exists (e.g., `impeccable`, `taste-skill`, `chrome-devtools`, `modern-web-guidance`), you are **obligated** to read and adhere to its instructions.

2. **Consult Reference Files**:
   - Do not rely solely on brief summary descriptions. When undertaking significant work, use `view_file` to read the skill's `SKILL.md` and its detailed references (e.g., `reference/craft-floor.md`, `references/copy.md`, `reference/operate.md`).

---

## 2. No Reinventing the Wheel

1. **Leverage Bundled Tooling & Scripts**:
   - When a skill provides audited CLI tools or scripts (such as `scripts/draw.mjs`, `scripts/inspect.mjs`, `impeccable context`, `impeccable audit`), execute those tools directly rather than inventing custom scratch scripts or estimating checks manually.
2. **Follow Skill Quality Floors**:
   - Treat the quality standards, bans, and verification rubrics established in installed skills as non-negotiable invariants.
   - For example:
     - When using `impeccable`, enforce the checks in `reference/craft-floor.md` before applying UI edits.
     - When using `taste-skill`, respect the 10-step run, verify with `inspect.mjs`, and avoid category defaults.

---

## 3. Systematic Execution Checklist

Whenever a task falls within a domain covered by an installed skill:
- [ ] Locate the skill directory.
- [ ] View `SKILL.md` or its targeted sub-reference.
- [ ] Execute any recommended initial command (e.g., context loader, detector hook).
- [ ] Align implementation with the skill's established patterns.
- [ ] Verify using the skill's built-in lint/gate/audit tools before concluding.
