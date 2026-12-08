import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/blueprints/ui/avatar";

export default function Avatar09() {
  return (
    <div className="relative">
      <Avatar>
        <AvatarImage alt="Maren Holt" src="/media/avatar-80-07.svg" />
        <AvatarFallback>MH</AvatarFallback>
      </Avatar>
      <span className="absolute -end-0.5 -bottom-0.5 size-3 rounded-full border-2 border-background bg-muted-foreground">
        <span className="sr-only">Away</span>
      </span>
    </div>
  );
}
