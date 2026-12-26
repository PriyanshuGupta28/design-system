import { Children, isValidElement, type ComponentType, type ReactElement, type ReactNode } from "react";

import Link from "next/link";

import { ApiTable, type ApiRow } from "../_components/docs/api-table";
import { CodeBlock } from "../_components/docs/code-block";
import { ComponentShowcase } from "../_components/docs/component-showcase";
import { DocsPage } from "../_components/docs/docs-page";
import { DocsSection } from "../_components/docs/docs-section";
import { allComponents } from "../_config/seo";

/**
 * A component's docs page as Markdown, for `/docs/{slug}.md` and the MCP server.
 *
 * The page module is the only source: its element tree is read (not rendered),
 * so the Markdown can never say something the page does not. Live previews are
 * skipped because every one is followed by a `CodeBlock` with the same code.
 */
export async function componentMarkdown(slug: string): Promise<string | null> {
  if (!allComponents().some((item) => item.slug === slug)) return null;
  const page = (await import(`../(docs)/components/${slug}/page`)) as { default: () => ReactNode };
  return `${blocks(page.default()).join("\n\n")}\n`;
}

type AnyProps = Record<string, unknown> & { children?: ReactNode };

const is = <P,>(node: ReactElement, type: ComponentType<P>): node is ReactElement<P> => node.type === type;
const fence = (code: string, language = "tsx") => `\`\`\`${language}\n${dedent(code)}\n\`\`\``;
const squash = (text: string) => text.replace(/\s+/g, " ").trim();

/** Snippets start on the first line but keep the page's own indentation on the rest. */
function dedent(code: string): string {
  const [first, ...rest] = code.trim().split("\n");
  const indents = rest.filter((line) => line.trim()).map((line) => line.length - line.trimStart().length);
  const indent = indents.length ? Math.min(...indents) : 0;
  return [first, ...rest.map((line) => line.slice(indent))].join("\n");
}

/** Block-level Markdown: one string per paragraph, list, heading or code block. */
function blocks(node: ReactNode): string[] {
  return Children.toArray(node).flatMap((child) => {
    if (!isValidElement<AnyProps>(child)) return squash(String(child)) || [];

    if (is(child, DocsPage)) {
      const { title, description, children } = child.props;
      return [`# ${title}`, ...(description ? [description] : []), ...blocks(children)];
    }
    if (is(child, ComponentShowcase)) return ["## Example", fence(child.props.code)];
    if (is(child, DocsSection)) {
      const { section, description, children } = child.props;
      // Usage repeats the snippet from the top of the page.
      if (section.id === "usage") return [];
      return [`## ${section.title}`, ...(description ? [description] : []), ...blocks(children)];
    }
    if (is(child, CodeBlock)) return fence(child.props.code, child.props.language);
    if (is(child, ApiTable)) return apiList(child.props.rows);

    switch (child.type) {
      case "p":
      case "a":
        return squash(inline(child)) || [];
      case "h3":
        return `### ${squash(inline(child.props.children))}`;
      case "ul":
      case "ol":
        return Children.toArray(child.props.children)
          .map((item, i) => `${child.type === "ol" ? `${i + 1}.` : "-"} ${squash(inline(item))}`)
          .join("\n");
      case "div":
      case "section":
        return blocks(child.props.children);
      default:
        return []; // live previews and client examples
    }
  });
}

/** Inline Markdown: code, emphasis and links; any other element is its text. */
function inline(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (!isValidElement<AnyProps>(child)) return String(child);
      const text = inline(child.props.children);
      if (child.type === "code") return `\`${text}\``;
      if (child.type === "strong") return `**${text}**`;
      if (child.type === "a" || child.type === Link) return `[${squash(text)}](${String(child.props.href)})`;
      return text;
    })
    .join("");
}

function apiList(rows: readonly ApiRow[]): string {
  return rows.map((row) => `- \`${row.part}\` (wraps: ${row.wraps}). ${row.props}`).join("\n");
}
