import type { Metadata } from "next";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Table",
  description: "A semantic data table.",
};

const SECTIONS = {
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const ROWS = [
  { name: "Alex Thompson", email: "alex@example.com", plan: "Team" },
  { name: "Sarah Chen", email: "sarah@example.com", plan: "Solo" },
  { name: "James Wilson", email: "james@example.com", plan: "Team" },
];

export default function TablePage() {
  return (
    <DocsPage
      title="Table"
      description="A semantic data table inside a horizontal scroll wrapper. Plain markup, so it works in Server Components."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="table"
        code={`
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components";

<Table>
  <TableHeader>
    <TableRow><TableHead>Name</TableHead><TableHead>Plan</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>Alex</TableCell><TableCell>Team</TableCell></TableRow>
  </TableBody>
</Table>`}
      >
        <ComponentPreview className="bg-background">
          <Table containerClassName="max-w-xl">
            <TableCaption>Three people on the account.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Plan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ROWS.map((row) => (
                <TableRow key={row.email}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.plan}</TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2}>Total</TableCell>
                <TableCell>{ROWS.length}</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Real <code>&lt;table&gt;</code> markup, so screen readers announce rows and columns. Use <code>TableHead</code> for column headers and <code>TableCaption</code> to name the table.</li>
          <li>The scroll wrapper is a plain element; on narrow screens give it <code>tabIndex={"{0}"}</code> and a label if the table scrolls.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}>
        <ApiTable
          rows={[
            { part: "Table", wraps: "<div><table>", props: "containerClassName for the scroll wrapper" },
            { part: "TableHeader / TableBody / TableFooter", wraps: "<thead> / <tbody> / <tfoot>", props: "None" },
            { part: "TableRow", wraps: "<tr>", props: 'Set data-state="selected" to highlight a row' },
            { part: "TableHead / TableCell", wraps: "<th> / <td>", props: "None" },
            { part: "TableCaption", wraps: "<caption>", props: "None" },
          ]}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components";

<Table>
  <TableHeader>
    <TableRow><TableHead>Name</TableHead><TableHead>Plan</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>Alex</TableCell><TableCell>Team</TableCell></TableRow>
  </TableBody>
</Table>`}
        />
      </DocsSection>
    </DocsPage>
  );
}
