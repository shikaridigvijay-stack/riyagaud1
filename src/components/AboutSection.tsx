"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Gauge, Layers3, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import Card3D from "./Card3D";
import {
  DESIGN_SIGNALS,
  RESUME_EDUCATION,
  RESUME_EXPERIENCE,
  SOFTWARE_STACK,
  STUDIO_IDENTITY,
  TECHNICAL_SKILLS,
} from "@/data/PortfolioData";

const profileStats = [
  { label: "Focus", value: "Graphic" },
  { label: "Cycle", value: STUDIO_IDENTITY.releaseCycle },
  { label: "Base", value: "Surat" },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#f6f2e9] px-4 py-20 text-[#141414] md:px-10 md:py-28">
      <div className="ambient-ribbon animate-ribbon left-[-18%] top-20 h-24 w-[58%] opacity-80" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Card3D>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="studio-shadow-strong scanline overflow-hidden rounded-lg border border-black/10 bg-[#fffdf8]"
              >
                <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
                  <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#686861]">
                    Designer ID
                  </span>
                  <BadgeCheck size={17} className="text-[#bd9b57]" aria-hidden="true" />
                </div>

                <div className="p-4">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#ebe4d7]">
                    <img
                      src={STUDIO_IDENTITY.avatarImage}
                      className="image-grade h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      alt={`${STUDIO_IDENTITY.name} profile`}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,20,0)_52%,rgba(20,20,20,0.72)_100%)]" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                      <span className="rounded-lg border border-white/20 bg-white/14 px-3 py-2 text-[9px] font-black uppercase tracking-[0.16em] backdrop-blur-md">
                        {STUDIO_IDENTITY.engineVersion}
                      </span>
                      <Sparkles size={18} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bd9b57]">
                      {STUDIO_IDENTITY.studioName}
                    </p>
                    <h3 className="mt-2 text-2xl font-black uppercase leading-none">
                      {STUDIO_IDENTITY.name}
                    </h3>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-[#686861]">
                      {STUDIO_IDENTITY.title}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 border-t border-black/10">
                  {profileStats.map((item) => (
                    <div key={item.label} className="border-r border-black/10 px-3 py-3 last:border-r-0">
                      <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#8b8c84]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-[11px] font-black uppercase text-[#141414]">{item.value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Card3D>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/work"
                className="glass-surface inline-flex min-h-24 flex-col justify-between rounded-lg p-4 text-xs font-black uppercase transition-transform duration-300 hover:-translate-y-1"
              >
                <Layers3 size={18} className="text-[#315f9f]" aria-hidden="true" />
                Work archive
              </Link>
              <Link
                href="/contact"
                className="glass-surface inline-flex min-h-24 flex-col justify-between rounded-lg p-4 text-xs font-black uppercase transition-transform duration-300 hover:-translate-y-1"
              >
                <Mail size={18} className="text-[#b95b45]" aria-hidden="true" />
                Open brief
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-black/10 pb-10"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#bd9b57]">
              About the designer
            </span>
            <h2 className="text-balance mt-4 max-w-4xl text-4xl font-black uppercase leading-[0.95] md:text-6xl">
              {STUDIO_IDENTITY.bioHeadline}
            </h2>
            <p className="text-pretty mt-6 max-w-3xl text-sm font-semibold leading-7 text-[#555650] md:text-base">
              {STUDIO_IDENTITY.bioParagraph}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 py-8 md:grid-cols-3">
            {DESIGN_SIGNALS.map((signal, index) => (
              <motion.div
                key={signal.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="premium-surface rounded-lg p-4"
              >
                <div className="flex items-center justify-between">
                  <Gauge size={17} className="text-[#bd9b57]" aria-hidden="true" />
                  <span className="text-xl font-black text-[#141414]">{signal.score}</span>
                </div>
                <p className="mt-4 text-[10px] font-black uppercase tracking-[0.18em] text-[#8b8c84]">
                  {signal.label}
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-[#4f504b]">{signal.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-black/10 py-10 md:grid-cols-3">
            <ProfileList title="Experience" items={RESUME_EXPERIENCE} />
            <ProfileList title="Education" items={RESUME_EDUCATION} />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="space-y-6"
            >
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8b8c84]">Tools</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SOFTWARE_STACK.map((tech) => (
                    <motion.span
                      key={tech.name}
                      whileHover={{ y: -2 }}
                      className={`${tech.color} rounded-lg px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-white shadow-sm`}
                    >
                      {tech.name}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="border-t border-black/10 pt-6">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8b8c84]">Technical skills</p>
                <div className="mt-4 space-y-2">
                  {TECHNICAL_SKILLS.map((skill) => (
                    <div key={skill} className="flex items-center gap-3 rounded-lg border border-black/10 bg-[#fffdf8] px-3 py-2">
                      <span className="size-1.5 rounded-full bg-[#bd9b57]" />
                      <p className="text-[10px] font-black uppercase tracking-[0.08em] text-[#141414]">{skill}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-black/10 pt-6">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8b8c84]">Contact</p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-between rounded-lg border border-black/10 bg-[#fffdf8] px-4 py-3 text-xs font-black uppercase tracking-[0.1em] transition-colors hover:border-[#141414]"
                  >
                    Start a project
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <a
                    href={`mailto:${STUDIO_IDENTITY.email}`}
                    className="inline-flex items-center justify-between rounded-lg border border-black/10 bg-[#fffdf8] px-4 py-3 text-xs font-black uppercase tracking-[0.1em] transition-colors hover:border-[#141414]"
                  >
                    Email Riya
                    <Mail size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={`tel:${STUDIO_IDENTITY.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center justify-between rounded-lg border border-black/10 bg-[#fffdf8] px-4 py-3 text-xs font-black uppercase tracking-[0.1em] transition-colors hover:border-[#141414]"
                  >
                    {STUDIO_IDENTITY.phone}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileList({
  title,
  items,
}: {
  title: string;
  items: Array<{ role: string; company: string; timeline?: string }>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="space-y-4"
    >
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8b8c84]">{title}</p>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={`${item.role}-${item.company}`} className="group border-l-2 border-black/10 pl-4 transition-colors hover:border-[#bd9b57]">
            <p className="text-sm font-black text-[#141414] transition-transform duration-300 group-hover:translate-x-1">{item.role}</p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#686861]">
              {item.company}
              {item.timeline ? ` / ${item.timeline}` : ""}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
