import {
  RiFacebookFill,
  RiGithubFill,
  RiGoogleFill,
  RiTwitterXFill,
} from "@remixicon/react";
import { Button } from "@/blueprints/ui/button";

export default function Button56() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        aria-label="Continue with Google"
        className="flex-1"
        size="icon"
        variant="outline"
      >
        <RiGoogleFill
          aria-hidden="true"
          className="text-[#DB4437] dark:text-primary"
          size={16}
        />
      </Button>
      <Button
        aria-label="Continue with Facebook"
        className="flex-1"
        size="icon"
        variant="outline"
      >
        <RiFacebookFill
          aria-hidden="true"
          className="text-[#1877f2] dark:text-primary"
          size={16}
        />
      </Button>
      <Button
        aria-label="Continue with X"
        className="flex-1"
        size="icon"
        variant="outline"
      >
        <RiTwitterXFill
          aria-hidden="true"
          className="text-[#14171a] dark:text-primary"
          size={16}
        />
      </Button>
      <Button
        aria-label="Continue with GitHub"
        className="flex-1"
        size="icon"
        variant="outline"
      >
        <RiGithubFill
          aria-hidden="true"
          className="text-black dark:text-primary"
          size={16}
        />
      </Button>
    </div>
  );
}
