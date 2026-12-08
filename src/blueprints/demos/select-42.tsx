import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

const countries = [
  {
    continent: "Americas",
    items: [
      { flag: "🇧🇷", label: "Brazil", value: "1" },
      { flag: "🇨🇱", label: "Chile", value: "2" },
      { flag: "🇵🇪", label: "Peru", value: "3" },
    ],
  },
  {
    continent: "Africa",
    items: [
      { flag: "🇰🇪", label: "Kenya", value: "4" },
      { flag: "🇬🇭", label: "Ghana", value: "5" },
      { flag: "🇪🇬", label: "Egypt", value: "6" },
    ],
  },
  {
    continent: "Asia",
    items: [
      { flag: "🇻🇳", label: "Vietnam", value: "7" },
      { flag: "🇹🇭", label: "Thailand", value: "8" },
      { flag: "🇰🇷", label: "South Korea", value: "9" },
    ],
  },
  {
    continent: "Europe",
    items: [
      { flag: "🇪🇸", label: "Spain", value: "10" },
      { flag: "🇮🇹", label: "Italy", value: "11" },
      { flag: "🇵🇹", label: "Portugal", value: "12" },
    ],
  },
  {
    continent: "Oceania",
    items: [
      { flag: "🇫🇯", label: "Fiji", value: "13" },
      { flag: "🇼🇸", label: "Samoa", value: "14" },
    ],
  },
];

export default function Select42() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Choices with flags</Label>
      <Select defaultValue="2">
        <SelectTrigger
          className="[&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_svg]:shrink-0 [&>span_svg]:text-muted-foreground/80"
          id={id}
        >
          <SelectValue placeholder="Pick a country" />
        </SelectTrigger>
        <SelectContent className="[&_*[role=option]>span>svg]:shrink-0 [&_*[role=option]>span>svg]:text-muted-foreground/80 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8">
          {countries.map((continent) => (
            <SelectGroup key={continent.continent}>
              <SelectLabel className="ps-2">{continent.continent}</SelectLabel>
              {continent.items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  <span className="text-lg leading-none">{item.flag}</span>{" "}
                  <span className="truncate">{item.label}</span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
