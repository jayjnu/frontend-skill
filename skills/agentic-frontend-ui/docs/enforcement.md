# Enforcement Patterns

## Core Rule

Frontend rules are not enforced by memory. They must be enforced by Storybook, types, lint, CI, or traceable metrics.

## Hard Rules Worth Failing CI

1. Pure UI imports runtime dependencies.
2. A meaningful surface has no Storybook story.
3. A handled matrix state has no story.
4. A Storybook story renders a bound adapter instead of pure UI.
5. A pure story needs data/router/auth/query providers.
6. A structured slot uses an unconstrained generic node API.
7. Controlled and uncontrolled props are mixed ambiguously.

## Import Boundary

Suggested file roles:

```text
*.ui.*        pure UI only
*.adapter.*   runtime binding, data loading, app state, routing
*.story.*     Storybook fixtures for pure UI
*.contract.*  state matrix, props, commands, metadata
```

Rules:

```text
*.ui.* must not import api / query / router / auth / store / runtime config
*.story.* must not import adapters, app routes, or live datasources
*.adapter.* may import runtime dependencies and pure UI contracts
```

## Story / Matrix Parity

Encode the UI state matrix using the input type of the UI catalog library already used by the project.

For Storybook, that input type is story `args`. For another catalog or test renderer, use that tool's render-input type. Do not require a project-specific metadata key such as `meta.parameters.uiSurface` unless the project already standardizes on it.

Minimum pattern:

```ts
type Scenario<TInput> =
  | { status: "handled"; input: TInput }
  | { status: "delegated"; to: string; reason: string }
  | { status: "not-applicable"; reason: string };

type ScenarioMatrix<TInput, TScenario extends string> = Record<TScenario, Scenario<TInput>>;

type Story = StoryObj<typeof meta>;
type StoryInput = NonNullable<Story["args"]>;

const scenarioMatrix: ScenarioMatrix<StoryInput, "loading" | "empty" | "error" | "ready"> = {
  loading: { status: "handled", input: { state: { kind: "loading" }, onCommand } },
  empty: { status: "handled", input: { state: { kind: "empty" }, onCommand } },
  error: { status: "handled", input: { state: { kind: "error", message: "Failed" }, onCommand } },
  ready: { status: "handled", input: { state: { kind: "ready", items: [] }, onCommand } },
};
```

CI should check:

- every `handled` scenario has an exported catalog entry
- every handled scenario input is typed by the catalog library's input type
- pure stories render without live providers
- delegated / not-applicable scenarios include `to` or `reason`

## Typed Slot Rule

Flag public component APIs where structured slots are untyped.

Bad:

```ts
type Props = {
  actions?: React.ReactNode;
};
```

Good:

```ts
type ActionProps = { disabled: boolean; onSubmit: () => void };

type Props = {
  Action: React.ComponentType<ActionProps>;
};
```

Allow generic node slots only for opaque visual content:

```text
label
description
icon
body text
```

## Controlled / Uncontrolled Rule

Flag:

- `value` without `onChange`
- `value` and `defaultValue` in the same mode
- public components that support both modes without discriminated props or split exports
- props mirrored into local state without a documented UI-interaction reason

## Duplicate and Design Drift Metrics

Semantic duplicates are hard to prove statically. Do not pretend lint can solve them completely.

Instead require metadata:

```ts
recordUiDebt({
  type: "duplicate-candidate",
  surface: "policy-status-badge",
  similarTo: "access-policy-status",
  reason: "same product concept; owner boundary unclear",
  cta: "decide owner boundary",
});
```

Metric labels:

```text
needs-classification
needs-design-decision
duplicate-candidate
missing-state-story
missing-owner-boundary
visual-drift-risk
legacy-violation
```

Hard fail missing metadata. Warn on semantic duplicates.

## Minimal Enforcement Stack

For a project adopting this skill, start with the smallest stack that works:

1. Storybook.
2. Pure UI / adapter file boundary.
3. State matrix metadata.
4. Story/matrix parity check.
5. Import boundary lint.
6. Typed slot and controlled/uncontrolled lint/type rules.

Do not build a platform first. Install the gates that block ad hoc UI.
