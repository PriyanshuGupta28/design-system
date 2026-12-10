import { Echo, IconBase, type IconProps } from "./icon-base";

export function PlusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="M11 4v14M4 11h14" />
      </Echo>
    </IconBase>
  );
}
