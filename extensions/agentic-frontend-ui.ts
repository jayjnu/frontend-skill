export default function agenticFrontendUiExtension(pi) {
  pi.registerCommand("agentic-frontend-ui", {
    description: "Show the Agentic Frontend UI hard gates",
    handler: async (_args, ctx) => {
      const message = [
        "Agentic Frontend UI gates:",
        "1. No Storybook, no feature UI.",
        "2. No UI state matrix, no implementation.",
        "3. Storybook renders pure UI from fixtures, not bound app routes.",
        "4. Pure UI cannot depend on data/router/auth/query providers.",
        "5. Use agentic-frontend-ui-audit for read-only workspace compliance checks.",
      ].join("\n");

      if (ctx.hasUI) ctx.ui.notify(message, "info");
      return message;
    },
  });
}
