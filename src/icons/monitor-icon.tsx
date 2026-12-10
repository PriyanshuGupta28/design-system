import { ECHO_FILL, IconBase, type IconProps } from "./icon-base";

export function MonitorIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="3" width="17" height="12" rx="3.5" {...ECHO_FILL} />
      <rect x="3" y="3" width="17" height="12" rx="3.5" />
      <path d="M8 19h7M11.5 15v4" />
    </IconBase>
  );
}
