import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldLabel,
  Input,
} from "@/components";

export default function Input01() {
  return (
    <Card className="w-full max-w-sm" size="sm">
      <CardHeader>
        <CardTitle as="h3">Contact details</CardTitle>
        <CardDescription>Compact fields for a tight layout.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="grid grid-cols-2 gap-3">
          <Field name="given">
            <FieldLabel>Given name</FieldLabel>
            <Input defaultValue="Maren" size="sm" />
          </Field>
          <Field name="family">
            <FieldLabel>Family name</FieldLabel>
            <Input defaultValue="Holt" size="sm" />
          </Field>
        </div>
        <Field name="email">
          <FieldLabel className="justify-between">
            Email
            <Badge variant="success">Verified</Badge>
          </FieldLabel>
          <Input
            defaultValue="maren.holt@northwind.test"
            size="sm"
            type="email"
          />
        </Field>
      </CardContent>
    </Card>
  );
}
