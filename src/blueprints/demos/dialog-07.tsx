import { Button } from "@/blueprints/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/blueprints/ui/dialog";
import { ScrollArea } from "@/blueprints/ui/scroll-area";

export default function Dialog07() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Long content, styled scrollbar</Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:hidden">
        <ScrollArea className="flex max-h-full flex-col overflow-hidden">
          <DialogHeader className="contents space-y-0 text-left">
            <DialogTitle className="px-6 pt-6">
              Common questions answered
            </DialogTitle>
            <DialogDescription asChild>
              <div className="p-6">
                <div className="space-y-4 [&_strong]:font-semibold [&_strong]:text-foreground">
                  <div className="space-y-1">
                    <p>
                      <strong>Getting started</strong>
                    </p>
                    <p>
                      Open the sign-up page, fill in your details and confirm your email address. You may also register with an existing social login.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <strong>Resetting a password</strong>
                    </p>
                    <p>
                      Head to your account settings and choose &quot;Reset password&quot;. We will email you a link that lets you pick a new one in a few moments.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <strong>Plans and pricing</strong>
                    </p>
                    <p>
                      There are three plans to fit different teams: Starter (free, with core tools), Team (a monthly fee that unlocks everything day to day), and Scale (tailored pricing with the whole platform).
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <strong>Reaching our helpers</strong>
                    </p>
                    <p>
                      You can contact us by email, by live chat during working hours, or through the in-app ticket form. Customers on the Scale plan also have a direct phone line.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <strong>How we keep data safe</strong>
                    </p>
                    <p>
                      Traffic is encrypted in transit, storage is encrypted at rest, and independent reviewers audit our setup each year. Access inside the company is limited to the few people who need it.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <strong>Supported devices</strong>
                    </p>
                    <p>
                      Lumen runs in current desktop browsers, as apps for iPhone and Android, and as native programs for Windows and macOS.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <strong>Changing or ending a plan</strong>
                    </p>
                    <p>
                      You can cancel from account settings whenever you wish, and a partial refund applies during the first 30 days. Billing is monthly or yearly, with a lower rate for paying yearly.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <strong>Ways to pay</strong>
                    </p>
                    <p>
                      We take most major cards, popular digital wallets and bank transfers. Depending on where you live, a few local payment options may be offered as well.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <strong>Response times</strong>
                    </p>
                    <p>
                      Our support crew is around every day of the week and aims to reply to each message within a few hours.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p>
                      <strong>Your privacy</strong>
                    </p>
                    <p>
                      Our privacy notice explains what we collect, why we keep it, and the steps we take to protect it.
                    </p>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="px-6 pb-6 sm:justify-start">
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button type="button">Go ahead</Button>
            </DialogClose>
          </DialogFooter>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
