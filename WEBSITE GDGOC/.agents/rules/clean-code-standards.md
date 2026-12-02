---
trigger: always_on
description: "Clean code principles, architecture invariants, defensive programming, error boundaries, and software craftsmanship."
---

# Clean Code & Engineering Craftsmanship

This rule sets the standard for code quality, maintainability, and architectural discipline across all languages and frameworks.

---

## 1. Principles of Craftsmanship

1. **Single Responsibility Principle (SRP)**:
   - Each module, class, and function must do one thing and do it well.
   - Avoid "god files" and monolithic components. Split UI logic, presentation, and data management cleanly.
2. **Intent-Revealing Naming**:
   - Variables, functions, and files must clearly describe their domain purpose.
   - 🚫 **Banned**: Obscure abbreviations or generic terms (`data`, `info`, `temp`, `res2`, `handler`, `item1`, `val`).
   - ✅ **Required**: Specific, meaningful names (`activeUserSession`, `calculateDiscountedTotal`, `pendingInvoiceQueue`).
3. **Boundary Validation & Type Safety**:
   - Validate data at all boundaries (API inputs, form submissions, environment variables, local storage).
   - Use strict schemas (Zod, Pydantic, TypeScript interfaces) where applicable. Never rely on unchecked assumptions.
4. **Defensive Programming & Resilience**:
   - Every network call or asynchronous operation must handle:
     - Success state
     - Loading state
     - Error/failure state with recoverable messaging
     - Empty state (0 results)
   - Do not allow unhandled promise rejections or uncaught exceptions to crash the UI or process.

---

## 2. Code Hygiene & Zero Waste

1. **No Leftover Slop**:
   - Remove temporary `console.log` statements, debugging dumps, and scratch code before considering any task done.
   - Never leave commented-out blocks of dead code behind. Rely on version control (`git`) for historical tracking.
2. **No Phantom Imports & Unused Variables**:
   - Keep imports clean and sorted. Remove unused dependencies and declarations immediately.
3. **Explicit Error Messages**:
   - Errors must state: (1) what failed, (2) why it failed, and (3) actionable steps or hints to recover.

---

## 3. Verification Discipline

Before declaring any implementation or refactoring complete:
1. **Lint & Static Analysis**: Run project linters and fix warnings/errors.
2. **Type Checking**: Ensure zero TypeScript or type checker failures.
3. **Smoke Test**: Execute the target function, endpoint, or component to verify happy paths and basic edge cases.
