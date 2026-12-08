"use client";

import {
  Field,
  FieldDescription,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { CircleIcon, CodeIcon, MonitorIcon } from "@/icons";

const channels = [
  {
    label: "Digest",
    value: "digest",
    note: "One summary each morning",
    icon: CircleIcon,
  },
  {
    label: "Live",
    value: "live",
    note: "Ping me as things happen",
    icon: MonitorIcon,
  },
  {
    label: "Webhook",
    value: "webhook",
    note: "Send events to my endpoint",
    icon: CodeIcon,
  },
];

export default function Select02() {
  return (
    <Field name="channel" className="max-w-xs">
      <FieldLabel>Delivery style</FieldLabel>
      <Select items={channels} defaultValue="digest">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {channels.map(({ label, value, note, icon: Icon }) => (
            <SelectItem key={value} value={value}>
              <span className="flex items-center gap-3">
                <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
                <span className="flex flex-col">
                  <span>{label}</span>
                  <span className="text-xs text-muted-foreground">{note}</span>
                </span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldDescription>You can change this whenever you like.</FieldDescription>
    </Field>
  );
}
