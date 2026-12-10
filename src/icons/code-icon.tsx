import { Echo, IconBase, type IconProps } from "./icon-base";

export function CodeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="m7.5 6-5 5 5 5" />
        <path d="m14.5 6 5 5-5 5" />
      </Echo>
    </IconBase>
  );
}
