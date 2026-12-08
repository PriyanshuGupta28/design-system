import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs23() {
  return (
    <Tabs
      className="w-full flex-row"
      defaultValue="tab-1"
      orientation="vertical"
    >
      <TabsList className="flex-col gap-1 bg-transparent py-0">
        <TabsTrigger
          className="w-full justify-start data-active:bg-muted data-active:shadow-none"
          value="tab-1"
        >
          Summary
        </TabsTrigger>
        <TabsTrigger
          className="w-full justify-start data-active:bg-muted data-active:shadow-none"
          value="tab-2"
        >
          Workspaces
        </TabsTrigger>
        <TabsTrigger
          className="w-full justify-start data-active:bg-muted data-active:shadow-none"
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
