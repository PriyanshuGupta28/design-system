import { Button } from "@/blueprints/ui/button";

export default function Avatar23() {
  return (
    <div className="flex -space-x-3">
      <img
        alt="Idris Vale"
        className="rounded-full ring-2 ring-background"
        height={40}
        src="/media/avatar-80-03.svg"
        width={40}
      />
      <img
        alt="Noor Fenwick"
        className="rounded-full ring-2 ring-background"
        height={40}
        src="/media/avatar-80-04.svg"
        width={40}
      />
      <img
        alt="Tobias Lund"
        className="rounded-full ring-2 ring-background"
        height={40}
        src="/media/avatar-80-05.svg"
        width={40}
      />
      <img
        alt="Sela Okafor"
        className="rounded-full ring-2 ring-background"
        height={40}
        src="/media/avatar-80-06.svg"
        width={40}
      />
      <Button
        className="flex size-10 items-center justify-center rounded-full bg-secondary text-muted-foreground text-xs ring-2 ring-background hover:bg-secondary hover:text-foreground"
        size="icon"
        variant="secondary"
      >
        +3
      </Button>
    </div>
  );
}
