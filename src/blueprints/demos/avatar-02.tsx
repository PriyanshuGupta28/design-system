"use client";

import { useState } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Card,
} from "@/components";

export default function Avatar02() {
  const [following, setFollowing] = useState(false);

  return (
    <Card className="w-full max-w-xs" size="md">
      <div className="flex flex-col items-center gap-3 text-center">
        <Avatar size="lg">
          <AvatarImage alt="Maren Holt" src="/media/avatar-80-01.svg" />
          <AvatarFallback>MH</AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <p className="font-medium text-foreground">Maren Holt</p>
          <p className="text-muted-foreground text-sm">
            Illustrator at Fieldnote, based in Bergen.
          </p>
        </div>
        <Badge variant="success">Taking commissions</Badge>
        <Button
          aria-pressed={following}
          onClick={() => setFollowing((value) => !value)}
          size="sm"
          variant={following ? "outline" : "primary"}
        >
          {following ? "Following" : "Follow Maren"}
        </Button>
      </div>
    </Card>
  );
}
