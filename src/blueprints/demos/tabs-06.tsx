import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs06() {
  return (
    <Tabs className="items-center" defaultValue="tab-1">
      <TabsList className="gap-1 bg-transparent">
        <TabsTrigger
          className="rounded-full data-active:bg-primary data-active:text-primary-foreground data-active:shadow-none"
          value="tab-1"
        >
          Section 1
        </TabsTrigger>
        <TabsTrigger
          className="rounded-full data-active:bg-primary data-active:text-primary-foreground data-active:shadow-none"
          value="tab-2"
        >
          Section 2
        </TabsTrigger>
        <TabsTrigger
          className="rounded-full data-active:bg-primary data-active:text-primary-foreground data-active:shadow-none"
          value="tab-3"
        >
          Section 3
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
