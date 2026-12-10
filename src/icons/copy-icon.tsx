import { ECHO_FILL, IconBase, type IconProps } from "./icon-base";

export function CopyIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="8" y="8" width="12" height="12" rx="3.5" {...ECHO_FILL} />
      <rect x="8" y="8" width="12" height="12" rx="3.5" />
      <path d="M15.5 4.5A1.5 1.5 0 0 0 14 3H6.5A3.5 3.5 0 0 0 3 6.5V14a1.5 1.5 0 0 0 1.5 1.5" />
    </IconBase>
  );
}
