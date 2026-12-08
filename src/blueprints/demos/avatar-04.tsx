import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/blueprints/ui/avatar";

export default function Avatar04() {
  return (
    <Avatar>
      <AvatarImage alt="Maren Holt" src="/media/avatar-80-07.svg" />
      <AvatarFallback>MH</AvatarFallback>
    </Avatar>
  );
}
