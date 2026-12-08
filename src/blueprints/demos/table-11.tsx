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

export default function Table11() {
  const id = useId();
  return (
    <div>
      <div className="overflow-hidden rounded-md border bg-background">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-11">
                <Checkbox id={id} />
              </TableHead>
              <TableHead className="h-11">Member</TableHead>
              <TableHead className="h-11">Contact</TableHead>
              <TableHead className="h-11">City</TableHead>
              <TableHead className="h-11">State</TableHead>
              <TableHead className="h-11 text-right">Credit</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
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
      </div>
      <p className="mt-4 text-center text-muted-foreground text-sm">
        Listing inside a bordered card
      </p>
    </div>
  );
}
