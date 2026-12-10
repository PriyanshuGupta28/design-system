import { Echo, IconBase, type IconProps } from "./icon-base";

export function ChevronUpIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="m5 14 6-6 6 6" />
      </Echo>
    </IconBase>
  );
}
