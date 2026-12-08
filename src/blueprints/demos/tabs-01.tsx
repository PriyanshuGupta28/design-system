import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components";

const SECTIONS = [
  { value: "brief", label: "Brief", text: "A one-page summary of the goal and the people involved." },
  { value: "timeline", label: "Timeline", text: "Milestones laid out week by week, with owners on each." },
  { value: "budget", label: "Budget", text: "Planned spend against what has been booked so far." },
];

export default function Tabs01() {
  return (
    <Tabs className="w-full max-w-md" defaultValue="brief">
      <TabsList aria-label="Project sections">
        {SECTIONS.map((section) => (
          <TabsTab key={section.value} value={section.value}>
            {section.label}
          </TabsTab>
        ))}
        <TabsIndicator />
      </TabsList>
      {SECTIONS.map((section) => (
        <TabsPanel key={section.value} value={section.value}>
          <p className="text-muted-foreground">{section.text}</p>
        </TabsPanel>
      ))}
    </Tabs>
  );
}
