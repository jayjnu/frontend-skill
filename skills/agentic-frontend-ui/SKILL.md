---
name: agentic-frontend-ui
description: >
  Opinionated frontend rules for agentic coding. Use before frontend/UI work to enforce UI-first planning, mandatory Storybook catalog, pure UI state matrices, component contracts, typed composition, and static lint/type enforcement. Trigger: frontend, UI, Storybook, design system, component, agentic coding, vibe coding, pure UI, state matrix.
---

# Agentic Frontend UI

This skill is not a suggestion list. If this skill is installed, the project has chosen a strong frontend operating rule:

> UI is not an incidental byproduct of feature implementation. UI is a first-class contract that must be classified, rendered in Storybook, and statically checkable before app-bound implementation.

## Hard Gates

1. **No Storybook, no feature UI.**
2. **No UI state matrix, no implementation.**
3. **No unclassified UI.** Unclassified UI is a decision-pending state, not an implementation target.
4. **Application routes are not where UI is discovered. Storybook is.**
5. **Pure UI must render from fixtures without data/router/auth/query providers.**

## Mandatory Workflow

Before implementing frontend UI:

1. Read [UI-first workflow](./docs/ui-first-workflow.md).
2. Read [Storybook requirement](./docs/storybook-requirement.md).
3. Read [Pure UI component contract](./docs/pure-ui-contract.md).
4. Read [Enforcement patterns](./docs/enforcement.md).

For Storybook installation, greenfield setup, brownfield migration, custom catalog migration, or `AGENTS.md` references, explicitly invoke `agentic-frontend-ui-init`.

## Minimum UI Plan

Every meaningful UI surface needs this plan before implementation:

```text
UI Surface:
Product Concept:
Owner Boundary:
Scenario / Story Path:
Existing Pattern Search:
State Matrix:
Pure UI Entry:
Adapter / Bound Entry:
New UI? Why:
Needs User / Design Decision:
```

## Scope

Apply these rules to meaningful UI surfaces:

- user-facing screens, sections, dialogs, panels, forms, and complex controls
- UI with loading / empty / error / success / disabled / readonly / permission states
- reusable product patterns
- component APIs that accept injected components or slots
- UI that represents domain concepts or user decisions

Do not create boilerplate for every DOM fragment. Private visual helpers and simple layout wrappers can stay local.
