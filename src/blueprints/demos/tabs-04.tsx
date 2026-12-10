import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs04() {
  return (
    <Tabs className="items-center" defaultValue="tab-1">
      <TabsList className="h-auto gap-0.5 rounded-lg border-0 bg-muted p-0.5">
        <TabsTrigger className="rounded-md data-active:bg-background data-active:shadow-xs" value="tab-1">Section 1</TabsTrigger>
        <TabsTrigger className="rounded-md data-active:bg-background data-active:shadow-xs" value="tab-2">Section 2</TabsTrigger>
        <TabsTrigger className="rounded-md data-active:bg-background data-active:shadow-xs" value="tab-3">Section 3</TabsTrigger>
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
