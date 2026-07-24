# Pure UI Component Contract

## Core Rule

Every meaningful UI surface has one canonical pure UI implementation.

Bound UI is not a copy. Bound UI is an adapter/composition wrapper that maps runtime state into the pure UI interface.

```text
Datasource / App State / Router
        ↓
Adapter / Presenter
        ↓
Presentation Model
        ↓
Pure UI Interface
        ↓
Pure UI
```

## Pure UI Must Not Know

Pure UI must not import or read:

- API clients
- query/cache clients
- router state or route params
- auth/session raw state
- permission fetching
- feature flag fetching
- global business stores
- localStorage/sessionStorage
- clocks, timers, subscriptions, or external mutable state

Pure UI may know:

- explicit props/state interfaces
- command/event interfaces
- design-system primitives
- lower-layer pure UI components
- UI-only context such as theme, density, locale formatter, direction, or accessibility preferences

## Context Rule

Data-bearing context is forbidden inside pure UI.

Allowed context:

- UI building-block internals: form groups, menus, tabs, accordions, compound controls
- global UI environment: theme, density, locale formatter, direction, accessibility preference

Forbidden context:

- API/query/cache context
- auth/session raw context
- permission data context
- router/search-param context
- feature flag data context
- global business state/store
- server-derived entity context

If it needs a data provider, router provider, auth provider, or query provider, it is not pure UI.

## Composition Rule

Prop drilling is not a reason to bind pure UI to runtime context.

Use composition boundaries instead:

```tsx
<RealDataQuery>
  {(data) => <PureUI state={toPureUiState(data)} />}
</RealDataQuery>
```

The exact framework pattern can vary, but the invariant cannot: runtime data is translated at the adapter boundary and passed into pure UI through explicit interfaces.

## Typed Slots

Composable UI must be typed. A generic node slot is allowed only for opaque content such as plain body text, descriptions, or icons.

Structured slots must have props contracts:

- action slots
- table row renderers
- filter controls
- empty state actions
- form fields
- status renderers
- detail sections
- validation / permission / loading / error handling slots

Prefer typed component injection or typed render functions over unconstrained children.

```tsx
type ActionSlotProps = {
  disabled: boolean;
  pending: boolean;
  onSubmit: () => void;
};

type Props = {
  Action: React.ComponentType<ActionSlotProps>;
  // or
  renderAction: (props: ActionSlotProps) => React.ReactNode;
};
```

Avoid structured APIs like:

```tsx
type Props = {
  actions?: React.ReactNode;
};
```

Composition is allowed only when the composition boundary is typed.

## UI State

UI state must be explicit. Prefer discriminated unions, schemas, or enums over boolean flag soup.

```ts
type PolicyListState =
  | { kind: "loading" }
  | { kind: "empty" }
  | { kind: "error"; message: string }
  | { kind: "ready"; items: PolicyListItem[] }
  | { kind: "permission-denied" };
```

New states should break rendering and story coverage until handled.

## Controlled / Uncontrolled APIs

Local UI interaction state is allowed. Ambiguous ownership is not.

Allowed local state examples:

- select open/close
- active option index
- hover/focus internals
- input composition state
- uncontrolled form field value
- temporary drag state

Rules:

1. Do not mirror business props into local state for sync.
2. Do not hide server/query/cache state in local state.
3. Separate controlled and uncontrolled APIs.

Use discriminated props:

```ts
type ControlledProps<T> = {
  mode: "controlled";
  value: T;
  onChange: (value: T) => void;
};

type UncontrolledProps<T> = {
  mode: "uncontrolled";
  defaultValue?: T;
  onChange?: (value: T) => void;
};

type SelectProps<T> = ControlledProps<T> | UncontrolledProps<T>;
```

Or split exports:

```ts
export { SelectCore } from "./SelectCore"; // controlled core
export { UncontrolledSelect } from "./UncontrolledSelect"; // convenience wrapper
```

Prefer a controlled core with an uncontrolled wrapper.
