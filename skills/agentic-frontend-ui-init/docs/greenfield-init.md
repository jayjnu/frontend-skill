# Greenfield Init

## Rule

For greenfield projects, Storybook and frontend enforcement are part of scaffolding. Feature UI cannot start first.

## Required Init Steps

1. Install Storybook.
2. Enable strict TypeScript settings where applicable.
3. Define file roles for pure UI, adapters, stories, and contracts.
4. Add a convention that expresses the scenario matrix using Storybook `args` or the project's catalog render-input type.
5. Add Storybook naming conventions.
6. Add import boundary lint.
7. Add CI checks for story/state parity.
8. Add sample surface stories.

## Minimum Storybook Seed

Create initial stories for:

- design tokens
- typography
- spacing / layout primitives
- base controls
- feedback states
- sample surface with loading / empty / error / ready

The design does not need to be visually final. The contract must exist.

## Initial Folder Pattern

Use the project’s architecture, but keep these roles distinct:

```text
ui-contracts/       surface metadata, state matrix, props, commands
ui/                 pure UI
adapters/           runtime bindings
stories/            Storybook fixtures for pure UI
```

Do not introduce a global shared layer just because something repeats once. Put UI at the closest coherent ownership boundary.

## Done Criteria

Greenfield frontend setup is not done until:

- Storybook runs
- at least one pure UI surface renders from fixtures
- state matrix metadata exists
- CI can fail missing story coverage
- pure UI cannot import runtime data dependencies
