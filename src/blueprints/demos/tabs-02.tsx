import { Badge, Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components";

const INBOXES = [
  { value: "primary", label: "Primary", count: 12, tone: "default" as const, text: "Conversations from people you work with most." },
  { value: "updates", label: "Updates", count: 4, tone: "secondary" as const, text: "Receipts, confirmations and automated notices." },
  { value: "archive", label: "Archive", count: 0, tone: "outline" as const, text: "Threads you have set aside for later." },
];

export default function Tabs02() {
  return (
    <Tabs className="w-full max-w-md" defaultValue="primary">
      <TabsList aria-label="Mailbox views" className="max-w-full overflow-x-auto">
        {INBOXES.map((box) => (
          <TabsTab key={box.value} value={box.value}>
            {box.label}
            {box.count > 0 && (
              <Badge variant={box.tone}>
                {box.count}
                <span className="sr-only"> items</span>
              </Badge>
            )}
          </TabsTab>
        ))}
        <TabsIndicator />
      </TabsList>
      {INBOXES.map((box) => (
        <TabsPanel key={box.value} value={box.value}>
          <p className="text-muted-foreground">{box.text}</p>
        </TabsPanel>
      ))}
    </Tabs>
  );
}
