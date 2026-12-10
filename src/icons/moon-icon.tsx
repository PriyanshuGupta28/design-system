import { ECHO_FILL, IconBase, type IconProps } from "./icon-base";

export function MoonIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M18 12.5A7.5 7.5 0 0 1 9.5 4a7.5 7.5 0 1 0 8.5 8.5Z" {...ECHO_FILL} />
      <path d="M18 12.5A7.5 7.5 0 0 1 9.5 4a7.5 7.5 0 1 0 8.5 8.5Z" />
    </IconBase>
  );
}
