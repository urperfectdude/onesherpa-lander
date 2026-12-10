import { StructuredData } from "@/components/structured-data";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { WhatItIs } from "@/components/what-it-is";
import { HowItWorks } from "@/components/how-it-works";
import { TeamExamples } from "@/components/team-examples";
import { ChatFirst } from "@/components/chat-first";
import { Control } from "@/components/control";
import { WhyErpnext } from "@/components/why-erpnext";
import { Pricing } from "@/components/pricing";
import { FAQ } from "@/components/faq";
import { DemoForm } from "@/components/demo-form";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Problem />
        <WhatItIs />
        <HowItWorks />
        <TeamExamples />
        <ChatFirst />
        <Control />
        <WhyErpnext />
        <Pricing />
        <FAQ />
        <DemoForm />
      </main>
      <Footer />
    </>
  );
}
