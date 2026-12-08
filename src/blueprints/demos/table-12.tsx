import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/blueprints/ui/table";

export default function Table12() {
  return (
    <div className="mx-auto max-w-lg">
      <div className="overflow-hidden rounded-md border bg-background">
        <Table>
          <TableBody>
            <TableRow className="*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r">
              <TableCell className="bg-muted/50 py-2 font-medium">
                Member
              </TableCell>
              <TableCell className="py-2">Priya Ramanathan</TableCell>
            </TableRow>
            <TableRow className="*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r">
              <TableCell className="bg-muted/50 py-2 font-medium">
                Contact
              </TableCell>
              <TableCell className="py-2">p.ramanathan@fieldnote.example</TableCell>
            </TableRow>
            <TableRow className="*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r">
              <TableCell className="bg-muted/50 py-2 font-medium">
                City
              </TableCell>
              <TableCell className="py-2">Oslo, NO</TableCell>
            </TableRow>
            <TableRow className="*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r">
              <TableCell className="bg-muted/50 py-2 font-medium">
                State
              </TableCell>
              <TableCell className="py-2">Live</TableCell>
            </TableRow>
            <TableRow className="*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r">
              <TableCell className="bg-muted/50 py-2 font-medium">
                Credit
              </TableCell>
              <TableCell className="py-2">$1,000.00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      <p className="mt-4 text-center text-muted-foreground text-sm">
        Key and value layout
      </p>
    </div>
  );
}
