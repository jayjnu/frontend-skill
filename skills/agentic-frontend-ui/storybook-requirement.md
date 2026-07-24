# Storybook Requirement

## Core Rule

Storybook is mandatory for this skill.

> No Storybook, no feature UI.

A custom catalog may exist, but it is not the source of truth for this skill. Treat custom catalogs as legacy documentation, migration input, or auxiliary docs. New UI surfaces, state matrices, and pure UI scenarios must be represented in Storybook.

## Why

A UI matrix written only in prose rots. Agentic coding needs UI states to be discoverable, fixture-backed, and inspectable before app runtime.

Storybook is where UI is discovered. Application routes are where bound behavior runs.

## Story Definition

A story is a pure UI scenario:

- named by product concept and state
- rendered without live backend data
- rendered without app route setup
- backed by explicit fixtures
- connected to a state matrix entry

Example paths:

```text
Policy/List/Loading
Policy/List/Empty
Policy/List/Error
Policy/List/Populated
Policy/List/PermissionDenied
Policy/List/ReadonlyRole
Policy/List/LongPolicyName
Policy/List/ManyItems
```

## Mandatory Story Coverage

For every meaningful UI surface:

1. Create a Storybook story for each `handled` state.
2. Mark `not-applicable` and `delegated` states in metadata or registry.
3. Render the pure UI entry, not the app-bound adapter.
4. Use fixtures, not live data providers.

## Adoption Rules

### Greenfield

Add Storybook during project scaffolding before feature UI work.

Minimum initial stories:

- design tokens
- typography
- spacing / layout primitives
- base controls
- feedback states
- sample surface with state matrix

### Brownfield, no catalog

Add Storybook before new feature UI work. Do not migrate the whole app first. Start with:

- Storybook install
- current feature pure UI stories
- state matrix for the current feature
- only the existing base components needed by the current work

### Brownfield, custom catalog exists

Add Storybook anyway.

Migration order:

1. Install Storybook.
2. Inventory existing catalog surfaces.
3. Add new UI only to Storybook.
4. Move touched legacy UI into Storybook when modified.
5. Track gaps between legacy catalog and Storybook as debt/metric.

## Completion Rule

A UI surface is incomplete until its handled states are visible in Storybook.
