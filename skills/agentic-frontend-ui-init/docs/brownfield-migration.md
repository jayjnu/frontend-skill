# Brownfield Migration

## Rule

Legacy is not exempt. Legacy is migration backlog.

New UI and touched UI must follow this skill immediately. Existing violations can be tracked, but new ad hoc UI is not allowed.

## Brownfield, No Catalog

Before implementing new feature UI:

1. Install Storybook.
2. Add stories only for the current feature’s pure UI.
3. Define state matrix for the current feature.
4. Expose only the existing base components needed by the current work.
5. Add minimal import boundary checks for new/touched files.

Do not migrate the whole app first.

## Brownfield, Custom Catalog Exists

Add Storybook anyway.

Treat the custom catalog as migration input or auxiliary documentation, not the source of truth.

Migration sequence:

1. Install Storybook.
2. Inventory existing catalog surfaces.
3. Add all new UI to Storybook.
4. Move touched legacy UI into Storybook when modified.
5. Track gaps between custom catalog and Storybook.

## Legacy Debt Labels

Use traceable labels:

```text
legacy-no-storybook
legacy-bound-ui-only
legacy-runtime-context-in-ui
legacy-missing-state-matrix
legacy-untyped-slot
legacy-controlled-uncontrolled-mix
legacy-duplicate-candidate
```

## Boy Scout Rule

When touching legacy UI:

- add or update its state matrix
- add Storybook stories for handled states
- separate pure UI from bound adapter if runtime dependencies are present
- type structured slots
- clarify controlled/uncontrolled ownership

If full cleanup is too large, record debt with owner, reason, and revisit trigger.
