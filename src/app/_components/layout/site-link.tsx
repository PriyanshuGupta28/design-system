import Link from "next/link";
import type { ComponentPropsWithRef } from "react";

/** A link to a page here, or, when the address is absolute, to another site in a new tab. */
export function SiteLink({ href, children, ...props }: Omit<ComponentPropsWithRef<"a">, "href"> & { href: string }) {
  if (!href.startsWith("http")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
