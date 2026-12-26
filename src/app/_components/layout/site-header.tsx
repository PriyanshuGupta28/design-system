import { HeaderBar } from "./header-bar";

/** The site header: two ink blocks that stay at the top while the page scrolls between and under them. */
export function SiteHeader() {
  return (
    // Only the blocks take clicks; the page between them stays usable.
    <header className="pointer-events-none sticky top-0 z-40 h-header">
      {/* The same width and side padding as the pages, so the blocks line up with their edges. */}
      <div className="mx-auto max-w-page px-3 pt-3 md:px-6">
        <HeaderBar />
      </div>
    </header>
  );
}
