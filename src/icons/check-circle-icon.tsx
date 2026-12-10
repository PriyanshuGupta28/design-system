import { ECHO_FILL, IconBase, type IconProps } from "./icon-base";

export function CheckCircleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="8.5" {...ECHO_FILL} />
      <circle cx="11" cy="11" r="8.5" />
      <path d="m7.5 11 2.5 2.5 4.5-5" />
    </IconBase>
  );
}
