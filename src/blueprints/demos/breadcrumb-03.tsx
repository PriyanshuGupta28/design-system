import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components";

export default function Breadcrumb03() {
  return (
    <Breadcrumb aria-label="Setup progress">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Account</BreadcrumbLink>
          <Badge variant="success">Done</Badge>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Team</BreadcrumbLink>
          <Badge variant="success">Done</Badge>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Billing</BreadcrumbPage>
          <Badge variant="warning">In progress</Badge>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
