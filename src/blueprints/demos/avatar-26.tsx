export default function Avatar26() {
  return (
    <div className="flex items-center rounded-full border bg-background p-1 shadow-sm">
      <div className="flex -space-x-1.5">
        <img
          alt="Idris Vale"
          className="rounded-full ring-1 ring-background"
          height={20}
          src="/media/avatar-80-03.svg"
          width={20}
        />
        <img
          alt="Noor Fenwick"
          className="rounded-full ring-1 ring-background"
          height={20}
          src="/media/avatar-80-04.svg"
          width={20}
        />
        <img
          alt="Tobias Lund"
          className="rounded-full ring-1 ring-background"
          height={20}
          src="/media/avatar-80-05.svg"
          width={20}
        />
        <img
          alt="Sela Okafor"
          className="rounded-full ring-1 ring-background"
          height={20}
          src="/media/avatar-80-06.svg"
          width={20}
        />
      </div>
      <p className="px-2 text-muted-foreground text-xs">
        Loved by <strong className="font-medium text-foreground">12K+</strong>{" "}
        makers.
      </p>
    </div>
  );
}
