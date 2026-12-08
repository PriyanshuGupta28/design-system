import { IconBase, type IconProps } from "./icon-base";

export function ChevronsUpDownIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m7 15 5 5 5-5M7 9l5-5 5 5" />
    </IconBase>
  );
}
