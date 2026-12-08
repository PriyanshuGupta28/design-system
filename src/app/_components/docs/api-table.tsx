/** One row of a component's API table. */
export interface ApiRow {
  /** Our exported part, e.g. `DialogContent`. */
  part: string;
  /** The Base UI part(s) it wraps, e.g. `Dialog.Portal + Dialog.Popup`. */
  wraps: string;
  /** Props and behaviour we add on top of Base UI's. */
  props: string;
}

interface ApiTableProps {
  rows: readonly ApiRow[];
}

/** Part → Base UI part → what we add. Base UI's own props pass through and are not listed. */
export function ApiTable({ rows }: ApiTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border" tabIndex={0} role="region" aria-label="API reference">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-2 font-medium">Part</th>
            <th scope="col" className="px-4 py-2 font-medium">Base UI</th>
            <th scope="col" className="px-4 py-2 font-medium">Props we add</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.part} className="border-t align-top">
              <td className="px-4 py-2 font-mono">{row.part}</td>
              <td className="px-4 py-2 font-mono text-muted-foreground">{row.wraps}</td>
              <td className="px-4 py-2 text-muted-foreground">{row.props}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
