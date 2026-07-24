# Storybook Adoption

## Core Rule

Storybook is mandatory for projects adopting Agentic Frontend UI.

> No Storybook, no feature UI.

A custom catalog may exist, but it is not the source of truth for this workflow. Treat custom catalogs as legacy documentation, migration input, or auxiliary docs.

## Greenfield

Add Storybook during project scaffolding before feature UI work.

Minimum initial stories:

- design tokens
- typography
- spacing / layout primitives
- base controls
- feedback states
- sample surface with state matrix

The design does not need to be final. The catalog contract must exist.

## Brownfield, No Catalog

Add Storybook before new feature UI work. Do not migrate the whole app first.

Minimum adoption:

1. Install Storybook.
2. Add pure UI stories for the current feature.
3. Define state matrix for the current feature.
4. Expose only the existing base components needed by the current work.
5. Add debt entries for missing legacy coverage.

## Brownfield, Custom Catalog Exists

Add Storybook anyway.

Migration order:

1. Install Storybook.
2. Inventory existing catalog surfaces.
3. Add new UI only to Storybook.
4. Move touched legacy UI into Storybook when modified.
5. Track gaps between custom catalog and Storybook as debt/metric.

## Minimal Commands

Choose the package manager already used by the project. Do not switch package managers as part of this skill.

Examples:

```bash
npm create storybook@latest
pnpm create storybook@latest
yarn create storybook
```

Before running installs, inspect the repo and ask when package manager or framework is unclear.

## Completion

Storybook adoption is not complete until at least one meaningful pure UI surface has fixture-backed stories for its handled states.
