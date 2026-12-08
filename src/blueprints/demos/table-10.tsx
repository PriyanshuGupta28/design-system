import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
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

export default function Table10() {
  const id = useId();
  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>
              <Checkbox id={id} />
            </TableHead>
            <TableHead>Member</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>City</TableHead>
            <TableHead>State</TableHead>
            <TableHead className="text-right">Credit</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow
              className="has-data-checked:bg-muted/50"
              key={item.id}
            >
              <TableCell>
                <Checkbox id={`table-checkbox-${item.id}`} />
              </TableCell>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>{item.location}</TableCell>
              <TableCell>{item.status}</TableCell>
              <TableCell className="text-right">{item.balance}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter className="bg-transparent">
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={5}>Sum</TableCell>
            <TableCell className="text-right">$2,500.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
      <p className="mt-4 text-center text-muted-foreground text-sm">
        Listing with checkable rows
      </p>
    </div>
  );
}
