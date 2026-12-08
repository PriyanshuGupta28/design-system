import { BoxIcon, HouseIcon, PanelsTopLeftIcon } from "lucide-react";
import { ScrollArea, ScrollBar } from "@/blueprints/ui/scroll-area";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs14() {
  return (
    <Tabs defaultValue="tab-1">
      <ScrollArea>
        <TabsList className="relative mb-3 h-auto w-full gap-0.5 bg-transparent p-0 before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-border">
          <TabsTrigger
            className="overflow-hidden rounded-b-none border-x border-t bg-muted py-2 data-active:z-10 data-active:shadow-none"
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
            className="overflow-hidden rounded-b-none border-x border-t bg-muted py-2 data-active:z-10 data-active:shadow-none"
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
            className="overflow-hidden rounded-b-none border-x border-t bg-muted py-2 data-active:z-10 data-active:shadow-none"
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
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      <TabsContent value="tab-1">
        <p className="p-4 pt-1 text-center text-muted-foreground text-xs">
          Panel 1 has nothing to show yet
        </p>
      </TabsContent>
      <TabsContent value="tab-2">
        <p className="p-4 pt-1 text-center text-muted-foreground text-xs">
          Panel 2 has nothing to show yet
        </p>
      </TabsContent>
      <TabsContent value="tab-3">
        <p className="p-4 pt-1 text-center text-muted-foreground text-xs">
          Panel 3 has nothing to show yet
        </p>
      </TabsContent>
    </Tabs>
  );
}
