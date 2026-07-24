# frontend-skill

Opinionated frontend operating rules for agentic coding: UI-first workflow, mandatory Storybook catalog, pure/composable component contracts, manual project initialization, and read-only workspace audits.

## Install as an Agent Skill

Install all skills:

```bash
npm exec --yes --package skills -- skills add jayjnu/frontend-skill --skill '*'
```

Install only the implementation rules skill:

```bash
npm exec --yes --package skills -- skills add jayjnu/frontend-skill --skill agentic-frontend-ui
```

Install only the manual init/migration skill:

```bash
npm exec --yes --package skills -- skills add jayjnu/frontend-skill --skill agentic-frontend-ui-init
```

Install only the audit skill:

```bash
npm exec --yes --package skills -- skills add jayjnu/frontend-skill --skill agentic-frontend-ui-audit
```

npx / pnpm equivalents:

```bash
npx --package skills skills add jayjnu/frontend-skill --skill agentic-frontend-ui
pnpm dlx skills add jayjnu/frontend-skill --skill agentic-frontend-ui
```

## Install as a pi package

```bash
pi install git:github.com/jayjnu/frontend-skill@main
```

For local development:

```bash
pnpm install
pnpm check
pi install ./
# or one-off
pi -e ./extensions/agentic-frontend-ui.ts
```

## Disable pi extension

This package loads both the skill and the pi extension by default. To use only the skill, disable extensions in pi package filtering:

```json
{
  "packages": [
    {
      "source": "git:github.com/jayjnu/frontend-skill@main",
      "extensions": [],
      "skills": ["skills/**"]
    }
  ]
}
```

You can also manage this interactively:

```bash
pi config
# or project-local overrides
pi config -l
```

## Contents

- `skills/agentic-frontend-ui/` — implementation rules and enforcement guidance.
- `skills/agentic-frontend-ui-init/` — manual setup/migration skill; hidden from automatic model invocation.
- `skills/agentic-frontend-ui-audit/` — read-only workspace compliance audit.
- `extensions/agentic-frontend-ui.ts` — pi extension with `/agentic-frontend-ui`, `/agentic-frontend-ui-init`, and `/agentic-frontend-ui-audit` reference commands.

Core rules:

1. No Storybook, no feature UI.
2. No UI state matrix, no implementation.
3. Application routes are not where UI is discovered. Storybook is.
4. Pure UI must render from fixtures without data/router/auth/query providers.
