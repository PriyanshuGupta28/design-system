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
    image:
      "/media/avatar-40-02.svg",
    location: "Lisbon, PT",
    name: "Maren Holt",
    status: "Live",
    username: "@marenholt",
  },
  {
    balance: "$600.00",
    email: "t.weiss@fieldnote.example",
    id: "2",
    image:
      "/media/avatar-40-01.svg",
    location: "Reykjavik, IS",
    name: "Tomas Weiss",
    status: "Live",
    username: "@tomasweiss",
  },
  {
    balance: "$0.00",
    email: "k.lindqvist@fieldnote.example",
    id: "4",
    image:
      "/media/avatar-40-03.svg",
    location: "Nairobi, KE",
    name: "Kofi Lindqvist",
    status: "Live",
    username: "@kofilindqvist",
  },
  {
    balance: "-$1,000.00",
    email: "p.ramanathan@fieldnote.example",
    id: "5",
    image:
      "/media/avatar-40-05.svg",
    location: "Oslo, NO",
    name: "Priya Ramanathan",
    status: "Live",
    username: "@priyaramanathan",
  },
];

export default function Table05() {
  return (
    <div>
      <Table>
        <TableHeader>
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
              <TableCell>
                <div className="flex items-center gap-3">
                  <img
                    alt={item.name}
                    className="rounded-full"
                    height={40}
                    src={item.image}
                    width={40}
                  />
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <span className="mt-0.5 text-muted-foreground text-xs">
                      {item.username}
                    </span>
                  </div>
                </div>
              </TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>{item.location}</TableCell>
              <TableCell>{item.status}</TableCell>
              <TableCell className="text-right">{item.balance}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="mt-4 text-center text-muted-foreground text-sm">
        Listing with portraits
      </p>
    </div>
  );
}
