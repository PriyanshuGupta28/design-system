import { Echo, IconBase, type IconProps } from "./icon-base";

export function ChevronLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="m14 5-6 6 6 6" />
      </Echo>
    </IconBase>
  );
}
