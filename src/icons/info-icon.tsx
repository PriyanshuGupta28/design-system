import { ECHO_FILL, IconBase, type IconProps } from "./icon-base";

export function InfoIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="8.5" {...ECHO_FILL} />
      <circle cx="11" cy="11" r="8.5" />
      <path d="M11 15v-4M11 7.5h.01" />
    </IconBase>
  );
}
