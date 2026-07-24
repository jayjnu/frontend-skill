function notify(ctx, lines) {
  const message = lines.join("\n");
  if (ctx.hasUI) ctx.ui.notify(message, "info");
  return message;
}

export default function agenticFrontendUiExtension(pi) {
  pi.registerCommand("agentic-frontend-ui", {
    description: "Show Agentic Frontend UI implementation gates",
    handler: async (_args, ctx) =>
      notify(ctx, [
        "Agentic Frontend UI gates:",
        "1. No Storybook, no feature UI.",
        "2. No UI state matrix, no implementation.",
        "3. Storybook renders pure UI from fixtures, not bound app routes.",
        "4. Pure UI cannot depend on data/router/auth/query providers.",
      ]),
  });

  pi.registerCommand("agentic-frontend-ui-init", {
    description: "Show manual setup/migration entrypoint for Agentic Frontend UI",
    handler: async (_args, ctx) =>
      notify(ctx, [
        "Agentic Frontend UI init:",
        "Use /skill:agentic-frontend-ui-init when explicitly setting up or migrating a project.",
        "Covers Storybook adoption, UI contract scaffolding, enforcement setup, and AGENTS.md references.",
        "Hidden from automatic skill loading; call it manually when needed.",
      ]),
  });

  pi.registerCommand("agentic-frontend-ui-audit", {
    description: "Show read-only audit entrypoint for Agentic Frontend UI compliance",
    handler: async (_args, ctx) =>
      notify(ctx, [
        "Agentic Frontend UI audit:",
        "Use /skill:agentic-frontend-ui-audit for read-only workspace compliance checks.",
        "Audits Storybook, state matrix coverage, pure UI boundary, typed composition, and static enforcement.",
        "Does not modify files unless the user explicitly asks for remediation.",
      ]),
  });
}
