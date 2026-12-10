import { Echo, IconBase, type IconProps } from "./icon-base";

export function RotateCcwIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="M3.5 4v4.5H8" />
        <path d="M4.2 12a7 7 0 1 0 1.5-5.7L3.5 8.5" />
      </Echo>
    </IconBase>
  );
}
