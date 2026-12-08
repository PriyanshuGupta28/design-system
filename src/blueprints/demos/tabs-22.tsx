import { BoxIcon, HouseIcon, PanelsTopLeftIcon } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs22() {
  return (
    <Tabs
      className="w-full flex-row"
      defaultValue="tab-1"
      orientation="vertical"
    >
      <TabsList className="flex-col gap-1 rounded-none bg-transparent px-1 py-0 text-foreground">
        <TabsTrigger
          className="relative w-full justify-start after:absolute after:inset-y-0 after:start-0 after:-ms-1 after:w-0.5 hover:bg-accent hover:text-foreground data-active:bg-transparent data-active:shadow-none data-active:hover:bg-accent data-active:after:bg-primary"
          value="tab-1"
        >
          <HouseIcon
            aria-hidden="true"
            className="-ms-0.5 me-1.5 opacity-60"
            size={16}
          />
          Summary
        </TabsTrigger>
        <TabsTrigger
          className="relative w-full justify-start after:absolute after:inset-y-0 after:start-0 after:-ms-1 after:w-0.5 hover:bg-accent hover:text-foreground data-active:bg-transparent data-active:shadow-none data-active:hover:bg-accent data-active:after:bg-primary"
          value="tab-2"
        >
          <PanelsTopLeftIcon
            aria-hidden="true"
            className="-ms-0.5 me-1.5 opacity-60"
            size={16}
          />
          Workspaces
        </TabsTrigger>
        <TabsTrigger
          className="relative w-full justify-start after:absolute after:inset-y-0 after:start-0 after:-ms-1 after:w-0.5 hover:bg-accent hover:text-foreground data-active:bg-transparent data-active:shadow-none data-active:hover:bg-accent data-active:after:bg-primary"
          value="tab-3"
        >
          <BoxIcon
            aria-hidden="true"
            className="-ms-0.5 me-1.5 opacity-60"
            size={16}
          />
          Bundles
        </TabsTrigger>
      </TabsList>
      <div className="grow rounded-md border text-start">
        <TabsContent value="tab-1">
          <p className="px-4 py-3 text-muted-foreground text-xs">
            Panel 1 has nothing to show yet
          </p>
        </TabsContent>
        <TabsContent value="tab-2">
          <p className="px-4 py-3 text-muted-foreground text-xs">
            Panel 2 has nothing to show yet
          </p>
        </TabsContent>
        <TabsContent value="tab-3">
          <p className="px-4 py-3 text-muted-foreground text-xs">
            Panel 3 has nothing to show yet
          </p>
        </TabsContent>
      </div>
    </Tabs>
  );
}
