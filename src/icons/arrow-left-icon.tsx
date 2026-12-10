import { Echo, IconBase, type IconProps } from "./icon-base";

export function ArrowLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="M19 11H5M10 5l-6 6 6 6" />
      </Echo>
    </IconBase>
  );
}
