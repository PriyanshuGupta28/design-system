import { IconBase, type IconProps } from "./icon-base";

export function ChevronsLeftRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
    </IconBase>
  );
}
