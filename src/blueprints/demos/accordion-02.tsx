import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components";
import { CheckCircleIcon, InfoIcon } from "@/icons";

const groups = [
  {
    heading: "Billing",
    icon: InfoIcon,
    items: [
      {
        body: "Invoices are issued on the first day of each month and sent to the address on file.",
        id: "billing-invoices",
        title: "When do invoices arrive?",
      },
      {
        body: "Open the plan page and pick a new tier. The difference is prorated automatically.",
        id: "billing-plan",
        title: "How do I switch plans?",
      },
    ],
  },
  {
    heading: "Security",
    icon: CheckCircleIcon,
    items: [
      {
        body: "Active sessions are listed under your profile. Sign out of any device with one click.",
        id: "security-sessions",
        title: "Where can I see signed-in devices?",
      },
      {
        body: "Add a recovery key in settings so you can still get in if you lose your phone.",
        id: "security-recovery",
        title: "What if I lose my phone?",
      },
    ],
  },
];

export default function Accordion02() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      {groups.map((group) => (
        <section aria-label={group.heading} key={group.heading}>
          <div className="mb-1 flex items-center gap-2 text-muted-foreground">
            <group.icon className="size-4" />
            <h2 className="text-xs font-medium uppercase tracking-wide">
              {group.heading}
            </h2>
          </div>
          <Accordion>
            {group.items.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.body}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      ))}
    </div>
  );
}
