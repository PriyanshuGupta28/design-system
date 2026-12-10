import { ECHO_FILL, IconBase, type IconProps } from "./icon-base";

export function XCircleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="8.5" {...ECHO_FILL} />
      <circle cx="11" cy="11" r="8.5" />
      <path d="m8 8 6 6M14 8l-6 6" />
    </IconBase>
  );
}
