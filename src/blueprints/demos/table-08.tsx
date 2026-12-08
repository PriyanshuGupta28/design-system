import {
  Table,
  TableBody,
  TableCell,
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

export default function Table08() {
  return (
    <div>
      <Table>
        <TableHeader className="bg-transparent">
          <TableRow className="*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r">
            <TableHead>Member</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>City</TableHead>
            <TableHead>State</TableHead>
            <TableHead className="text-right">Credit</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="[&_td:first-child]:rounded-l-lg [&_td:last-child]:rounded-r-lg">
          {items.map((item) => (
            <TableRow
              className="*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r"
              key={item.id}
            >
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>{item.location}</TableCell>
              <TableCell>{item.status}</TableCell>
              <TableCell className="text-right">{item.balance}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="mt-4 text-center text-muted-foreground text-sm">
        Listing with column rules
      </p>
    </div>
  );
}
