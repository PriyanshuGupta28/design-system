import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components";

const GROUPS = [
  {
    name: "Studio",
    lines: [
      { label: "Clay and glaze", amount: 420 },
      { label: "Kiln electricity", amount: 185 },
    ],
  },
  {
    name: "Shop",
    lines: [
      { label: "Packaging", amount: 96 },
      { label: "Postage", amount: 143 },
      { label: "Card fees", amount: 38 },
    ],
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { currency: "USD", style: "currency" }).format(value);

export default function Table03() {
  const total = GROUPS.flatMap((group) => group.lines).reduce(
    (sum, line) => sum + line.amount,
    0,
  );

  return (
    <Card className="w-full max-w-md" size="sm">
      <CardHeader>
        <CardTitle>Monthly costs</CardTitle>
        <CardDescription>Grouped by where the money went.</CardDescription>
      </CardHeader>
      <Table className="mt-3">
        <TableHeader>
          <TableRow>
            <TableHead>Line</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        {GROUPS.map((group) => (
          <TableBody key={group.name}>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="text-foreground" colSpan={2} scope="colgroup">
                {group.name}
              </TableHead>
            </TableRow>
            {group.lines.map((line) => (
              <TableRow key={line.label}>
                <TableCell className="ps-6">{line.label}</TableCell>
                <TableCell className="text-right tabular-nums">{money(line.amount)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        ))}
        <TableFooter>
          <TableRow>
            <TableCell className="font-medium">Month total</TableCell>
            <TableCell className="text-right font-medium tabular-nums">{money(total)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Card>
  );
}
