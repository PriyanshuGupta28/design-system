import { ECHO_FILL, IconBase, type IconProps } from "./icon-base";

export function SunIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="3.5" {...ECHO_FILL} />
      <circle cx="11" cy="11" r="3.5" />
      <path d="M11 2v1.5M11 18.5V20M4.6 4.6l1 1M16.4 16.4l1 1M2 11h1.5M18.5 11H20M4.6 17.4l1-1M16.4 5.6l1-1" />
    </IconBase>
  );
}
