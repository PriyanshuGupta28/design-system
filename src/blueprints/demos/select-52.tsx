import { Label } from "@/blueprints/ui/label";
import MultipleSelector, {
  type Option,
} from "@/blueprints/ui/multiselect";

const frameworks: Option[] = [
  {
    label: "Cedar",
    value: "next.js",
  },
  {
    label: "Birch",
    value: "sveltekit",
  },
  {
    label: "Maple",
    value: "nuxt.js",
  },
  {
    label: "Willow",
    value: "remix",
  },
  {
    label: "Alder",
    value: "astro",
  },
  {
    label: "Hazel",
    value: "angular",
  },
  {
    label: "Rowan",
    value: "vue",
  },
  {
    label: "Elm",
    value: "react",
  },
  {
    label: "Ash",
    value: "ember",
  },
  {
    label: "Oak",
    value: "gatsby",
  },
  {
    label: "Pine",
    value: "eleventy",
  },
  {
    label: "Fir",
    value: "solid",
  },
  {
    label: "Larch",
    value: "preact",
  },
  {
    label: "Yew",
    value: "qwik",
  },
  {
    label: "Aspen",
    value: "alpine",
  },
  {
    label: "Linden",
    value: "lit",
  },
];

export default function Select52() {
  return (
    <div className="*:not-first:mt-2">
      <Label>Multi-pick with prompt and clear</Label>
      <MultipleSelector
        commandProps={{
          label: "Pick some trees",
        }}
        defaultOptions={frameworks}
        emptyIndicator={<p className="text-center text-sm">Nothing matches</p>}
        placeholder="Pick some trees"
      />
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Pattern adapted from{" "}
        <a
          className="underline hover:text-foreground"
          href="https://shadcnui-expansions.typeart.cc/docs/multiple-selector"
          rel="noreferrer noopener nofollow"
          target="_blank"
        >
          shadcn/ui expansions
        </a>
      </p>
    </div>
  );
}
