import Link from "next/link";
import { ClipboardList, Database, FileText, FolderOpen, Layers3, MessageSquare, Paperclip } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { href: "/", label: "Dashboard", icon: Database },
  { href: "/contracts", label: "Contratos", icon: FolderOpen },
  { href: "/periods", label: "Periodos", icon: ClipboardList },
  { href: "/concepts", label: "Conceptos", icon: Layers3 },
  { href: "/records", label: "Registros", icon: FileText },
  { href: "/notes", label: "Notas", icon: MessageSquare },
  { href: "/attachments", label: "Adjuntos", icon: Paperclip },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card/60 lg:block">
        <div className="flex h-16 items-center px-5">
          <div>
            <p className="text-sm font-semibold">Ops Contract Core</p>
            <p className="text-xs text-muted-foreground">Memoria operacional</p>
          </div>
        </div>
        <Separator />
        <nav className="grid gap-1 p-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex h-9 items-center gap-2 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex min-h-14 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur lg:hidden">
          <span className="text-sm font-semibold">Ops Contract Core</span>
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
