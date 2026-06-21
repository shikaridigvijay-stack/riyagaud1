"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import AboutSection from "@/components/AboutSection";
import Capabilities from "@/components/Capabilities";
import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Playground from "@/components/Playground";
import PortfolioGrid from "@/components/PortfolioGrid";
import Process from "@/components/Process";
import { PROJECTS_DATABASE, STUDIO_IDENTITY } from "@/data/PortfolioData";

const reveal = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] as const },
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f2e9] text-[#141414]">
      <Navbar />
      <Hero />
      <Marquee />

      <SectionReveal>
        <AboutSection />
      </SectionReveal>
      <SectionReveal>
        <Process />
      </SectionReveal>
      <SectionReveal>
        <Capabilities />
      </SectionReveal>
      <SectionReveal>
        <PortfolioGrid />
      </SectionReveal>
      <SectionReveal>
        <Playground />
      </SectionReveal>
      <SectionReveal>
        <ContactForm />
      </SectionReveal>

      <footer className="border-t border-white/10 bg-[#141414] px-4 py-10 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="text-sm font-black uppercase">{STUDIO_IDENTITY.studioName}</p>
            <h2 className="mt-3 max-w-2xl text-4xl font-black uppercase leading-none md:text-6xl">
              Brand visuals with a memorable finish.
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="grid grid-cols-3 border border-white/10">
              <FooterMetric label="Projects" value={PROJECTS_DATABASE.length.toString().padStart(2, "0")} />
              <FooterMetric label="Cycle" value="2026" />
              <FooterMetric label="Status" value="Open" />
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/work"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-4 text-xs font-black uppercase tracking-[0.12em] text-[#141414] transition-transform duration-300 hover:-translate-y-0.5"
              >
                View work
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-4 text-xs font-black uppercase tracking-[0.12em] text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                Start brief
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionReveal({ children }: { children: React.ReactNode }) {
  return <motion.div {...reveal}>{children}</motion.div>;
}

function FooterMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-r border-white/10 px-3 py-4 last:border-r-0">
      <p className="text-[9px] font-black uppercase tracking-[0.18em] text-white/46">{label}</p>
      <p className="mt-2 text-lg font-black uppercase text-white">{value}</p>
    </div>
  );
}
