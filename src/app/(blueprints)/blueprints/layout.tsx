import { Toaster as SonnerToaster } from "@/blueprints/ui/sonner";
import { Toaster } from "@/blueprints/ui/toaster";

import { BlueprintsNav } from "../../_components/blueprints/blueprints-nav";

/** Blueprints shell: category sidebar on the left (lg+), blueprints on the right. */
export default function BlueprintsLayout({ children }: LayoutProps<"/blueprints">) {
  return (
    <div className="mx-auto flex w-full max-w-page flex-1 px-4 md:px-6">
      <aside className="sticky top-header hidden h-below-header w-sidebar shrink-0 self-start overflow-y-auto border-r py-8 pr-4 lg:block">
        <BlueprintsNav />
      </aside>
      <div className="min-w-0 flex-1 py-8 lg:pl-8">{children}</div>
      <SonnerToaster />
      <Toaster />
    </div>
  );
}
