import { CheckIcon, MonitorIcon, SmartphoneIcon, XIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/blueprints/ui/table";

const items = [
  {
    desktop: [
      { name: "Aurora", supported: true, version: "115" },
      { name: "Brisk", supported: true, version: "115" },
      { name: "Cinder", supported: false, version: "111" },
      { name: "Drift", supported: true, version: "101" },
      { name: "Ember", supported: false, version: "No" },
    ],
    feature: "ink-wash",
    mobile: [
      { name: "Aurora Mobile", supported: true, version: "115" },
      { name: "Cinder Mobile", supported: false, version: "No" },
      { name: "Drift Mobile", supported: true, version: "77" },
      { name: "Ember Touch", supported: false, version: "No" },
      { name: "Harbor Mobile", supported: true, version: "23" },
    ],
  },
  {
    desktop: [
      { name: "Aurora", supported: true, version: "115" },
      { name: "Brisk", supported: true, version: "115" },
      { name: "Cinder", supported: false, version: "114" },
      { name: "Drift", supported: true, version: "101" },
      { name: "Ember", supported: false, version: "No" },
    ],
    feature: "frame-snap",
    mobile: [
      { name: "Aurora Mobile", supported: true, version: "115" },
      { name: "Cinder Mobile", supported: false, version: "No" },
      { name: "Drift Mobile", supported: true, version: "77" },
      { name: "Ember Touch", supported: false, version: "No" },
      { name: "Harbor Mobile", supported: true, version: "23" },
    ],
  },
  {
    desktop: [
      { name: "Aurora", supported: true, version: "127" },
      { name: "Brisk", supported: true, version: "127" },
      { name: "Cinder", supported: false, version: "3" },
      { name: "Drift", supported: true, version: "113" },
      { name: "Ember", supported: true, version: "16.4" },
    ],
    feature: "glyph-scale",
    mobile: [
      { name: "Aurora Mobile", supported: true, version: "127" },
      { name: "Cinder Mobile", supported: true, version: "4" },
      { name: "Drift Mobile", supported: true, version: "84" },
      { name: "Ember Touch", supported: true, version: "16.4" },
      { name: "Harbor Mobile", supported: false, version: "No" },
    ],
  },
];

export default function Table14() {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-y-0 *:border-border hover:bg-transparent [&>:not(:last-child)]:border-r">
          <TableCell />
          <TableHead className="border-b text-center" colSpan={5}>
            <MonitorIcon aria-hidden="true" className="inline-flex" size={16} />
            <span className="sr-only">Desktop clients</span>
          </TableHead>
          <TableHead className="border-b text-center" colSpan={5}>
            <SmartphoneIcon
              aria-hidden="true"
              className="inline-flex"
              size={16}
            />
            <span className="sr-only">Handheld clients</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableHeader>
        <TableRow className="*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r">
          <TableCell />
          {items[0].desktop.map((browser) => (
            <TableHead
              className="h-auto py-3 align-bottom text-foreground"
              key={browser.name}
            >
              <span className="relative left-[calc(50%-.5rem)] block rotate-180 whitespace-nowrap leading-4 [text-orientation:sideways] [writing-mode:vertical-rl]">
                {browser.name}
              </span>
            </TableHead>
          ))}
          {items[0].mobile.map((browser) => (
            <TableHead
              className="h-auto py-3 align-bottom text-foreground"
              key={browser.name}
            >
              <span className="relative left-[calc(50%-.5rem)] block rotate-180 whitespace-nowrap leading-4 [text-orientation:sideways] [writing-mode:vertical-rl]">
                {browser.name}
              </span>
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow
            className="*:border-border [&>:not(:last-child)]:border-r"
            key={item.feature}
          >
            <TableHead className="font-medium text-foreground">
              {item.feature}
            </TableHead>
            {[...item.desktop, ...item.mobile].map((browser, index) => (
              <TableCell
                className="space-y-1 text-center"
                key={`${browser.name}-${index}`}
              >
                {browser.supported ? (
                  <CheckIcon
                    aria-hidden="true"
                    className="inline-flex stroke-emerald-600"
                    size={16}
                  />
                ) : (
                  <XIcon
                    aria-hidden="true"
                    className="inline-flex stroke-red-600"
                    size={16}
                  />
                )}
                <span className="sr-only">
                  {browser.supported ? "Available" : "Unavailable"}
                </span>
                <div className="font-medium text-muted-foreground text-xs">
                  {browser.version}
                </div>
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
