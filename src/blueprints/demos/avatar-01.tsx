import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components";

const people = [
  {
    image: "/media/avatar-40-01.svg",
    initials: "ID",
    name: "Idris Vale",
    role: "Product lead",
    status: "In office",
    variant: "success" as const,
  },
  {
    image: "/media/avatar-40-02.svg",
    initials: "NF",
    name: "Noor Fenwick",
    role: "Research",
    status: "Remote",
    variant: "secondary" as const,
  },
  {
    image: "/media/avatar-40-03.svg",
    initials: "TL",
    name: "Tobias Lund",
    role: "Support",
    status: "On leave",
    variant: "warning" as const,
  },
];

export default function Avatar01() {
  return (
    <Card as="section" aria-labelledby="avatar-roster" className="w-full max-w-sm" size="sm">
      <CardHeader>
        <CardTitle id="avatar-roster">Today&apos;s roster</CardTitle>
        <CardDescription>Who is around this morning.</CardDescription>
      </CardHeader>
      <ul className="mt-3 divide-y divide-border">
        {people.map((person) => (
          <li className="flex items-center gap-3 py-2.5" key={person.name}>
            <Avatar size="sm">
              <AvatarImage alt={person.name} src={person.image} />
              <AvatarFallback>{person.initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-foreground text-sm">
                {person.name}
              </p>
              <p className="truncate text-muted-foreground text-xs">
                {person.role}
              </p>
            </div>
            <Badge variant={person.variant}>{person.status}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}
