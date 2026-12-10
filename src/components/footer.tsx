import { Logo } from "@/components/logo";
import { DEMO_ANCHOR } from "@/components/cta";

export function Footer() {
  return (
    <footer className="border-t border-foreground">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Logo className="h-8" />
            <p className="mt-3 text-sm text-muted-foreground">ERP, simply run. Built on ERPNext.</p>
          </div>
          {/* TODO: add Privacy Policy and Terms once those pages exist (brief §5, section 12). */}
          <nav aria-label="Footer">
            <ul className="flex gap-6 text-sm">
              <li>
                <a
                  href={DEMO_ANCHOR}
                  className="rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p className="font-mono">© 2026 simplrun.ai</p>
          <p>ERPNext is an open-source project by Frappe. simplrun.ai is an independent product.</p>
        </div>
      </div>
    </footer>
  );
}
