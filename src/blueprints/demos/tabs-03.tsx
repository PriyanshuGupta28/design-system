import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components";

const RANGES = [
  { value: "day", label: "Day", figure: "148", note: "visits since midnight" },
  { value: "week", label: "Week", figure: "1,030", note: "visits in the last 7 days" },
  { value: "month", label: "Month", figure: "4,512", note: "visits in the last 30 days" },
];

export default function Tabs03() {
  return (
    <Card className="w-full max-w-sm" size="sm">
      <Tabs defaultValue="week">
        <CardHeader>
          <CardTitle>Reader traffic</CardTitle>
          <CardDescription>Choose a window to compare.</CardDescription>
        </CardHeader>
        <TabsList aria-label="Time window" className="mt-4">
          {RANGES.map((range) => (
            <TabsTab key={range.value} value={range.value}>
              {range.label}
            </TabsTab>
          ))}
          <TabsIndicator />
        </TabsList>
        {RANGES.map((range) => (
          <TabsPanel key={range.value} value={range.value}>
            <CardContent className="pt-1">
              <p className="font-semibold text-3xl tabular-nums">{range.figure}</p>
              <p className="text-muted-foreground text-sm">{range.note}</p>
            </CardContent>
          </TabsPanel>
        ))}
      </Tabs>
    </Card>
  );
}
