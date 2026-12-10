import { Echo, IconBase, type IconProps } from "./icon-base";

export function SparklesIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <Echo>
        <path d="M9 3.5 10.6 8 15 9.5 10.6 11 9 15.5 7.4 11 3 9.5 7.4 8 9 3.5Z" />
        <path d="M17 13.5v4M15 15.5h4" />
      </Echo>
    </IconBase>
  );
}
