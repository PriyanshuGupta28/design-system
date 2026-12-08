"use client";

import { CreditCardIcon, StoreIcon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { usePaymentInputs } from "react-payment-inputs";
import images, { type CardImages } from "react-payment-inputs/images";
import { Badge } from "@/blueprints/ui/badge";
import { Button } from "@/blueprints/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/blueprints/ui/dialog";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";
import { RadioGroup, RadioGroupItem } from "@/blueprints/ui/radio-group";

export default function Dialog20() {
  const id = useId();
  const {
    meta,
    getCardNumberProps,
    getExpiryDateProps,
    getCVCProps,
    getCardImageProps,
  } = usePaymentInputs();
  const couponInputRef = useRef<HTMLInputElement>(null);
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [couponCode, setCouponCode] = useState("");

  // Auto-focus the coupon input when it's shown
  useEffect(() => {
    if (showCouponInput && couponInputRef.current) {
      couponInputRef.current.focus();
    }
  }, [showCouponInput]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Payment</Button>
      </DialogTrigger>
      <DialogContent>
        <div className="mb-2 flex flex-col gap-2">
          <div
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border"
          >
            <StoreIcon className="opacity-80" size={16} />
          </div>
          <DialogHeader>
            <DialogTitle className="text-left">Review and pay</DialogTitle>
            <DialogDescription className="text-left">
              Pay safely and stop whenever you like.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form className="space-y-5">
          <div className="space-y-4">
            <RadioGroup className="grid-cols-2" defaultValue="yearly">
              {/* Monthly */}
              <label className="relative flex cursor-pointer flex-col gap-1 rounded-md border border-input px-4 py-3 shadow-xs outline-none transition-[color,box-shadow] has-data-checked:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50">
                <RadioGroupItem
                  className="sr-only after:absolute after:inset-0"
                  id="radio-monthly"
                  value="monthly"
                />
                <p className="font-medium text-foreground text-sm">Per month</p>
                <p className="text-muted-foreground text-sm">$29/month</p>
              </label>
              {/* Yearly */}
              <label className="relative flex cursor-pointer flex-col gap-1 rounded-md border border-input px-4 py-3 shadow-xs outline-none transition-[color,box-shadow] has-data-checked:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50">
                <RadioGroupItem
                  className="sr-only after:absolute after:inset-0"
                  id="radio-yearly"
                  value="yearly"
                />
                <div className="inline-flex items-start justify-between gap-2">
                  <p className="font-medium text-foreground text-sm">Per year</p>
                  <Badge>Best value</Badge>
                </div>
                <p className="text-muted-foreground text-sm">$290/month</p>
              </label>
            </RadioGroup>
            <div className="*:not-first:mt-2">
              <Label htmlFor={`name-${id}`}>Cardholder</Label>
              <Input id={`name-${id}`} required type="text" />
            </div>
            <div className="*:not-first:mt-2">
              <legend className="font-medium text-foreground text-sm">
                Card information
              </legend>
              <div className="rounded-md shadow-xs">
                <div className="relative focus-within:z-10">
                  <Input
                    className="peer rounded-b-none pe-9 shadow-none [direction:inherit]"
                    {...getCardNumberProps()}
                  />
                  <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-muted-foreground/80 peer-disabled:opacity-50">
                    {meta.cardType ? (
                      <svg
                        className="overflow-hidden rounded-sm"
                        {...getCardImageProps({
                          images: images as unknown as CardImages,
                        })}
                        width={20}
                      />
                    ) : (
                      <CreditCardIcon aria-hidden="true" size={16} />
                    )}
                  </div>
                </div>
                <div className="-mt-px flex">
                  <div className="min-w-0 flex-1 focus-within:z-10">
                    <Input
                      className="rounded-e-none rounded-t-none shadow-none [direction:inherit]"
                      {...getExpiryDateProps()}
                    />
                  </div>
                  <div className="-ms-px min-w-0 flex-1 focus-within:z-10">
                    <Input
                      className="rounded-s-none rounded-t-none shadow-none [direction:inherit]"
                      {...getCVCProps()}
                    />
                  </div>
                </div>
              </div>
            </div>
            {!showCouponInput ? (
              <button
                className="text-sm underline hover:no-underline"
                onClick={() => setShowCouponInput(true)}
                type="button"
              >
                + Use a voucher
              </button>
            ) : (
              <div className="*:not-first:mt-2">
                <Label htmlFor={`coupon-${id}`}>Voucher code</Label>
                <Input
                  id={`coupon-${id}`}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Paste your code"
                  ref={couponInputRef}
                  value={couponCode}
                />
              </div>
            )}
          </div>
          <Button className="w-full" type="button">
            Join
          </Button>
        </form>

        <p className="text-center text-muted-foreground text-xs">
          Charges are final. You can stop at any time.
        </p>
      </DialogContent>
    </Dialog>
  );
}
