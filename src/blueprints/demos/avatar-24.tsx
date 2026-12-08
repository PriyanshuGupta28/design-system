import { Button } from "@/blueprints/ui/button";

export default function Avatar24() {
  return (
    <div className="flex items-center rounded-full bg-muted p-0.5">
      <div className="flex -space-x-3">
        <img
          alt="Idris Vale"
          className="rounded-full ring-2 ring-muted"
          height={40}
          src="/media/avatar-80-03.svg"
          width={40}
        />
        <img
          alt="Noor Fenwick"
          className="rounded-full ring-2 ring-muted"
          height={40}
          src="/media/avatar-80-04.svg"
          width={40}
        />
        <img
          alt="Tobias Lund"
          className="rounded-full ring-2 ring-muted"
          height={40}
          src="/media/avatar-80-05.svg"
          width={40}
        />
        <img
          alt="Sela Okafor"
          className="rounded-full ring-2 ring-muted"
          height={40}
          src="/media/avatar-80-06.svg"
          width={40}
        />
      </div>
      <Button
        className="flex items-center justify-center rounded-full bg-transparent px-3 text-muted-foreground text-xs shadow-none hover:bg-transparent hover:text-foreground"
        variant="secondary"
      >
        +3
      </Button>
    </div>
  );
}
