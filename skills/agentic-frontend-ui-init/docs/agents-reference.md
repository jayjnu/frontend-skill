# AGENTS.md Reference

## Rule

Projects adopting Agentic Frontend UI should document it in project-level `AGENTS.md` so future agents load the right skills.

Prefer project-level files:

```text
./AGENTS.md
.pi/AGENTS.md
.agents/AGENTS.md
```

Do not modify global `~/.pi/agent/AGENTS.md` unless the user explicitly asks. Global rules affect unrelated projects.

## Reference Block

Add a short block like this:

```md
## Agentic Frontend UI

For frontend/UI work, load and follow `agentic-frontend-ui`.

Hard gates:
- No Storybook, no feature UI.
- No UI state matrix, no implementation.
- Storybook renders pure UI from fixtures, not app-bound routes.
- Pure UI must not depend on data/router/auth/query providers.

For setup or migration, explicitly invoke `agentic-frontend-ui-init`.
For read-only compliance checks, invoke `agentic-frontend-ui-audit`.
```

## When Existing AGENTS.md Has Frontend Rules

Do not replace existing project rules blindly.

1. Preserve existing product-specific frontend rules.
2. Add the Agentic Frontend UI block near frontend/development instructions.
3. Resolve direct conflicts by asking the user.
4. Prefer shorter references over copying the entire skill.

## Done Criteria

The repo is properly referenced when a future agent can discover:

- ordinary frontend work uses `agentic-frontend-ui`
- setup/migration uses `agentic-frontend-ui-init`
- audit uses `agentic-frontend-ui-audit`
