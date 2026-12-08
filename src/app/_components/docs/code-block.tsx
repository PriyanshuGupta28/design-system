import { CopyButton } from "./copy-button";

interface CodeBlockProps {
  code: string;
  /** Label for screen readers and future syntax highlighting. */
  language?: string;
}

/** Plain code block with a copy button. Syntax highlighting comes later. */
export function CodeBlock({ code, language = "tsx" }: CodeBlockProps) {
  const text = code.trim();
  return (
    <div className="group/code relative rounded-lg border bg-surface">
      <pre
        aria-label={`${language} code`}
        className="overflow-x-auto p-4 pr-14 font-mono text-sm leading-relaxed"
        tabIndex={0}
      >
        <code>{text}</code>
      </pre>
      <CopyButton text={text} className="absolute top-2 right-2" />
    </div>
  );
}
