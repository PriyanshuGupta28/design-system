import { ChevronDownIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/blueprints/ui/accordion";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/blueprints/ui/collapsible";

const items = [
  {
    collapsibles: [
      {
        content:
          "Each component is trimmed down so it adds as little weight as possible.",
        title: "Is it quick to load?",
      },
      {
        content:
          "Every component has a full write-up with examples you can try right on the page.",
        title: "What are the docs like?",
      },
    ],
    id: "1",
    title: "Why choose this kit over others?",
  },
  {
    collapsibles: [
      {
        content:
          "Yes. Themes are built from tokens, so you can define your own light and dark looks.",
        title: "Can I bring my own theme?",
      },
      {
        content:
          "Tailwind is a first-class citizen, including our own utility classes.",
        title: "Does it work with Tailwind?",
      },
    ],
    id: "2",
    title: "How do I change the look of a component?",
  },
  {
    collapsibles: [
      {
        content:
          "Only what you import gets bundled, so the extra weight is usually small.",
        open: true,
        title: "How much does it add to my bundle?",
      },
      {
        content:
          "Code is split per route automatically so pages load only what they need.",
        title: "How is code split up?",
      },
    ],
    id: "3",
    title: "Does the kit keep pages fast?",
  },
  {
    collapsibles: [
      {
        content:
          "We try every release with NVDA, VoiceOver and JAWS.",
        title: "Which screen readers do you test?",
      },
      {
        content:
          "Every control can be reached and used from the keyboard, following WAI-ARIA guidance.",
        title: "Can I use only the keyboard?",
      },
    ],
    id: "4",
    title: "How well do the components support assistive tech?",
  },
];

export default function Accordion22() {
  return (
    <div className="space-y-4">
      <h2 className="font-bold text-xl">Nested panels</h2>
      <Accordion
        className="w-full -space-y-px"
        collapsible
        defaultValue="3"
        type="single"
      >
        {items.map((item) => (
          <AccordionItem
            className="relative border bg-background outline-none first:rounded-t-md last:rounded-b-md last:border-b has-focus-visible:z-10 has-focus-visible:border-ring has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
            key={item.id}
            value={item.id}
          >
            <AccordionTrigger className="rounded-md px-4 py-3 text-[15px] leading-6 outline-none hover:no-underline focus-visible:ring-0">
              {item.title}
            </AccordionTrigger>
            <AccordionContent className="p-0">
              {item.collapsibles.map((collapsible, _index) => (
                <CollapsibleDemo
                  content={collapsible.content}
                  key={collapsible.title}
                  open={collapsible.open}
                  title={collapsible.title}
                />
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

function CollapsibleDemo({
  title,
  content,
  open,
}: {
  title: string;
  content: string;
  open?: boolean;
}) {
  return (
    <Collapsible className="border-t bg-accent px-4 py-3" defaultOpen={open}>
      <CollapsibleTrigger className="flex gap-2 font-semibold text-[15px] leading-6 [&[data-panel-open]>svg]:rotate-180">
        <ChevronDownIcon
          aria-hidden="true"
          className="mt-1 shrink-0 opacity-60 transition-transform duration-200"
          size={16}
        />
        {title}
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-1 overflow-hidden ps-6 text-muted-foreground text-sm transition-all ">
        {content}
      </CollapsibleContent>
    </Collapsible>
  );
}
