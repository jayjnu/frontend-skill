---
name: agentic-frontend-ui-init
description: >
  Manual setup and migration skill for adopting the Agentic Frontend UI operating rules in a project. Use only when explicitly invoked to initialize Storybook, add project AGENTS.md references, scaffold UI contract/enforcement, or plan greenfield/brownfield migration.
disable-model-invocation: true
---

# Agentic Frontend UI Init

This skill installs or migrates a project toward the Agentic Frontend UI operating rules.

It is intentionally hidden from automatic model invocation. Use it only when the user explicitly asks to initialize, migrate, or set up the frontend workflow.

## Scope

Use this skill to help with:

- greenfield Storybook and UI contract setup
- brownfield Storybook adoption
- migration from custom UI catalogs
- project `AGENTS.md` references so agents always load `agentic-frontend-ui` for frontend work
- minimal state matrix / UI surface registry scaffolding
- lint/type/CI enforcement setup
- migration debt/metric setup

Do not use this skill for ordinary feature UI implementation. Use `agentic-frontend-ui` for that.
Do not use this skill for read-only diagnosis. Use `agentic-frontend-ui-audit` for that.

## Mandatory Setup Workflow

1. Inspect package manager, framework, existing Storybook, lint, TS config, CI, and AGENTS.md files.
2. Classify the project:
   - greenfield
   - brownfield without catalog
   - brownfield with custom catalog
3. Read the matching migration doc:
   - [Greenfield init](./docs/greenfield-init.md)
   - [Brownfield migration](./docs/brownfield-migration.md)
   - [Storybook adoption](./docs/storybook-adoption.md)
   - [AGENTS.md reference](./docs/agents-reference.md)
4. Propose the smallest setup patch that creates real gates.
5. If the user approves implementation, modify the project.

## Hard Defaults

- Storybook is mandatory.
- New UI must go to Storybook first.
- Existing custom catalogs do not replace Storybook.
- Project-level `AGENTS.md` should reference `agentic-frontend-ui` for frontend work.
- Global `~/.pi/agent/AGENTS.md` must not be modified unless the user explicitly asks.
- Legacy gaps are tracked as migration debt, not silently ignored.

## Minimum Initial Patch

Prefer the smallest setup that blocks ad hoc UI:

1. Storybook install/config.
2. One sample pure UI story.
3. UI state matrix contract helper or convention.
4. Import boundary convention or lint placeholder.
5. Project `AGENTS.md` reference.
6. Migration debt file or section when brownfield.

Do not build a platform before the project has one real UI surface using the rules.
