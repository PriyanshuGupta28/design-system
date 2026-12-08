import {
  BoxIcon,
  ChartLine,
  HouseIcon,
  PanelsTopLeftIcon,
  SettingsIcon,
  UsersRoundIcon,
} from "lucide-react";
import { Badge } from "@/blueprints/ui/badge";
import { ScrollArea, ScrollBar } from "@/blueprints/ui/scroll-area";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs15() {
  return (
    <Tabs defaultValue="tab-1">
      <ScrollArea>
        <TabsList className="mb-3 h-auto gap-2 rounded-none border-b bg-transparent px-0 py-1 text-foreground">
          <TabsTrigger
            className="relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 hover:bg-accent hover:text-foreground data-active:bg-transparent data-active:shadow-none data-active:hover:bg-accent data-active:after:bg-primary"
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
            className="relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 hover:bg-accent hover:text-foreground data-active:bg-transparent data-active:shadow-none data-active:hover:bg-accent data-active:after:bg-primary"
            value="tab-2"
          >
            <PanelsTopLeftIcon
              aria-hidden="true"
              className="-ms-0.5 me-1.5 opacity-60"
              size={16}
            />
            Workspaces
            <Badge
              className="ms-1.5 min-w-5 bg-primary/15 px-1"
              variant="secondary"
            >
              3
            </Badge>
          </TabsTrigger>
          <TabsTrigger
            className="relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 hover:bg-accent hover:text-foreground data-active:bg-transparent data-active:shadow-none data-active:hover:bg-accent data-active:after:bg-primary"
            value="tab-3"
          >
            <BoxIcon
              aria-hidden="true"
              className="-ms-0.5 me-1.5 opacity-60"
              size={16}
            />
            Bundles
            <Badge className="ms-1.5">Fresh</Badge>
          </TabsTrigger>
          <TabsTrigger
            className="relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 hover:bg-accent hover:text-foreground data-active:bg-transparent data-active:shadow-none data-active:hover:bg-accent data-active:after:bg-primary"
            value="tab-4"
          >
            <UsersRoundIcon
              aria-hidden="true"
              className="-ms-0.5 me-1.5 opacity-60"
              size={16}
            />
            Crew
          </TabsTrigger>
          <TabsTrigger
            className="relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 hover:bg-accent hover:text-foreground data-active:bg-transparent data-active:shadow-none data-active:hover:bg-accent data-active:after:bg-primary"
            value="tab-5"
          >
            <ChartLine
              aria-hidden="true"
              className="-ms-0.5 me-1.5 opacity-60"
              size={16}
            />
            Trends
          </TabsTrigger>
          <TabsTrigger
            className="relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 hover:bg-accent hover:text-foreground data-active:bg-transparent data-active:shadow-none data-active:hover:bg-accent data-active:after:bg-primary"
            value="tab-6"
          >
            <SettingsIcon
              aria-hidden="true"
              className="-ms-0.5 me-1.5 opacity-60"
              size={16}
            />
            Preferences
          </TabsTrigger>
        </TabsList>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      <TabsContent value="tab-1">
        <p className="pt-1 text-center text-muted-foreground text-xs">
          Panel 1 has nothing to show yet
        </p>
      </TabsContent>
      <TabsContent value="tab-2">
        <p className="pt-1 text-center text-muted-foreground text-xs">
          Panel 2 has nothing to show yet
        </p>
      </TabsContent>
      <TabsContent value="tab-3">
        <p className="pt-1 text-center text-muted-foreground text-xs">
          Panel 3 has nothing to show yet
        </p>
      </TabsContent>
      <TabsContent value="tab-4">
        <p className="pt-1 text-center text-muted-foreground text-xs">
          Panel 4 has nothing to show yet
        </p>
      </TabsContent>
      <TabsContent value="tab-5">
        <p className="pt-1 text-center text-muted-foreground text-xs">
          Panel 5 has nothing to show yet
        </p>
      </TabsContent>
      <TabsContent value="tab-6">
        <p className="pt-1 text-center text-muted-foreground text-xs">
          Panel 6 has nothing to show yet
        </p>
      </TabsContent>
    </Tabs>
  );
}
