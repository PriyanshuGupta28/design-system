"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components";

const regions = [
  { label: "Lisbon", value: "lisbon", group: "Europe" },
  { label: "Helsinki", value: "helsinki", group: "Europe" },
  { label: "Montreal", value: "montreal", group: "Americas" },
  { label: "Santiago", value: "santiago", group: "Americas" },
  { label: "Osaka", value: "osaka", group: "Asia Pacific" },
];

const groups = ["Europe", "Americas", "Asia Pacific"];

export default function Select03() {
  const [region, setRegion] = useState<string | null>("lisbon");
  const current = regions.find((item) => item.value === region);

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Hosting region</CardTitle>
        <CardDescription>
          Pick where your workspace data is kept.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Field name="region">
          <FieldLabel>Region</FieldLabel>
          <Select items={regions} value={region} onValueChange={setRegion}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a region" />
            </SelectTrigger>
            <SelectContent>
              {groups.map((group, index) => (
                <div key={group}>
                  {index > 0 && <SelectSeparator />}
                  <SelectGroup>
                    <SelectGroupLabel>{group}</SelectGroupLabel>
                    {regions
                      .filter((item) => item.group === group)
                      .map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                  </SelectGroup>
                </div>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          Selected
          <Badge variant={current ? "success" : "secondary"}>
            {current ? current.group : "Nothing yet"}
          </Badge>
        </div>
      </CardContent>
      <CardFooter className="justify-end">
        <Button size="sm" disabled={!region}>
          Move workspace
        </Button>
      </CardFooter>
    </Card>
  );
}
