import { ECHO_FILL, IconBase, type IconProps } from "./icon-base";

export function PaletteIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M11 2.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.6 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-.9.7-1.6 1.6-1.6H15a4.5 4.5 0 0 0 4.5-4.5C19.5 5.9 15.7 2.5 11 2.5Z" {...ECHO_FILL} />
      <path d="M11 2.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.6 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-.9.7-1.6 1.6-1.6H15a4.5 4.5 0 0 0 4.5-4.5C19.5 5.9 15.7 2.5 11 2.5Z" />
      <circle cx="6.5" cy="10.5" r="1" />
      <circle cx="9" cy="6.5" r="1" />
      <circle cx="13.5" cy="6.5" r="1" />
    </IconBase>
  );
}
