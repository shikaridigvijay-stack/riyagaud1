"use client";

import { motion } from "framer-motion";
import { Blocks, CheckCircle2, DraftingCompass, WandSparkles } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/PortfolioData";

const icons = [DraftingCompass, Blocks, WandSparkles];

export default function Process() {
  return (
    <section className="relative overflow-hidden border-t border-black/10 bg-[#fffdf8] px-4 py-20 text-[#141414] md:px-10 md:py-28">
      <div className="absolute left-0 top-0 h-full w-px bg-black/10 md:left-10" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#bd9b57]">
              Process
            </span>
            <h2 className="text-balance mt-4 text-4xl font-black uppercase leading-none md:text-5xl">
              A system for making work feel inevitable.
            </h2>
            <p className="text-pretty mt-5 text-sm font-semibold leading-7 text-[#555650]">
              Each stage turns uncertainty into visible structure, then into a polished system that can survive real content.
            </p>
          </div>
        </div>

        <div className="relative lg:col-span-8">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-black/10 md:block" />
          <div className="space-y-5">
            {WORKFLOW_STEPS.map((step, index) => {
              const Icon = icons[index] ?? DraftingCompass;

              return (
                <motion.article
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.58, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  key={step.num}
                  className="group relative grid grid-cols-1 gap-4 rounded-lg border border-black/10 bg-[#f6f2e9] p-5 transition-colors duration-300 hover:border-[#141414] md:grid-cols-[4.5rem_1fr_auto] md:items-center md:p-6"
                >
                  <div className="absolute left-5 top-6 hidden size-3 -translate-x-[1.65rem] rounded-full border-2 border-[#fffdf8] md:block" style={{ backgroundColor: step.accent }} />

                  <div className="flex items-center justify-between md:block">
                    <span className="text-xs font-black uppercase tracking-[0.18em] text-[#8b8c84]">
                      {step.num}
                    </span>
                    <span className="grid size-11 place-items-center rounded-lg bg-[#fffdf8] text-[#141414] shadow-sm transition-colors group-hover:bg-[#141414] group-hover:text-white md:mt-5">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-black uppercase leading-tight md:text-3xl">{step.title}</h3>
                    <p className="text-pretty mt-3 max-w-2xl text-sm font-semibold leading-6 text-[#555650]">{step.desc}</p>
                  </div>

                  <div className="rounded-lg border border-black/10 bg-[#fffdf8] p-4 md:min-w-44">
                    <div className="flex items-center gap-2 text-[#607856]">
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span className="text-[9px] font-black uppercase tracking-[0.16em]">Output</span>
                    </div>
                    <p className="mt-2 text-sm font-black uppercase leading-tight text-[#141414]">{step.artifact}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
