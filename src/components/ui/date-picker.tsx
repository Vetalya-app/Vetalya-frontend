import type { ComponentProps } from "react";

export function DatePicker(props: Omit<ComponentProps<"input">, "type">) {
  return <input {...props} type="date" />;
}
