import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/blueprints/ui/tabs";

export default function Tabs09() {
  return (
    <Tabs className="items-center" defaultValue="tab-1">
      <TabsList className="h-auto -space-x-px bg-background p-0 shadow-xs rtl:space-x-reverse">
        <TabsTrigger
          className="relative overflow-hidden rounded-none border py-2 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 first:rounded-s last:rounded-e data-active:bg-muted data-active:after:bg-primary"
          value="tab-1"
        >
          Section 1
        </TabsTrigger>
        <TabsTrigger
          className="relative overflow-hidden rounded-none border py-2 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 first:rounded-s last:rounded-e data-active:bg-muted data-active:after:bg-primary"
          value="tab-2"
        >
          Section 2
        </TabsTrigger>
        <TabsTrigger
          className="relative overflow-hidden rounded-none border py-2 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 first:rounded-s last:rounded-e data-active:bg-muted data-active:after:bg-primary"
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
