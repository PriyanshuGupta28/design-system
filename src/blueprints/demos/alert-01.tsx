import { AlertTriangleIcon, CheckCircleIcon, InfoIcon, XCircleIcon } from "@/icons";

const notices = [
  {
    icon: InfoIcon,
    text: "Your workspace syncs every few minutes.",
    tone: "bg-muted text-foreground",
    title: "Good to know",
  },
  {
    icon: CheckCircleIcon,
    text: "The draft was stored a moment ago.",
    tone: "bg-success/15 text-success",
    title: "Saved",
  },
  {
    icon: AlertTriangleIcon,
    text: "Your trial ends in three days.",
    tone: "bg-warning/20 text-foreground",
    title: "Running low",
  },
  {
    icon: XCircleIcon,
    text: "We could not reach the mail server.",
    tone: "bg-danger/15 text-danger",
    title: "Delivery failed",
  },
];

export default function Alert01() {
  return (
    <div className="grid w-full max-w-md gap-2">
      {notices.map(({ icon: Icon, text, title, tone }) => (
        <div
          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${tone}`}
          key={title}
          role="status"
        >
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          <p>
            <span className="font-medium">{title}.</span>{" "}
            <span className="opacity-80">{text}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
