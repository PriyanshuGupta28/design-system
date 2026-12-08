import {
  BellIcon,
  LifeBuoyIcon,
  Link2Icon,
  PlusIcon,
  ShieldCheckIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionPrimitive,
} from "@/blueprints/ui/accordion";

const items = [
  {
    content:
      "Link a Google, GitHub or Microsoft login so you can sign in with one click and carry your settings between tools. Any linked login can be disconnected whenever you like.",
    icon: Link2Icon,
    id: "1",
    sub: "Review the logins tied to your profile",
    title: "Linked logins",
  },
  {
    content:
      "Pick the messages you want to hear about: sign-in warnings, invoices, release notes, weekly summaries and planned downtime. Each one can arrive by email, text message or a push alert on your phone.",
    icon: BellIcon,
    id: "2",
    sub: "Decide what reaches your inbox",
    title: "Alerts",
  },
  {
    content:
      "Guard your profile with a second check at sign-in. Use a code app, a text message or a hardware key. For the strongest protection we suggest a code app over text messages.",
    icon: ShieldCheckIcon,
    id: "3",
    sub: "Add a second lock to your profile",
    title: "Two-step sign-in",
  },
  {
    content:
      "Our helpers are online day and night. Ask about invoices, bugs or anything else through chat, write to help@fieldnote.test, or book a call with an engineer. Teams on the larger plan get priority replies.",
    icon: LifeBuoyIcon,
    id: "4",
    sub: "Someone is always on hand",
    title: "Talk to us",
  },
];

export default function Accordion13() {
  return (
    <div className="space-y-4">
      <h2 className="font-bold text-xl">Icon, subtitle and plus and minus</h2>
      <Accordion className="w-full" collapsible defaultValue="3" type="single">
        {items.map((item) => (
          <AccordionItem className="py-2" key={item.id} value={item.id}>
            <AccordionPrimitive.Header className="flex">
              <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between rounded-md py-2 text-left font-semibold text-[15px] leading-6 outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>svg>path:last-child]:origin-center [&>svg>path:last-child]:transition-all [&>svg>path:last-child]:duration-200 [&[data-panel-open]>svg>path:last-child]:rotate-90 [&[data-panel-open]>svg>path:last-child]:opacity-0 [&[data-panel-open]>svg]:rotate-180">
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full border"
                  >
                    <item.icon className="opacity-60" size={16} />
                  </span>
                  <span className="flex flex-col space-y-1">
                    <span>{item.title}</span>
                    {item.sub && (
                      <span className="font-normal text-sm">{item.sub}</span>
                    )}
                  </span>
                </span>
                <PlusIcon
                  aria-hidden="true"
                  className="pointer-events-none shrink-0 opacity-60 transition-transform duration-200"
                  size={16}
                />
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionContent className="ms-3 ps-10 pb-2 text-muted-foreground">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
