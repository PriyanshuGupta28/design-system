import { Echo, IconBase, type IconProps } from "./icon-base";

export function ChevronsLeftRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="m8 6-4 5 4 5" />
        <path d="m14 6 4 5-4 5" />
      </Echo>
    </IconBase>
  );
}
