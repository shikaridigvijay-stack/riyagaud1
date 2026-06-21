"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import Navbar from "@/components/Navbar";

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f2e9] text-[#141414]">
      <Navbar />

      <section className="studio-grid diagonal-field relative px-4 pb-8 pt-32 md:px-10 md:pt-40">
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-8 border-b border-black/10 pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#bd9b57]">
              Secure channels
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-balance mt-4 text-5xl font-black uppercase leading-none md:text-7xl"
            >
              Start a brief
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-pretty mt-5 max-w-2xl text-sm font-semibold leading-7 text-[#555650]"
            >
              A focused note is enough to begin shaping scope, direction, timeline, and the first creative route.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-3 md:col-span-4 md:col-start-9"
          >
            <Metric label="Availability" value="Open" />
            <Metric label="Reply" value="24h" />
          </motion.div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-surface rounded-lg p-4">
      <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#8b8c84]">{label}</p>
      <p className="mt-2 text-2xl font-black uppercase text-[#141414]">{value}</p>
    </div>
  );
}
