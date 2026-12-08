import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/blueprints/ui/toggle-group";

export default function Button45() {
  return (
    <ToggleGroup className="inline-flex" type="single" variant="outline">
      <ToggleGroupItem value="left">Start</ToggleGroupItem>
      <ToggleGroupItem value="center">Middle</ToggleGroupItem>
      <ToggleGroupItem value="right">End</ToggleGroupItem>
    </ToggleGroup>
  );
}
