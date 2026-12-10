import {
  RiFacebookFill,
  RiGithubFill,
  RiGoogleFill,
  RiTwitterXFill,
} from "@remixicon/react";
import { Button } from "@/blueprints/ui/button";

export default function Button58() {
  return (
    <div className="flex flex-col gap-2">
      <Button className="w-full">
        <span className="pointer-events-none flex">
          <RiGoogleFill aria-hidden="true" className="opacity-60" size={16} />
        </span>
        Continue with Google
      </Button>
      <Button className="w-full">
        <span className="pointer-events-none flex">
          <RiTwitterXFill aria-hidden="true" className="opacity-60" size={16} />
        </span>
        Continue with X
      </Button>
      <Button className="w-full">
        <span className="pointer-events-none flex">
          <RiFacebookFill aria-hidden="true" className="opacity-60" size={16} />
        </span>
        Continue with Facebook
      </Button>
      <Button className="w-full">
        <span className="pointer-events-none flex">
          <RiGithubFill aria-hidden="true" className="opacity-60" size={16} />
        </span>
        Continue with GitHub
      </Button>
    </div>
  );
}
