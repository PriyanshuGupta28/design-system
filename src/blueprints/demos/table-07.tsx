import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/blueprints/ui/table";

const items = [
  {
    balance: "$1,250.00",
    email: "m.holt@fieldnote.example",
    id: "1",
    location: "Lisbon, PT",
    name: "Maren Holt",
    status: "Live",
  },
  {
    balance: "$600.00",
    email: "t.weiss@fieldnote.example",
    id: "2",
    location: "Reykjavik, IS",
    name: "Tomas Weiss",
    status: "Live",
  },
  {
    balance: "$650.00",
    email: "i.okafor@fieldnote.example",
    id: "3",
    location: "Toronto, CA",
    name: "Ines Okafor",
    status: "Paused",
  },
  {
    balance: "$0.00",
    email: "k.lindqvist@fieldnote.example",
    id: "4",
    location: "Nairobi, KE",
    name: "Kofi Lindqvist",
    status: "Live",
  },
  {
    balance: "-$1,000.00",
    email: "p.ramanathan@fieldnote.example",
    id: "5",
    location: "Oslo, NO",
    name: "Priya Ramanathan",
    status: "Live",
  },
];

export default function Table07() {
  return (
    <div>
      <Table>
        <TableHeader className="bg-transparent">
          <TableRow className="hover:bg-transparent">
            <TableHead>Member</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>City</TableHead>
            <TableHead>State</TableHead>
            <TableHead className="text-right">Credit</TableHead>
          </TableRow>
        </TableHeader>
        <tbody aria-hidden="true" className="table-row h-2" />
        <TableBody className="[&_td:first-child]:rounded-l-lg [&_td:last-child]:rounded-r-lg">
          {items.map((item) => (
            <TableRow
              className="border-none odd:bg-muted/50 hover:bg-transparent odd:hover:bg-muted/50"
              key={item.id}
            >
              <TableCell className="py-2.5 font-medium">{item.name}</TableCell>
              <TableCell className="py-2.5">{item.email}</TableCell>
              <TableCell className="py-2.5">{item.location}</TableCell>
              <TableCell className="py-2.5">{item.status}</TableCell>
              <TableCell className="py-2.5 text-right">
                {item.balance}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <tbody aria-hidden="true" className="table-row h-2" />
        <TableFooter className="bg-transparent">
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={4}>Sum</TableCell>
            <TableCell className="text-right">$2,500.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
      <p className="mt-4 text-center text-muted-foreground text-sm">
        Alternating row shading
      </p>
    </div>
  );
}
