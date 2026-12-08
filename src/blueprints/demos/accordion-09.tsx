import {
  AtSignIcon,
  CommandIcon,
  EclipseIcon,
  PlusIcon,
  ZapIcon,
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
      "Our kit is shaped around the people who build with it. Everything is typed end to end, accessible by default, and backed by clear guides that we refresh with every release.",
    icon: CommandIcon,
    id: "1",
    title: "Why choose this kit over others?",
  },
  {
    content:
      "Adjust the shared tokens to restyle everything at once, or pass a className to tweak a single piece. Tailwind and a dark theme both work without extra setup.",
    icon: EclipseIcon,
    id: "2",
    title: "How do I change the look of a component?",
  },
  {
    content:
      "It is. Unused code is dropped at build time and the runtime stays light, so a typical component weighs in below 5KB once compressed.",
    icon: ZapIcon,
    id: "3",
    title: "Does the kit keep pages fast?",
  },
  {
    content:
      "Each piece follows WAI-ARIA patterns, with correct roles, full keyboard control and clear announcements. We check them by hand with NVDA, VoiceOver and JAWS before shipping.",
    icon: AtSignIcon,
    id: "4",
    title: "How well do the components support assistive tech?",
  },
];

export default function Accordion09() {
  return (
    <div className="space-y-4">
      <h2 className="font-bold text-xl">Leading icon with plus and minus</h2>
      <Accordion className="w-full" collapsible defaultValue="3" type="single">
        {items.map((item) => (
          <AccordionItem className="py-2" key={item.id} value={item.id}>
            <AccordionPrimitive.Header className="flex">
              <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between gap-4 rounded-md py-2 text-left font-semibold text-[15px] text-sm leading-6 outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&>svg>path:last-child]:origin-center [&>svg>path:last-child]:transition-all [&>svg>path:last-child]:duration-200 [&[data-panel-open]>svg>path:last-child]:rotate-90 [&[data-panel-open]>svg>path:last-child]:opacity-0 [&[data-panel-open]>svg]:rotate-180">
                <span className="flex items-center gap-3">
                  <item.icon
                    aria-hidden="true"
                    className="shrink-0 opacity-60"
                    size={16}
                  />
                  <span>{item.title}</span>
                </span>
                <PlusIcon
                  aria-hidden="true"
                  className="pointer-events-none shrink-0 opacity-60 transition-transform duration-200"
                  size={16}
                />
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionContent className="ps-7 pb-2 text-muted-foreground">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
