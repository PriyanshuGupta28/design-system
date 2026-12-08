const shortcuts = [
  { keys: ["Ctrl", "K"], label: "Open search" },
  { keys: ["Ctrl", "Shift", "N"], label: "New note" },
  { keys: ["G", "H"], label: "Go home" },
  { keys: ["Esc"], label: "Close panel" },
];

export default function Other01() {
  return (
    <ul
      aria-label="Keyboard shortcuts"
      className="w-full max-w-sm divide-y divide-border rounded-lg border border-border bg-surface shadow-well"
    >
      {shortcuts.map((item) => (
        <li className="flex items-center justify-between px-3 py-2 text-sm" key={item.label}>
          <span>{item.label}</span>
          <span className="flex items-center gap-1">
            {item.keys.map((key) => (
              <kbd
                className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-muted-foreground text-xs"
                key={key}
              >
                {key}
              </kbd>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}
