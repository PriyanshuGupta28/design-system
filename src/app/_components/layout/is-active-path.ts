/** Exact match for "/" and leaf pages; prefix match for section roots. */
export function isActivePath(
  pathname: string,
  href: string,
  { exact = false }: { exact?: boolean } = {},
): boolean {
  if (exact || href === "/") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
