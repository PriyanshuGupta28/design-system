import type { ReactNode } from "react";

/*
 * One small line drawing per component, on a 160 x 100 canvas: what it looks
 * like at rest, with its signature state shown (the open accordion, the
 * checked box, the highlighted menu row). Drawn in currentColor so it follows
 * the theme; "ink" parts are solid, the rest are outlines and soft bars.
 * Decorative: the card's title and description carry the meaning.
 */

const BG = "var(--ds-color-background)";

interface BoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  /** "ink" is solid; a number is a soft tint (0 to 1). */
  fill?: "ink" | number;
  dashed?: boolean;
  faint?: boolean;
}

function Box({ x, y, w, h, r = 6, fill, dashed, faint }: BoxProps) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      stroke="currentColor"
      strokeOpacity={faint ? 0.3 : 0.85}
      strokeDasharray={dashed ? "3 3" : undefined}
      fill={fill === undefined ? "none" : "currentColor"}
      fillOpacity={fill === "ink" ? 1 : fill}
    />
  );
}

/** A line of text. `light` is for text on an ink surface. */
function Bar({ x, y, w, light, o = 0.4, h = 3 }: { x: number; y: number; w: number; light?: boolean; o?: number; h?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={light ? BG : "currentColor"} fillOpacity={light ? 0.9 : o} />;
}

function Dot({ cx, cy, r = 3, ink, light }: { cx: number; cy: number; r?: number; ink?: boolean; light?: boolean }) {
  return <circle cx={cx} cy={cy} r={r} fill={light ? BG : "currentColor"} fillOpacity={ink || light ? 1 : 0.4} />;
}

const Path = ({ d, light, o = 0.85 }: { d: string; light?: boolean; o?: number }) => (
  <path d={d} stroke={light ? BG : "currentColor"} strokeOpacity={o} strokeLinecap="round" strokeLinejoin="round" fill="none" />
);

const Chevron = ({ x, y, up, light }: { x: number; y: number; up?: boolean; light?: boolean }) => (
  <Path d={up ? `M${x - 3} ${y + 1.5}l3-3 3 3` : `M${x - 3} ${y - 1.5}l3 3 3-3`} light={light} />
);

const Check = ({ x, y }: { x: number; y: number }) => <Path d={`M${x - 4} ${y}l3 3 5-6`} light />;

const THUMBNAILS: Record<string, ReactNode> = {
  button: (
    <>
      <Box x={48} y={34} w={64} h={32} r={9} fill="ink" />
      <Bar x={64} y={48} w={32} light />
    </>
  ),
  toggle: (
    <>
      <Box x={52} y={32} w={56} h={36} r={10} fill={0.14} />
      <Bar x={66} y={48} w={28} o={0.8} h={4} />
    </>
  ),
  "toggle-group": (
    <>
      <Box x={22} y={34} w={116} h={32} r={9} />
      <rect x={59} y={37} width={42} height={26} rx={6} fill="currentColor" fillOpacity={0.16} />
      <Path d="M60 37v26M100 37v26" o={0.3} />
      <Bar x={32} y={48} w={18} />
      <Bar x={69} y={48} w={22} o={0.8} />
      <Bar x={110} y={48} w={18} />
    </>
  ),
  toolbar: (
    <>
      <Box x={12} y={34} w={136} h={32} r={10} />
      <Box x={20} y={40} w={26} h={20} r={6} fill="ink" />
      <Bar x={26} y={49} w={14} light />
      <Bar x={56} y={49} w={16} />
      <Bar x={80} y={49} w={16} />
      <Path d="M104 40v20" o={0.3} />
      <Dot cx={120} cy={50} r={4} />
      <Dot cx={134} cy={50} r={4} />
    </>
  ),
  field: (
    <>
      <Bar x={36} y={24} w={30} o={0.8} />
      <Box x={36} y={34} w={88} h={22} r={7} />
      <Bar x={44} y={43} w={34} o={0.3} />
      <Bar x={36} y={66} w={52} o={0.25} />
    </>
  ),
  fieldset: (
    <>
      <Box x={26} y={20} w={108} h={62} r={9} />
      <rect x={36} y={15} width={38} height={10} fill={BG} />
      <Bar x={38} y={18} w={34} o={0.8} />
      <Box x={38} y={32} w={84} h={14} r={5} />
      <Box x={38} y={54} w={84} h={14} r={5} />
    </>
  ),
  form: (
    <>
      <Box x={32} y={14} w={96} h={20} r={6} />
      <Bar x={40} y={22} w={30} o={0.3} />
      <Box x={32} y={40} w={96} h={20} r={6} />
      <Bar x={40} y={48} w={44} o={0.3} />
      <Box x={32} y={68} w={46} h={20} r={6} fill="ink" />
      <Bar x={42} y={76} w={26} light />
    </>
  ),
  input: (
    <>
      <Box x={26} y={36} w={108} h={28} r={8} />
      <Path d="M38 44v12" />
      <Bar x={46} y={48} w={44} o={0.3} />
    </>
  ),
  textarea: (
    <>
      <Box x={30} y={18} w={100} h={64} r={8} />
      <Bar x={40} y={30} w={72} o={0.4} />
      <Bar x={40} y={40} w={80} o={0.4} />
      <Bar x={40} y={50} w={48} o={0.4} />
      <Path d="M118 76l6-6M123 76l1-1" o={0.5} />
    </>
  ),
  checkbox: (
    <>
      <Box x={44} y={38} w={24} h={24} r={7} fill="ink" />
      <Check x={56} y={50} />
      <Bar x={78} y={48} w={38} o={0.5} />
    </>
  ),
  "checkbox-group": (
    <>
      <Box x={40} y={22} w={16} h={16} r={5} fill="ink" />
      <Check x={48} y={30} />
      <Bar x={64} y={29} w={50} />
      <Box x={40} y={42} w={16} h={16} r={5} fill="ink" />
      <Check x={48} y={50} />
      <Bar x={64} y={49} w={38} />
      <Box x={40} y={62} w={16} h={16} r={5} />
      <Bar x={64} y={69} w={44} o={0.3} />
    </>
  ),
  "radio-group": (
    <>
      <circle cx={48} cy={26} r={8} stroke="currentColor" strokeOpacity={0.85} fill="none" />
      <Bar x={64} y={25} w={48} o={0.3} />
      <circle cx={48} cy={50} r={8} stroke="currentColor" strokeOpacity={0.85} fill="none" />
      <Dot cx={48} cy={50} r={4} ink />
      <Bar x={64} y={49} w={40} o={0.6} />
      <circle cx={48} cy={74} r={8} stroke="currentColor" strokeOpacity={0.85} fill="none" />
      <Bar x={64} y={73} w={52} o={0.3} />
    </>
  ),
  switch: (
    <>
      <Box x={44} y={36} w={72} h={28} r={14} />
      <Box x={78} y={40} w={34} h={20} r={10} fill="ink" />
    </>
  ),
  "number-field": (
    <>
      <Box x={22} y={34} w={116} h={32} r={9} />
      <Path d="M30 50h12M110 50h12M116 44v12" />
      <Path d="M50 34v32M130 34v32" o={0.3} />
      <Bar x={64} y={48} w={20} o={0.8} h={4} />
    </>
  ),
  "otp-field": (
    <>
      {[16, 46, 76, 106].map((x, i) => (
        <g key={x}>
          <Box x={x} y={32} w={28} h={36} r={8} fill={i < 2 ? 0.1 : undefined} />
          {i < 2 ? <Dot cx={x + 14} cy={50} r={3.5} ink /> : null}
        </g>
      ))}
    </>
  ),
  slider: (
    <>
      <rect x={20} y={48} width={120} height={4} rx={2} fill="currentColor" fillOpacity={0.18} />
      <rect x={20} y={48} width={68} height={4} rx={2} fill="currentColor" />
      <Box x={78} y={40} w={24} h={20} r={10} fill="ink" />
      <Path d="M90 45v10" light o={0.6} />
    </>
  ),
  select: (
    <>
      <Box x={26} y={14} w={108} h={26} r={8} />
      <Bar x={36} y={25} w={40} o={0.6} />
      <Chevron x={122} y={27} />
      <Box x={26} y={46} w={108} h={42} r={8} />
      <rect x={31} y={51} width={98} height={14} rx={5} fill="currentColor" fillOpacity={0.16} />
      <Bar x={38} y={57} w={36} o={0.7} />
      <Bar x={38} y={75} w={50} />
    </>
  ),
  combobox: (
    <>
      <Box x={26} y={14} w={108} h={26} r={8} />
      <Path d="M36 22v10" />
      <Bar x={44} y={25} w={26} o={0.7} />
      <Chevron x={122} y={27} />
      <Box x={26} y={46} w={108} h={42} r={8} />
      <rect x={31} y={51} width={98} height={14} rx={5} fill="currentColor" fillOpacity={0.16} />
      <Bar x={38} y={57} w={30} o={0.7} />
      <Bar x={38} y={75} w={44} />
    </>
  ),
  autocomplete: (
    <>
      <Box x={26} y={14} w={108} h={26} r={8} />
      <Bar x={36} y={25} w={22} o={0.8} />
      <Path d="M60 22v10" />
      <Bar x={36} y={52} w={56} />
      <Bar x={36} y={66} w={70} />
      <Bar x={36} y={80} w={44} />
      <Path d="M26 46h108" o={0.25} />
    </>
  ),
  dialog: (
    <>
      <Box x={8} y={8} w={144} h={84} r={8} dashed faint />
      <Box x={34} y={22} w={92} h={56} r={9} fill={0.08} />
      <Bar x={44} y={32} w={36} o={0.8} />
      <Bar x={44} y={44} w={68} />
      <Bar x={44} y={52} w={52} />
      <Box x={92} y={62} w={26} h={10} r={4} fill="ink" />
      <Path d="M116 30l5 5M121 30l-5 5" o={0.6} />
    </>
  ),
  "alert-dialog": (
    <>
      <Box x={8} y={8} w={144} h={84} r={8} dashed faint />
      <Box x={34} y={20} w={92} h={60} r={9} fill={0.08} />
      <circle cx={80} cy={34} r={7} stroke="currentColor" strokeOpacity={0.85} fill="none" />
      <Path d="M80 31v4M80 38v.5" />
      <Bar x={52} y={47} w={56} />
      <Box x={46} y={58} w={32} h={12} r={4} />
      <Box x={84} y={58} w={32} h={12} r={4} fill="ink" />
    </>
  ),
  drawer: (
    <>
      <Box x={8} y={8} w={144} h={84} r={8} dashed faint />
      <Box x={86} y={8} w={66} h={84} r={8} fill={0.08} />
      <Bar x={96} y={20} w={30} o={0.8} />
      <Bar x={96} y={34} w={46} />
      <Bar x={96} y={42} w={38} />
      <Bar x={96} y={50} w={44} />
      <Path d="M138 18l5 5M143 18l-5 5" o={0.6} />
    </>
  ),
  popover: (
    <>
      <Box x={38} y={12} w={84} h={42} r={9} fill={0.08} />
      <Bar x={48} y={22} w={34} o={0.8} />
      <Bar x={48} y={34} w={62} />
      <Bar x={48} y={42} w={44} />
      <Path d="M74 54l6 6 6-6" />
      <Box x={54} y={64} w={52} h={22} r={7} fill="ink" />
      <Bar x={66} y={73} w={28} light />
    </>
  ),
  tooltip: (
    <>
      <Box x={44} y={16} w={72} h={22} r={6} fill="ink" />
      <Bar x={54} y={25} w={52} light />
      <path d="M74 38l6 6 6-6z" fill="currentColor" />
      <Box x={58} y={52} w={44} h={26} r={8} />
      <Bar x={68} y={63} w={24} o={0.5} />
    </>
  ),
  "preview-card": (
    <>
      <Bar x={40} y={14} w={46} o={0.8} />
      <Path d="M40 22h46" o={0.6} />
      <Box x={34} y={30} w={92} h={58} r={9} fill={0.08} />
      <Box x={42} y={38} w={76} h={20} r={5} />
      <Dot cx={52} cy={74} r={6} />
      <Bar x={64} y={70} w={40} o={0.7} />
      <Bar x={64} y={78} w={28} />
    </>
  ),
  menu: (
    <>
      <Box x={52} y={8} w={56} h={20} r={7} fill="ink" />
      <Bar x={62} y={16} w={36} light />
      <Box x={44} y={34} w={72} h={56} r={8} fill={0.06} />
      <rect x={49} y={39} width={62} height={13} rx={4} fill="currentColor" fillOpacity={0.18} />
      <Bar x={56} y={44} w={34} o={0.8} />
      <Bar x={56} y={59} w={40} />
      <Path d="M49 68h62" o={0.25} />
      <Bar x={56} y={76} w={28} />
    </>
  ),
  "context-menu": (
    <>
      <Box x={14} y={14} w={132} h={72} r={8} dashed faint />
      <Box x={58} y={30} w={72} h={50} r={8} fill={0.06} />
      <rect x={63} y={35} width={62} height={13} rx={4} fill="currentColor" fillOpacity={0.18} />
      <Bar x={70} y={40} w={32} o={0.8} />
      <Bar x={70} y={55} w={40} />
      <Bar x={70} y={67} w={26} />
      <path d="M44 28l12 5-5 1.5-2.5 5z" fill="currentColor" stroke={BG} strokeWidth={1} strokeLinejoin="round" />
    </>
  ),
  menubar: (
    <>
      <Box x={12} y={12} w={136} h={22} r={8} />
      <Box x={18} y={16} w={28} h={14} r={5} fill="ink" />
      <Bar x={24} y={22} w={16} light />
      <Bar x={58} y={22} w={20} />
      <Bar x={90} y={22} w={20} />
      <Box x={18} y={40} w={60} h={46} r={8} fill={0.06} />
      <rect x={23} y={45} width={50} height={12} rx={4} fill="currentColor" fillOpacity={0.18} />
      <Bar x={30} y={50} w={26} o={0.8} />
      <Bar x={30} y={65} w={32} />
      <Bar x={30} y={75} w={22} />
    </>
  ),
  "navigation-menu": (
    <>
      <Box x={10} y={10} w={140} h={22} r={8} />
      <Bar x={22} y={19} w={22} o={0.8} />
      <Path d="M22 27h22" o={0.9} />
      <Bar x={58} y={19} w={22} />
      <Bar x={94} y={19} w={22} />
      <Box x={10} y={38} w={140} h={52} r={9} fill={0.06} />
      <Box x={18} y={46} w={60} h={36} r={6} fill={0.1} />
      <Bar x={88} y={50} w={46} o={0.7} />
      <Bar x={88} y={62} w={52} />
      <Bar x={88} y={72} w={38} />
    </>
  ),
  tabs: (
    <>
      <Bar x={16} y={20} w={26} o={0.8} />
      <Bar x={56} y={20} w={26} />
      <Bar x={96} y={20} w={26} />
      <Path d="M14 30h132" o={0.25} />
      <Path d="M14 30h30" o={1} />
      <Box x={14} y={42} w={132} h={44} r={8} fill={0.06} />
      <Bar x={24} y={54} w={70} />
      <Bar x={24} y={64} w={92} />
      <Bar x={24} y={74} w={56} />
    </>
  ),
  breadcrumb: (
    <>
      <Bar x={14} y={48} w={22} />
      <Path d="M44 46l3 4-3 4" o={0.5} />
      <Bar x={54} y={48} w={28} />
      <Path d="M90 46l3 4-3 4" o={0.5} />
      <Bar x={100} y={47} w={40} o={0.85} h={5} />
    </>
  ),
  pagination: (
    <>
      <Box x={10} y={36} w={20} h={28} r={7} />
      <Path d="M23 46l-4 4 4 4" />
      {[38, 64, 90].map((x, i) => (
        <g key={x}>
          <Box x={x} y={36} w={22} h={28} r={7} fill={i === 1 ? "ink" : undefined} />
          <Bar x={x + 7} y={48} w={8} light={i === 1} o={0.5} />
        </g>
      ))}
      <Box x={118} y={36} w={20} h={28} r={7} />
      <Path d="M127 46l4 4-4 4" />
    </>
  ),
  card: (
    <>
      <Box x={36} y={10} w={88} h={80} r={11} fill={0.07} />
      <Bar x={46} y={22} w={36} o={0.85} h={4} />
      <Bar x={46} y={33} w={66} />
      <Bar x={46} y={41} w={52} />
      <Path d="M46 54h68" o={0.25} />
      <Box x={46} y={64} w={32} h={16} r={5} fill="ink" />
      <Bar x={53} y={70} w={18} light />
    </>
  ),
  badge: (
    <>
      <Box x={46} y={38} w={68} h={24} r={12} />
      <Dot cx={60} cy={50} r={3.5} ink />
      <Bar x={70} y={48} w={34} o={0.6} h={4} />
    </>
  ),
  table: (
    <>
      <Box x={14} y={14} w={132} h={72} r={9} />
      <rect x={15} y={15} width={130} height={16} rx={8} fill="currentColor" fillOpacity={0.1} />
      <Path d="M15 31h130M15 49h130M15 67h130M62 15v70M108 15v70" o={0.25} />
      <Bar x={24} y={21} w={20} o={0.8} />
      <Bar x={72} y={21} w={20} o={0.8} />
      <Bar x={118} y={21} w={18} o={0.8} />
      {[40, 58, 76].map((y) => (
        <g key={y}>
          <Bar x={24} y={y} w={24} />
          <Bar x={72} y={y} w={28} />
          <Bar x={118} y={y} w={16} />
        </g>
      ))}
    </>
  ),
  accordion: (
    <>
      <Box x={22} y={10} w={116} h={80} r={10} />
      <Bar x={32} y={20} w={42} o={0.85} h={4} />
      <Chevron x={126} y={22} up />
      <Bar x={32} y={32} w={78} />
      <Bar x={32} y={40} w={64} />
      <Path d="M22 52h116M22 72h116" o={0.3} />
      <Bar x={32} y={60} w={52} o={0.6} h={4} />
      <Chevron x={126} y={62} />
      <Bar x={32} y={80} w={38} o={0.6} h={4} />
      <Chevron x={126} y={82} />
    </>
  ),
  collapsible: (
    <>
      <Bar x={22} y={22} w={44} o={0.85} h={4} />
      <Box x={112} y={14} w={26} h={20} r={7} />
      <Chevron x={125} y={24} up />
      <Box x={22} y={42} w={116} h={16} r={7} />
      <Bar x={32} y={48} w={40} o={0.6} />
      <Box x={22} y={64} w={116} h={16} r={7} />
      <Bar x={32} y={70} w={54} o={0.6} />
    </>
  ),
  avatar: (
    <>
      <circle cx={68} cy={50} r={26} stroke="currentColor" strokeOpacity={0.85} fill="currentColor" fillOpacity={0.08} />
      <circle cx={68} cy={43} r={8} fill="currentColor" fillOpacity={0.45} />
      <path d="M52 68c2-9 8-13 16-13s14 4 16 13" fill="currentColor" fillOpacity={0.45} />
      <circle cx={102} cy={58} r={14} stroke="currentColor" strokeOpacity={0.85} fill="currentColor" fillOpacity={1} />
      <Bar x={95} y={56} w={14} light h={4} />
    </>
  ),
  separator: (
    <>
      <Bar x={36} y={22} w={50} o={0.8} h={4} />
      <Bar x={36} y={32} w={88} />
      <Path d="M24 50h112" o={0.5} />
      <Bar x={36} y={64} w={60} o={0.8} h={4} />
      <Bar x={36} y={74} w={80} />
    </>
  ),
  "scroll-area": (
    <>
      <Box x={28} y={10} w={104} h={80} r={9} />
      <Bar x={38} y={22} w={64} />
      <Bar x={38} y={34} w={72} />
      <Bar x={38} y={46} w={52} />
      <Bar x={38} y={58} w={68} />
      <Bar x={38} y={70} w={44} />
      <rect x={122} y={16} width={4} height={68} rx={2} fill="currentColor" fillOpacity={0.12} />
      <rect x={122} y={20} width={4} height={32} rx={2} fill="currentColor" />
    </>
  ),
  progress: (
    <>
      <Bar x={22} y={30} w={34} o={0.8} h={4} />
      <Bar x={116} y={30} w={22} o={0.6} h={4} />
      <rect x={22} y={44} width={116} height={10} rx={5} fill="currentColor" fillOpacity={0.14} />
      <rect x={22} y={44} width={78} height={10} rx={5} fill="currentColor" />
    </>
  ),
  meter: (
    <>
      <Bar x={22} y={28} w={34} o={0.8} h={4} />
      <rect x={22} y={42} width={116} height={14} rx={7} fill="currentColor" fillOpacity={0.14} />
      <rect x={22} y={42} width={86} height={14} rx={7} fill="currentColor" fillOpacity={0.85} />
      <Path d="M51 62v6M80 62v6M109 62v6M22 62v6M138 62v6" o={0.5} />
    </>
  ),
  toast: (
    <>
      <Box x={36} y={16} w={88} h={22} r={9} faint />
      <Box x={22} y={34} w={116} h={44} r={11} fill={0.08} />
      <circle cx={42} cy={56} r={8} stroke="currentColor" strokeOpacity={0.85} fill="none" />
      <Path d="M38.5 56l2.5 2.5 4.5-5" />
      <Bar x={58} y={49} w={44} o={0.85} h={4} />
      <Bar x={58} y={59} w={60} />
      <Path d="M124 44l5 5M129 44l-5 5" o={0.6} />
    </>
  ),
  alert: (
    <>
      <Box x={16} y={28} w={128} h={44} r={10} fill={0.06} />
      <circle cx={36} cy={50} r={8} stroke="currentColor" strokeOpacity={0.85} fill="none" />
      <Path d="M36 46v5M36 54.5v.5" />
      <Bar x={52} y={43} w={44} o={0.85} h={4} />
      <Bar x={52} y={54} w={78} />
    </>
  ),
  banner: (
    <>
      <Box x={8} y={10} w={144} h={80} r={9} faint />
      <Box x={8} y={10} w={144} h={22} r={9} fill="ink" />
      <Bar x={20} y={19} w={70} light />
      <Box x={112} y={15} w={30} h={12} r={5} fill={0.35} />
      <Bar x={22} y={48} w={90} />
      <Bar x={22} y={58} w={110} />
      <Bar x={22} y={68} w={64} />
    </>
  ),
  calendar: (
    <>
      <Box x={34} y={8} w={92} h={84} r={10} />
      <Bar x={44} y={17} w={30} o={0.8} h={4} />
      <Path d="M108 19l-3 3 3 3M116 19l3 3-3 3" o={0.6} />
      {[0, 1, 2, 3, 4].flatMap((row) =>
        [0, 1, 2, 3, 4, 5, 6].map((col) => {
          const cx = 46 + col * 11.3;
          const cy = 38 + row * 11.5;
          const on = row === 2 && col === 3;
          const range = row === 2 && col > 3 && col < 6;
          return (
            <g key={`${row}-${col}`}>
              {on ? <circle cx={cx} cy={cy} r={5} fill="currentColor" /> : null}
              {range ? <rect x={cx - 5.6} y={cy - 5} width={11.3} height={10} fill="currentColor" fillOpacity={0.16} /> : null}
              <circle cx={cx} cy={cy} r={1.4} fill={on ? BG : "currentColor"} fillOpacity={on ? 1 : 0.45} />
            </g>
          );
        }),
      )}
    </>
  ),
  crop: (
    <>
      <Box x={26} y={14} w={108} h={72} r={8} fill={0.06} />
      <path d="M26 70l30-26 24 18 18-12 36 24v12H26z" fill="currentColor" fillOpacity={0.18} />
      <circle cx={52} cy={34} r={6} fill="currentColor" fillOpacity={0.3} />
      <Box x={48} y={28} w={64} h={48} r={2} />
      <Path d="M48 28h10M48 28v10M112 28h-10M112 28v10M48 76h10M48 76v-10M112 76h-10M112 76v-10" o={1} />
    </>
  ),
  stepper: (
    <>
      <Path d="M28 40h104" o={0.25} />
      <Path d="M28 40h52" o={1} />
      <circle cx={28} cy={40} r={9} fill="currentColor" />
      <Check x={28} y={40} />
      <circle cx={80} cy={40} r={9} fill="currentColor" />
      <Bar x={76} y={39} w={8} light h={3} />
      <circle cx={132} cy={40} r={9} stroke="currentColor" strokeOpacity={0.85} fill={BG} />
      <Bar x={16} y={62} w={24} o={0.8} h={4} />
      <Bar x={68} y={62} w={24} o={0.8} h={4} />
      <Bar x={120} y={62} w={24} o={0.4} h={4} />
      <Bar x={18} y={72} w={20} />
      <Bar x={70} y={72} w={20} />
    </>
  ),
  timeline: (
    <>
      <Path d="M40 14v72" o={0.3} />
      {[22, 48, 74].map((y, i) => (
        <g key={y}>
          <circle cx={40} cy={y} r={5} fill={i === 0 ? "currentColor" : BG} stroke="currentColor" strokeOpacity={0.85} />
          <Bar x={56} y={y - 6} w={40} o={0.85} h={4} />
          <Bar x={56} y={y + 3} w={72 - i * 8} />
        </g>
      ))}
    </>
  ),
  other: (
    <>
      <Box x={20} y={16} w={50} h={32} r={8} />
      <Box x={90} y={16} w={50} h={32} r={8} fill={0.1} />
      <Box x={20} y={56} w={50} h={32} r={8} fill={0.1} />
      <Box x={90} y={56} w={50} h={32} r={8} />
      <Bar x={30} y={30} w={30} />
      <Bar x={100} y={30} w={30} />
      <Bar x={30} y={70} w={30} />
      <Bar x={100} y={70} w={30} />
    </>
  ),
};

/** Example categories that borrow another component's drawing. */
const ALIASES: Record<string, string> = {
  dropdown: "menu",
  notification: "toast",
  otp: "otp-field",
  radio: "radio-group",
};

/** The drawing for a component slug, or a plain frame if one has not been drawn yet. */
export function ComponentThumbnail({ slug }: { slug: string }) {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      strokeWidth={1.25}
      aria-hidden="true"
      focusable="false"
      className="h-full max-h-32 w-full text-foreground"
    >
      {(THUMBNAILS[ALIASES[slug] ?? slug]) ?? <Box x={40} y={26} w={80} h={48} r={10} />}
    </svg>
  );
}

export const THUMBNAIL_SLUGS = Object.keys(THUMBNAILS);
