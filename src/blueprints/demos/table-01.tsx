import { Badge, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components";

const SHIPMENTS = [
  { id: "SH-2041", item: "Linen napkins (12)", city: "Bergen", state: "Delivered", tone: "success" as const },
  { id: "SH-2042", item: "Walnut serving board", city: "Cork", state: "In transit", tone: "secondary" as const },
  { id: "SH-2043", item: "Stoneware bowls (4)", city: "Aarhus", state: "Delayed", tone: "warning" as const },
  { id: "SH-2044", item: "Beeswax candles (6)", city: "Ghent", state: "Returned", tone: "danger" as const },
];

export default function Table01() {
  return (
    <div className="w-full max-w-xl overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="h-9">Order</TableHead>
            <TableHead className="h-9">Item</TableHead>
            <TableHead className="h-9">Destination</TableHead>
            <TableHead className="h-9 text-right">Progress</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {SHIPMENTS.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="py-2 font-medium tabular-nums">{row.id}</TableCell>
              <TableCell className="py-2">{row.item}</TableCell>
              <TableCell className="py-2 text-muted-foreground">{row.city}</TableCell>
              <TableCell className="py-2 text-right">
                <Badge variant={row.tone}>{row.state}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
