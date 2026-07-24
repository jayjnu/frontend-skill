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

type SelectProps<T> = {
  options: Array<{ label: string; value: T }>;
} & (ControlledProps<T> | UncontrolledProps<T>);

export function Select<T>(props: SelectProps<T>) {
  if (props.mode === "controlled") {
    return <select value={String(props.value)} onChange={() => props.onChange(props.value)} />;
  }

  return <select defaultValue={props.defaultValue === undefined ? undefined : String(props.defaultValue)} />;
}
