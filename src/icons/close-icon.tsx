import { Echo, IconBase, type IconProps } from "./icon-base";

export function CloseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="M5 5l12 12M17 5 5 17" />
      </Echo>
    </IconBase>
  );
}
