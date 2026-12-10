import { Logo } from "@/components/logo";

export function SwissFooter() {
  return (
    <footer className="border-t border-foreground">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 text-xs text-muted-foreground sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <Logo className="h-8" />
          <p className="mt-3">ERPNext, without the complexity.</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <p>ERPNext is an open-source project by Frappe. simplrun is an independent product.</p>
          <p className="font-mono">© 2026 simplrun</p>
        </div>
      </div>
    </footer>
  );
}
