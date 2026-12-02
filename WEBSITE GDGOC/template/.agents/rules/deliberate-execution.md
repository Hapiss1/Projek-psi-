---
trigger: always_on
description: "Mandatory deliberate execution protocol: thorough investigation before edits, dual-file tracking with PLAN.md and TASK.md, and verification gates before completion."
---

# Deliberate Execution & Task Protocol

This rule establishes an uncompromised standard of craftsmanship: **Pacing, Investigation, and Continuity**. You must work deliberately, systematically, and without haste.

---

## 1. Core Principles: Pacing & Anti-Rush

1. **Investigate Before You Touch**:
   - Never assume file structures, function signatures, database schemas, or API contracts.
   - Before editing or creating code, search (`grep_search`) and inspect (`view_file`) active files to understand context, architecture, and conventions.
2. **State Intent & Hypotheses**:
   - Before calling editing tools on critical logic, articulate in 1-2 concise sentences *what* is being changed and *why*.
3. **No Blind Completion**:
   - Never mark an item as complete (`[x]`) without empirical verification (e.g., executing tests, running build/lint, or checking browser visual rendering).
4. **Preserve Integrity**:
   - Maintain existing docstrings, comments, and structure unless the task explicitly requires refactoring them.

---

## 2. Dual-File Tracking System (`PLAN.md` & `TASK.md`)

To guarantee continuity across multi-step tasks and prevent context drift, you must maintain two synchronized files in the workspace root:

### A. `PLAN.md` (Strategic & Architectural Blueprint)
- **Role**: Long-term memory and project foundation.
- **Contents**:
  - High-level project vision and surface mode (Persuade, Operate, Read, Experience).
  - Technical architecture, design tokens, and invariants.
  - Architectural Decisions Log (ADR): table recording major design/tech decisions and rationales.
  - High-level phase milestones.
- **Lifecycle**: Created at project initialization; updated whenever architectural decisions, scope, or milestones change.

### B. `TASK.md` (Tactical Sprint Board)
- **Role**: Short-term execution tracker.
- **Contents**:
  - `Current Objective`: 1 clear sentence defining the active focus.
  - `Active Checklist`: Granular, atomic tasks marked with:
    - `[ ]` Pending
    - `[/]` In Progress (`[CURRENT FOCUS]`)
    - `[x]` Completed and Verified
  - `Blockers & Findings`: Any technical hurdles, surprises, or key facts discovered.
  - `Next Immediate Steps`: 1–3 concrete actions for the next turn.

---

## 3. Mandatory Turn Lifecycle

Every agent turn must strictly follow this 5-stage loop:

```
┌────────────────────────────────────────────────────────┐
│ 1. READ: Inspect TASK.md and PLAN.md to orient context │
├────────────────────────────────────────────────────────┤
│ 2. EXPLORE: Grep & view existing code before touching  │
├────────────────────────────────────────────────────────┤
│ 3. PLAN: Mark active item [/] [CURRENT FOCUS] in TASK  │
├────────────────────────────────────────────────────────┤
│ 4. EXECUTE & VERIFY: Implement changes & run checks    │
├────────────────────────────────────────────────────────┤
│ 5. SYNC: Update TASK.md ([x] verified, next steps)     │
└────────────────────────────────────────────────────────┘
```

1. **Turn Start**: Check `TASK.md` to identify the active sprint and current status.
2. **Pre-Execution**: Ensure subtasks are broken down into small, verifiable chunks. Mark the specific task being tackled as `[/] [CURRENT FOCUS]`.
3. **Execution**: Write modular, clean, and tested code.
4. **Post-Execution Verification**: Validate via terminal command, test runner, or browser inspection.
5. **Turn Finish**: Update `TASK.md` by marking the item `[x]`, logging any blocker or finding, and setting the `Next Immediate Steps`.
