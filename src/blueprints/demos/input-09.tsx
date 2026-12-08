import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input09() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field in error state</Label>
      <Input
        aria-invalid
        className="peer"
        defaultValue="maren.holt@northwind"
        id={id}
        placeholder="Your address"
        type="email"
      />
      <p
        aria-live="polite"
        className="mt-2 text-xs peer-aria-invalid:text-destructive"
        role="alert"
      >
        That address looks incomplete
      </p>
    </div>
  );
}
