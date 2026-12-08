import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components";

export default function Breadcrumb01() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <Breadcrumb aria-label="Folder path">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Files</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
              <span className="sr-only">More folders</span>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Invoices</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>2026</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <CardTitle>Invoices for 2026</CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground text-sm">
        Twelve monthly folders, newest first.
      </CardContent>
    </Card>
  );
}
