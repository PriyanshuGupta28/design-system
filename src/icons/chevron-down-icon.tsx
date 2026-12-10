import { Echo, IconBase, type IconProps } from "./icon-base";

export function ChevronDownIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="m5 8 6 6 6-6" />
      </Echo>
    </IconBase>
  );
}
