import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs10() {
  return (
    <Tabs defaultValue="tab-1">
      <TabsList className="relative h-auto w-full gap-0.5 bg-transparent p-0 before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-border">
        <TabsTrigger
          className="overflow-hidden rounded-b-none border-x border-t bg-muted py-2 data-active:z-10 data-active:shadow-none"
          value="tab-1"
        >
          Section 1
        </TabsTrigger>
        <TabsTrigger
          className="overflow-hidden rounded-b-none border-x border-t bg-muted py-2 data-active:z-10 data-active:shadow-none"
          value="tab-2"
        >
          Section 2
        </TabsTrigger>
        <TabsTrigger
          className="overflow-hidden rounded-b-none border-x border-t bg-muted py-2 data-active:z-10 data-active:shadow-none"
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
