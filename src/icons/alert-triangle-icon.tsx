import { ECHO_FILL, IconBase, type IconProps } from "./icon-base";

export function AlertTriangleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9.7 4.7 3 16.5a2 2 0 0 0 1.7 3h13.6a2 2 0 0 0 1.7-3L12.3 4.7a1.5 1.5 0 0 0-2.6 0Z" {...ECHO_FILL} />
      <path d="M9.7 4.7 3 16.5a2 2 0 0 0 1.7 3h13.6a2 2 0 0 0 1.7-3L12.3 4.7a1.5 1.5 0 0 0-2.6 0Z" />
      <path d="M11 9v4.5M11 16.5h.01" />
    </IconBase>
  );
}
