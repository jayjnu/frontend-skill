export type UiStateHandling = "handled" | "not-applicable" | "delegated";

export type UiSurfaceContract<StateName extends string> = {
  id: string;
  owner: string;
  productConcept: string;
  catalogPath: string;
  pureEntry: string;
  adapterEntry?: string;
  states: Record<StateName, UiStateHandling>;
};

export function defineUiSurface<StateName extends string>(
  contract: UiSurfaceContract<StateName>,
): UiSurfaceContract<StateName> {
  return contract;
}

export const policyListSurface = defineUiSurface({
  id: "policy-list",
  owner: "policy-management",
  productConcept: "Policy List",
  catalogPath: "Policy/List",
  pureEntry: "PolicyListUi",
  adapterEntry: "PolicyListAdapter",
  states: {
    loading: "handled",
    empty: "handled",
    error: "handled",
    ready: "handled",
    permissionDenied: "delegated",
    readonly: "not-applicable",
    longContent: "handled",
    narrowLayout: "handled",
  },
});
