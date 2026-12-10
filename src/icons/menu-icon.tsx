import { Echo, IconBase, type IconProps } from "./icon-base";

export function MenuIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="M4 6h14M4 11h9M4 16h14" />
      </Echo>
    </IconBase>
  );
}
