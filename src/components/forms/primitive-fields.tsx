import { Label } from "@/components/ui/label";

export function CheckboxField({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input name={name} type="checkbox" defaultChecked={defaultChecked} className="size-4 rounded border" />
      <span>{label}</span>
    </label>
  );
}

export function SelectField({
  name,
  label,
  required,
  children,
}: {
  name: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <select id={name} name={name} required={required} className="h-9 rounded-md border bg-background px-3 text-sm">
        {children}
      </select>
    </div>
  );
}
