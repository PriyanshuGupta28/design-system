import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/blueprints/ui/hover-card";

export default function Tooltip14() {
  return (
    <HoverCard>
      <div className="flex items-center gap-3">
        <img
          alt="Portrait"
          className="shrink-0 rounded-full"
          height={40}
          src="/media/avatar-40-05.svg"
          width={40}
        />
        <div className="space-y-0.5">
          <HoverCardTrigger asChild>
            <p>
              <a className="font-medium text-sm hover:underline" href="#">
                Nadia Okafor
              </a>
            </p>
          </HoverCardTrigger>
          <p className="text-muted-foreground text-xs">@nadia.o</p>
        </div>
      </div>
      <HoverCardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              alt="Portrait"
              className="shrink-0 rounded-full"
              height={40}
              src="/media/avatar-40-05.svg"
              width={40}
            />
            <div className="space-y-0.5">
              <p className="font-medium text-sm">Nadia Okafor</p>
              <p className="text-muted-foreground text-xs">@nadia.o</p>
            </div>
          </div>
          <p className="text-muted-foreground text-sm">
            Illustrator at{" "}
            <strong className="font-medium text-foreground">@northwind</strong>.
            Drawing maps and small interface details.
          </p>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              <img
                alt="Colleague 1"
                className="rounded-full ring-1 ring-background"
                height={20}
                src="/media/avatar-20-04.svg"
                width={20}
              />
              <img
                alt="Colleague 2"
                className="rounded-full ring-1 ring-background"
                height={20}
                src="/media/avatar-20-05.svg"
                width={20}
              />
              <img
                alt="Colleague 3"
                className="rounded-full ring-1 ring-background"
                height={20}
                src="/media/avatar-20-06.svg"
                width={20}
              />
            </div>
            <div className="text-muted-foreground text-xs">
              3 shared colleagues
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
