# UI-first Workflow

## Core Rule

Agentic frontend work starts with UI classification, not app code.

> The agent must classify UI before generating UI. Unclassified UI is a decision-pending state.

## Required Preflight

Before writing feature UI code, produce a UI plan:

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

## Existing Pattern Search

Search before creating any new surface or product pattern. Search by concept, not just filename:

- domain noun: user, policy, resource, project, permission
- user action: approve, reject, delete, invite, assign, revoke
- UI role: picker, status, badge, empty state, filter, table action, detail panel
- state meaning: pending, failed, readonly, permission denied
- surface: list, detail, modal, drawer, form, settings page
- data shape: entity summary, relation selector, audit log, validation result

If the same product concept exists, reuse or merge it. Do not create a second silent implementation.

## State Matrix

Every meaningful UI surface must define applicable states. Each state must be one of:

- `handled`
- `not-applicable`
- `delegated`

Base states:

```text
loading
empty
error
success / populated
disabled
readonly
pending / submitting
validation error
permission denied
partial data
long content
many items
narrow layout
```

Example:

```text
loading: handled
empty: handled
error: handled
success: handled
permission denied: delegated-to-route
readonly: not-applicable
long content: handled
narrow layout: handled
```

## Duplicate Handling

When duplicate or near-duplicate UI is found:

1. Merge immediately when safe.
2. If merge is out of scope, create a traceable debt/metric entry.
3. Never add an untracked duplicate.

Debt labels:

```text
needs-classification
needs-design-decision
duplicate-candidate
missing-state-story
missing-owner-boundary
visual-drift-risk
legacy-violation
```

## Ownership Boundary

Do not move repeated UI to global `shared` by default.

Place reusable UI at the closest coherent ownership boundary. `shared` is only for product language that has stabilized across boundaries.

Repeated does not mean shared. Named product language can become shared.
