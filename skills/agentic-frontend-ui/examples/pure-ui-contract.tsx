type PolicyListItem = {
  id: string;
  name: string;
  statusLabel: string;
  statusTone: "neutral" | "success" | "warning" | "danger";
};

type PolicyListState =
  | { kind: "loading" }
  | { kind: "empty" }
  | { kind: "error"; message: string }
  | { kind: "ready"; items: PolicyListItem[] }
  | { kind: "permission-denied" };

type PolicyListCommand =
  | { type: "create-policy" }
  | { type: "open-policy"; id: string }
  | { type: "retry" };

type PolicyListUiProps = {
  state: PolicyListState;
  onCommand: (command: PolicyListCommand) => void;
};

export function PolicyListUi(props: PolicyListUiProps) {
  switch (props.state.kind) {
    case "loading":
      return <div>Loading policies…</div>;
    case "empty":
      return <button onClick={() => props.onCommand({ type: "create-policy" })}>Create policy</button>;
    case "error":
      return <button onClick={() => props.onCommand({ type: "retry" })}>{props.state.message}</button>;
    case "ready":
      return (
        <ul>
          {props.state.items.map((item) => (
            <li key={item.id}>
              <button onClick={() => props.onCommand({ type: "open-policy", id: item.id })}>{item.name}</button>
              <span data-tone={item.statusTone}>{item.statusLabel}</span>
            </li>
          ))}
        </ul>
      );
    case "permission-denied":
      return <div>You do not have permission to view policies.</div>;
  }
}
