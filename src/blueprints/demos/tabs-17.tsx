import { Badge } from "@/blueprints/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs17() {
  return (
    <Tabs defaultValue="tab-1">
      <TabsList className="mx-auto flex h-auto w-full max-w-xs bg-transparent">
        <TabsTrigger
          className="group h-auto flex-1 flex-col gap-1 py-3 text-xs data-active:bg-muted data-active:shadow-none"
          value="tab-1"
        >
          <Badge className="mb-1.5 min-w-5 px-1 transition-opacity group-not-data-active:opacity-50">
            3
          </Badge>
          Summary
        </TabsTrigger>
        <TabsTrigger
          className="group h-auto flex-1 flex-col gap-1 py-3 text-xs data-active:bg-muted data-active:shadow-none"
          value="tab-2"
        >
          <Badge className="mb-1.5 min-w-5 px-1 transition-opacity group-not-data-active:opacity-50">
            0
          </Badge>
          Workspaces
        </TabsTrigger>
        <TabsTrigger
          className="group h-auto flex-1 flex-col gap-1 py-3 text-xs data-active:bg-muted data-active:shadow-none"
          value="tab-3"
        >
          <Badge className="mb-1.5 min-w-5 px-1 transition-opacity group-not-data-active:opacity-50">
            7
          </Badge>
          Bundles
        </TabsTrigger>
      </TabsList>
      <TabsContent value="tab-1">
        <p className="p-4 text-center text-muted-foreground text-xs">
          Panel 1 has nothing to show yet
        </p>
      </TabsContent>
      <TabsContent value="tab-2">
        <p className="p-4 text-center text-muted-foreground text-xs">
          Panel 2 has nothing to show yet
        </p>
      </TabsContent>
      <TabsContent value="tab-3">
        <p className="p-4 text-center text-muted-foreground text-xs">
          Panel 3 has nothing to show yet
        </p>
      </TabsContent>
    </Tabs>
  );
}
