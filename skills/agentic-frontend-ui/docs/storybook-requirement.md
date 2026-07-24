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

## Setup and Migration

This document defines the rule. It does not perform project setup.

For greenfield setup, brownfield migration, Storybook installation, custom catalog migration, or `AGENTS.md` references, explicitly invoke `agentic-frontend-ui-init`.

## Completion Rule

A UI surface is incomplete until its handled states are visible in Storybook.
