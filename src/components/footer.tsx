import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-muted-foreground">ERP, simply run. Built on ERPNext.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex gap-6 text-sm text-muted-foreground">
              <li>
                <a href="#book-demo" className="neu-sm neu-press inline-flex rounded-lg px-4 py-2 transition-colors hover:text-accent">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="neu-inset mt-10 flex flex-col gap-2 rounded-2xl px-5 py-4 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 simplrun.ai</p>
          <p>ERPNext is an open-source project by Frappe. simplrun.ai is an independent product.</p>
        </div>
      </div>
    </footer>
  );
}
