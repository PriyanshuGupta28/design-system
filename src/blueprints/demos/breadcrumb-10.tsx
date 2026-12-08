import { HomeIcon } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/blueprints/ui/breadcrumb";

export default function Breadcrumb10() {
  return (
    <Breadcrumb>
      <BreadcrumbList className="rounded-md border bg-background px-3 py-2 shadow-xs">
        <BreadcrumbItem>
          <BreadcrumbLink href="#">
            <HomeIcon aria-hidden="true" size={16} />
            <span className="sr-only">Start</span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Library</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Wayfinding</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
