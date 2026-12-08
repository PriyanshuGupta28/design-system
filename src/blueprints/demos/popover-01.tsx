import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components";

const stats = [
  { label: "Projects", value: "14" },
  { label: "Reviews", value: "62" },
  { label: "Streak", value: "9d" },
];

export default function Popover01() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Maren Holt
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>MH</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <PopoverTitle>Maren Holt</PopoverTitle>
            <PopoverDescription>Design lead at Northwind</PopoverDescription>
          </div>
          <Badge className="ms-auto" variant="success">
            Online
          </Badge>
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          {stats.map((stat) => (
            <div className="rounded-lg bg-muted px-2 py-2" key={stat.label}>
              <dd className="text-sm font-medium">{stat.value}</dd>
              <dt className="text-xs text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </dl>
        <Button className="mt-4 w-full" size="sm">
          Send a message
        </Button>
      </PopoverContent>
    </Popover>
  );
}
