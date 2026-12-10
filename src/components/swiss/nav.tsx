import { Logo } from "@/components/logo";
import { DemoLink, SignUpLink } from "@/components/swiss/cta";

const LINKS = [
  { n: "01", label: "Workspace", href: "#workspace" },
  { n: "02", label: "Cockpit", href: "#cockpit" },
  { n: "03", label: "Compare", href: "#compare" },
];

export function SwissNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" aria-label="simplrun home" className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Logo decorative className="h-9" />
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group flex items-baseline gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="font-mono text-[11px] text-foreground/40 group-hover:text-accent">{l.n}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <DemoLink location="nav" size="sm" className="hidden sm:inline-flex" />
          <SignUpLink location="nav" size="sm" />
        </div>
      </nav>
    </header>
  );
}
