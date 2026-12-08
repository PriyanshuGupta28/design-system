import {
  RiFacebookFill,
  RiGithubFill,
  RiGoogleFill,
  RiTwitterXFill,
} from "@remixicon/react";
import { Button } from "@/blueprints/ui/button";

export default function Button55() {
  return (
    <div className="inline-flex flex-wrap gap-2">
      <Button aria-label="Continue with Google" size="icon" variant="outline">
        <RiGoogleFill aria-hidden="true" size={16} />
      </Button>
      <Button aria-label="Continue with Facebook" size="icon" variant="outline">
        <RiFacebookFill aria-hidden="true" size={16} />
      </Button>
      <Button aria-label="Continue with X" size="icon" variant="outline">
        <RiTwitterXFill aria-hidden="true" size={16} />
      </Button>
      <Button aria-label="Continue with GitHub" size="icon" variant="outline">
        <RiGithubFill aria-hidden="true" size={16} />
      </Button>
    </div>
  );
}
