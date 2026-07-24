---
name: agentic-frontend-ui-audit
description: >
  Read-only audit skill for checking whether a frontend workspace follows the Agentic Frontend UI rules: mandatory Storybook, UI-first workflow, pure UI contracts, state matrix coverage, typed composition, import boundaries, and enforcement maturity. Use when asked to audit, diagnose, inspect, or plan migration for a frontend repo.
---

# Agentic Frontend UI Audit

This skill audits the current workspace against the Agentic Frontend UI operating rules.

It is read-only by default. Do not modify files unless the user explicitly asks for remediation.

## Audit Goal

Determine whether the repo has:

1. Storybook as the UI catalog source of truth.
2. UI state matrices backed by stories.
3. Pure UI components that render from fixtures without runtime providers.
4. Adapter/boundary separation between UI and datasource/app runtime.
5. Static enforcement through TypeScript, lint, CI, or check scripts.
6. Traceable debt/metrics for legacy gaps and duplicate UI concepts.

## Read-only Rule

During audit:

- inspect files and commands only
- do not install dependencies
- do not edit configs
- do not create stories
- do not rewrite components
- produce findings and a migration plan

If the user asks to fix findings, switch to the implementation skill/rules first.

## Mandatory Audit Workflow

### 1. Project Shape

Identify:

- package manager and lockfile
- frontend framework, if obvious
- app/source directories
- component/story/config directories
- existing design-system or UI package boundaries

### 2. Storybook Gate

Check for:

- `.storybook/`
- Storybook dependencies
- Storybook scripts
- `*.stories.*` / `*.story.*` files
- story naming and grouping conventions

Status:

```text
compliant: Storybook exists and meaningful UI states are represented
partial: Storybook exists but coverage/structure is weak
missing: no Storybook
```

Hard rule: no Storybook means the repo fails the UI catalog gate.

### 3. UI State Matrix

Look for explicit state matrix or equivalent metadata:

- scenario matrix definitions typed by Storybook `args` or the project catalog's render-input type
- discriminated UI state unions
- story coverage for loading / empty / error / success / disabled / readonly / permission states

Check whether handled states map to stories.

### 4. Pure UI Boundary

Look for separation between:

```text
pure UI        app-runtime-free rendering
adapter        data/router/store/query/auth binding
contract       state matrix, props, commands, metadata
stories        fixture-backed pure UI scenarios
```

Common file hints:

```text
*.ui.*
*.adapter.*
*.contract.*
*.stories.*
```

Do not require these exact names, but report when no equivalent boundary is visible.

### 5. Runtime Dependency Leaks

Inspect pure UI candidates for imports/usages of:

- API clients
- query/cache clients
- routers/route params
- auth/session hooks
- permission fetching
- global business stores
- feature flag data
- browser storage

If pure UI needs data/router/auth/query providers to render, mark it as not pure.

### 6. Typed Composition

Check public component APIs for structured slots typed as generic nodes.

Risky names:

```text
actions
footer
header
row
item
field
filter
emptyState
status
render*
*Slot
```

Flag structured slots using unconstrained `ReactNode`-style APIs. Prefer typed component injection or typed render functions.

### 7. Controlled / Uncontrolled Ownership

Look for component APIs mixing:

- `value`
- `defaultValue`
- `onChange`
- local mirrored props state

Report if controlled/uncontrolled modes are not discriminated or split by export.

### 8. Enforcement

Check whether rules are enforced by:

- TypeScript strictness
- ESLint/import boundary rules
- story coverage checks
- CI scripts
- custom validation scripts
- registry/debt metrics

Rules only documented in Markdown but not enforced are `manual-only`.

## Output Format

Always produce this structure:

```markdown
# Agentic Frontend UI Audit

## Verdict

- Status: compliant | partial | missing
- Biggest blocker:
- Next smallest step:

## Findings

### Hard blockers

1. ...

### Warnings

1. ...

### Existing strengths

1. ...

## Gate Status

| Gate | Status | Evidence |
|---|---|---|
| Storybook | missing/partial/compliant | ... |
| State matrix | missing/partial/compliant | ... |
| Pure UI boundary | missing/partial/compliant | ... |
| Runtime dependency isolation | missing/partial/compliant | ... |
| Typed composition | missing/partial/compliant | ... |
| Controlled/uncontrolled ownership | missing/partial/compliant | ... |
| Static enforcement | missing/partial/compliant | ... |
| Debt/metrics | missing/partial/compliant | ... |

## Migration Plan

1. ...
2. ...
3. ...

## Do Not Do

- ...
```

## Severity

- `hard blocker`: violates a hard gate; feature UI should not proceed
- `warning`: weak enforcement or drift risk
- `metric`: cannot be safely auto-proven; should be tracked
- `strength`: existing structure to reuse

## Audit Principle

Do not reward good intentions. Report only what the repository actually enforces or clearly practices.

A rule that exists only in prose is not enforced.
