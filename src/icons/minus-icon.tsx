import { Echo, IconBase, type IconProps } from "./icon-base";

export function MinusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="M4 11h14" />
      </Echo>
    </IconBase>
  );
}
