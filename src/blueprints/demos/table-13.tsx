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
  {
    balance: "$1,500.00",
    email: "tobias.rowan@fieldnote.example",
    id: "6",
    location: "Denver, US",
    name: "Tobias Rowan",
    status: "Live",
  },
  {
    balance: "$200.00",
    email: "mira.valdez@fieldnote.example",
    id: "7",
    location: "Porto Alegre, BR",
    name: "Mira Valdez",
    status: "Paused",
  },
  {
    balance: "$1,000.00",
    email: "elias.brandt@fieldnote.example",
    id: "8",
    location: "Hobart, AU",
    name: "Elias Brandt",
    status: "Live",
  },
  {
    balance: "$500.00",
    email: "sofia.marchetti@fieldnote.example",
    id: "9",
    location: "Valparaiso, CL",
    name: "Sofia Marchetti",
    status: "Live",
  },
  {
    balance: "$300.00",
    email: "nils.aaberg@fieldnote.example",
    id: "10",
    location: "Wellington, NZ",
    name: "Nils Aaberg",
    status: "Paused",
  },
  {
    balance: "$800.00",
    email: "cyrus.beaumont@fieldnote.example",
    id: "11",
    location: "Gdansk, PL",
    name: "Cyrus Beaumont",
    status: "Live",
  },
  {
    balance: "$1,200.00",
    email: "leona.fischer@fieldnote.example",
    id: "12",
    location: "Toronto, CA",
    name: "Leona Fischer",
    status: "Live",
  },
  {
    balance: "$400.00",
    email: "yara.haddad@fieldnote.example",
    id: "13",
    location: "Oslo, NO",
    name: "Yara Haddad",
    status: "Live",
  },
  {
    balance: "$600.00",
    email: "hugo.danvers@fieldnote.example",
    id: "14",
    location: "Denver, US",
    name: "Hugo Danvers",
    status: "Paused",
  },
  {
    balance: "$1,800.00",
    email: "anika.sorensen@fieldnote.example",
    id: "15",
    location: "Tallinn, EE",
    name: "Anika Sorensen",
    status: "Live",
  },
];

export default function Table13() {
  return (
    <div>
      <div className="[&>div]:max-h-96">
        <Table className="border-separate border-spacing-0 [&_td]:border-border [&_tfoot_td]:border-t [&_th]:border-border [&_th]:border-b [&_tr:not(:last-child)_td]:border-b [&_tr]:border-none">
          <TableHeader className="sticky top-0 z-10 bg-background/90 backdrop-blur-xs">
            <TableRow className="hover:bg-transparent">
              <TableHead>Member</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>City</TableHead>
              <TableHead>State</TableHead>
              <TableHead className="text-right">Credit</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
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
              <TableCell colSpan={4}>Sum</TableCell>
              <TableCell className="text-right">$2,500.00</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
      <p className="mt-8 text-center text-muted-foreground text-sm">
        Table with sticky header
      </p>
    </div>
  );
}
