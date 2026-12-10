import "./swiss.css";
import { StructuredData } from "@/components/structured-data";
import { SwissNav } from "@/components/swiss/nav";
import { SwissHero } from "@/components/swiss/hero";
import { Workspace } from "@/components/swiss/workspace";
import { Cockpit } from "@/components/swiss/cockpit";
import { Comparison } from "@/components/swiss/comparison";
import { Close } from "@/components/swiss/close";
import { SwissFooter } from "@/components/swiss/footer";

export default function Home() {
  return (
    <div className="swiss flex min-h-full flex-1 flex-col">
      <StructuredData />
      <SwissNav />
      <main className="flex-1">
        <SwissHero />
        <Workspace />
        <Cockpit />
        <Comparison />
        <Close />
      </main>
      <SwissFooter />
    </div>
  );
}
