import { DocsNav } from "../_components/layout/docs-nav";

/** Docs shell: sticky sidebar on the left (lg+); pages render DocsPage on the right. */
export default function DocsLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="mx-auto flex w-full max-w-page flex-1 px-4 md:px-6">
      <aside className="sticky top-header hidden h-below-header w-sidebar shrink-0 self-start overflow-y-auto border-r py-8 pr-4 lg:block">
        <DocsNav />
      </aside>
      {children}
    </div>
  );
}
