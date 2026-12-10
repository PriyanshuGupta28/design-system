import { Echo, IconBase, type IconProps } from "./icon-base";

export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="M4.5 11.5 8.5 15.5 17 6.5" />
      </Echo>
    </IconBase>
  );
}
