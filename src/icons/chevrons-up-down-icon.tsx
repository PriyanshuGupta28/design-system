import { Echo, IconBase, type IconProps } from "./icon-base";

export function ChevronsUpDownIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="m6 8 5-4 5 4" />
        <path d="m6 14 5 4 5-4" />
      </Echo>
    </IconBase>
  );
}
