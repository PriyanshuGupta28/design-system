import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/blueprints/ui/avatar";

export default function Avatar07() {
  return (
    <Avatar className="rounded-md">
      <AvatarImage alt="Maren Holt" src="/media/avatar-80-07.svg" />
      <AvatarFallback>MH</AvatarFallback>
    </Avatar>
  );
}
