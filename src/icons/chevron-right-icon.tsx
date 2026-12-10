import { Echo, IconBase, type IconProps } from "./icon-base";

export function ChevronRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="m8 5 6 6-6 6" />
      </Echo>
    </IconBase>
  );
}
