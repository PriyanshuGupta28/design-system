import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs21() {
  return (
    <Tabs
      className="w-full flex-row"
      defaultValue="tab-1"
      orientation="vertical"
    >
      <TabsList className="flex-col rounded-none border-l bg-transparent p-0">
        <TabsTrigger
          className="relative w-full justify-start rounded-none after:absolute after:inset-y-0 after:start-0 after:w-0.5 data-active:bg-transparent data-active:shadow-none data-active:after:bg-primary"
          value="tab-1"
        >
          Summary
        </TabsTrigger>
        <TabsTrigger
          className="relative w-full justify-start rounded-none after:absolute after:inset-y-0 after:start-0 after:w-0.5 data-active:bg-transparent data-active:shadow-none data-active:after:bg-primary"
          value="tab-2"
        >
          Workspaces
        </TabsTrigger>
        <TabsTrigger
          className="relative w-full justify-start rounded-none after:absolute after:inset-y-0 after:start-0 after:w-0.5 data-active:bg-transparent data-active:shadow-none data-active:after:bg-primary"
          value="tab-3"
        >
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
