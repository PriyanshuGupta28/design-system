import { Button } from "@/blueprints/ui/button";

export default function Button30() {
  return (
    <Button className="rounded-full">
      <img
        alt="Member portrait"
        aria-hidden="true"
        className="-ms-2 size-6 rounded-full"
        height={24}
        src="/media/avatar.svg"
        width={24}
      />
      @marenholt
    </Button>
  );
}
