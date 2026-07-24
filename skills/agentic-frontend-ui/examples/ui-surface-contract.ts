// A UI surface contract should be encoded in the input type of the UI catalog
// library already used by the project.
//
// This example uses Storybook CSF, so the input type is Storybook `args`.
// For another catalog/test renderer, use that tool's render-input type instead.
// Do not invent a parallel metadata registry unless the project truly needs one.

import type { Meta, StoryObj } from "@storybook/react";
import { PolicyListUi } from "./pure-ui-contract";

type HandledScenario<TInput> = {
  status: "handled";
  input: TInput;
};

type DelegatedScenario = {
  status: "delegated";
  to: string;
  reason: string;
};

type NotApplicableScenario = {
  status: "not-applicable";
  reason: string;
};

type Scenario<TInput> = HandledScenario<TInput> | DelegatedScenario | NotApplicableScenario;

type ScenarioMatrix<TInput, TScenario extends string> = Record<TScenario, Scenario<TInput>>;

const meta: Meta<typeof PolicyListUi> = {
  title: "Policy/List",
  component: PolicyListUi,
  tags: ["pure-ui", "surface", "state-matrix"],
};

export default meta;

type Story = StoryObj<typeof meta>;
type StoryInput = NonNullable<Story["args"]>;

type PolicyListScenario =
  | "loading"
  | "empty"
  | "error"
  | "ready"
  | "permissionDenied"
  | "longContent"
  | "narrowLayout"
  | "readonly";

const noop = () => undefined;

const items = [
  {
    id: "policy-1",
    name: "Require MFA for administrators",
    statusLabel: "Enabled",
    statusTone: "success" as const,
  },
];

function handledInput<TInput>(scenario: Scenario<TInput>): TInput {
  if (scenario.status !== "handled") {
    throw new Error("Scenario is not handled by this UI surface.");
  }

  return scenario.input;
}

const scenarioMatrix: ScenarioMatrix<StoryInput, PolicyListScenario> = {
  loading: {
    status: "handled",
    input: {
      state: { kind: "loading" },
      onCommand: noop,
    },
  },
  empty: {
    status: "handled",
    input: {
      state: { kind: "empty" },
      onCommand: noop,
    },
  },
  error: {
    status: "handled",
    input: {
      state: { kind: "error", message: "Failed to load policies." },
      onCommand: noop,
    },
  },
  ready: {
    status: "handled",
    input: {
      state: { kind: "ready", items },
      onCommand: noop,
    },
  },
  permissionDenied: {
    status: "handled",
    input: {
      state: { kind: "permission-denied" },
      onCommand: noop,
    },
  },
  longContent: {
    status: "handled",
    input: {
      state: {
        kind: "ready",
        items: [
          {
            ...items[0],
            name: "Require multi-factor authentication for every administrator, emergency access account, and privileged service account across all production workspaces",
          },
        ],
      },
      onCommand: noop,
    },
  },
  narrowLayout: {
    status: "handled",
    input: {
      state: { kind: "ready", items },
      onCommand: noop,
    },
  },
  readonly: {
    status: "not-applicable",
    reason: "policy list has no editable fields",
  },
};

export const Loading: Story = {
  args: handledInput(scenarioMatrix.loading),
};

export const Empty: Story = {
  args: handledInput(scenarioMatrix.empty),
};

export const Error: Story = {
  args: handledInput(scenarioMatrix.error),
};

export const Ready: Story = {
  args: handledInput(scenarioMatrix.ready),
};

export const PermissionDenied: Story = {
  args: handledInput(scenarioMatrix.permissionDenied),
};

export const LongContent: Story = {
  args: handledInput(scenarioMatrix.longContent),
};

export const NarrowLayout: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  args: handledInput(scenarioMatrix.narrowLayout),
};

// Best-practice checks for a small custom CI script:
// - every handled scenario has an exported catalog entry
// - every handled scenario input is typed by the catalog library's input type
// - delegated / not-applicable scenarios include `to` or `reason`
// - catalog entries render pure UI, not routes or data-bound adapters
