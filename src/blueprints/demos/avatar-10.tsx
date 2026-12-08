import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/blueprints/ui/avatar";

export default function Avatar10() {
  return (
    <div className="relative">
      <Avatar className="rounded-md">
        <AvatarImage alt="Maren Holt" src="/media/avatar-80-07.svg" />
        <AvatarFallback>MH</AvatarFallback>
      </Avatar>
      <span className="absolute -end-1 -top-1 size-3 rounded-full border-2 border-background bg-emerald-500">
        <span className="sr-only">Active now</span>
      </span>
    </div>
  );
}
