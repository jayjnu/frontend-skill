import type { ComponentType, ReactNode } from "react";

type ActionSlotProps = {
  disabled: boolean;
  pending: boolean;
  onSubmit: () => void;
};

type ConfirmPanelProps = {
  title: string;
  description?: ReactNode; // opaque content is fine
  Action: ComponentType<ActionSlotProps>; // structured slot is typed
};

export function ConfirmPanel(props: ConfirmPanelProps) {
  return (
    <section>
      <h2>{props.title}</h2>
      {props.description}
      <props.Action disabled={false} pending={false} onSubmit={() => {}} />
    </section>
  );
}
