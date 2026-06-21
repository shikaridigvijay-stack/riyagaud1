"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Layers3, MapPin, MousePointer2, Palette, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { DESIGN_SIGNALS, PROJECTS_DATABASE, STUDIO_IDENTITY, STUDIO_METRICS } from "@/data/PortfolioData";

const intro = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] as const },
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const featuredProjects = PROJECTS_DATABASE.slice(0, 2);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0px", "78px"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0px", "-46px"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.22]);
  const ribbonX = useTransform(scrollYProgress, [0, 1], ["-4%", "8%"]);

  return (
    <section
      ref={containerRef}
      className="studio-grid diagonal-field relative min-h-[86svh] overflow-hidden px-4 pt-28 text-[#141414] md:px-10 md:pt-32"
    >
      <motion.div style={{ y: mediaY }} className="absolute inset-0 z-0">
        <img
          src={STUDIO_IDENTITY.avatarImage}
          alt={`${STUDIO_IDENTITY.name} portrait`}
          className="image-grade-deep absolute inset-0 h-full w-full object-cover object-[72%_42%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(246,242,233,0.99)_0%,rgba(246,242,233,0.92)_34%,rgba(246,242,233,0.34)_64%,rgba(20,20,20,0.46)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(0deg,rgba(246,242,233,1),rgba(246,242,233,0))]" />
      </motion.div>

      <motion.div
        style={{ x: ribbonX }}
        className="ambient-ribbon animate-ribbon left-[-12%] top-[20%] z-[1] h-24 w-[68%]"
      />
      <motion.div
        style={{ x: ribbonX }}
        className="ambient-ribbon animate-ribbon bottom-[16%] right-[-20%] z-[1] h-28 w-[62%] opacity-70"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(86svh-7rem)] max-w-7xl flex-col justify-end pb-8">
        <motion.div
          {...intro}
          className="mb-8 flex max-w-4xl flex-wrap items-center gap-3"
        >
          <span className="glass-surface inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em]">
            <Sparkles size={13} aria-hidden="true" />
            {STUDIO_IDENTITY.title}
          </span>
          <span className="glass-surface inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#555650]">
            <MapPin size={13} aria-hidden="true" />
            {STUDIO_IDENTITY.location}
          </span>
          <span className="glass-surface inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#555650]">
            <MousePointer2 size={13} aria-hidden="true" />
            {STUDIO_IDENTITY.availability}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div style={{ y: titleY, opacity: titleOpacity }} className="lg:col-span-8">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="text-balance text-6xl font-black uppercase leading-[0.86] text-[#141414] sm:text-7xl md:text-8xl lg:text-[9.5rem]"
              >
                Riya
                <br />
                Gaud
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-pretty mt-6 max-w-2xl text-sm font-semibold leading-7 text-[#444540] md:text-base"
            >
              {STUDIO_IDENTITY.roleLabel}. Built with crisp hierarchy, tactile motion, precise color grading, and visual systems that feel calm, sharp, and memorable.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div className="chromatic-border glass-surface scanline overflow-hidden rounded-lg p-3">
              <div className="flex items-center justify-between border-b border-black/10 pb-3">
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#6f706c]">
                  Featured signal
                </span>
                <Palette size={16} className="text-[#b95b45]" aria-hidden="true" />
              </div>
              <div className="mt-3 space-y-3">
                {DESIGN_SIGNALS.map((signal) => (
                  <div key={signal.label}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#141414]">
                        {signal.label}
                      </p>
                      <p className="text-[10px] font-black text-[#8a877d]">{signal.score}</p>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-black/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${signal.score}%` }}
                        transition={{ duration: 1.1, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-[linear-gradient(90deg,#315f9f,#bd9b57,#b95b45)]"
                      />
                    </div>
                    <p className="mt-2 text-xs font-semibold leading-5 text-[#5d5d56]">{signal.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Link
            href="/work"
            className="magnetic-button inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#141414] px-5 text-xs font-black uppercase tracking-[0.12em] text-white shadow-lg shadow-black/18 transition-transform duration-300 hover:-translate-y-0.5"
          >
            View Work
            <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-black/15 bg-white/76 px-5 text-xs font-black uppercase tracking-[0.12em] text-[#141414] backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 hover:border-[#141414]"
          >
            Start Brief
            <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-12"
        >
          <div className="glass-surface col-span-2 grid grid-cols-2 rounded-lg md:grid-cols-4 lg:col-span-7">
            {STUDIO_METRICS.map((item) => (
              <div key={item.label} className="border-r border-black/10 px-3 py-4 last:border-r-0 md:px-5">
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#777870]">{item.label}</p>
                <p className="mt-1 text-lg font-black uppercase text-[#141414] md:text-2xl">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="col-span-2 grid gap-3 md:grid-cols-2 lg:col-span-5">
            {featuredProjects.map((project, index) => (
              <Link
                key={project.id}
                href={`/work/${project.id}`}
                className="group premium-surface overflow-hidden rounded-lg transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative h-28 overflow-hidden bg-[#141414]">
                  <img src={project.image} alt={project.title} className="image-grade h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,20,0)_14%,rgba(20,20,20,0.78)_100%)]" />
                  <span
                    className="absolute left-3 top-3 grid size-8 place-items-center rounded-lg text-[10px] font-black text-white shadow-lg"
                    style={{ backgroundColor: project.accent }}
                  >
                    {index + 1}
                  </span>
                  <span className="absolute bottom-3 right-3 grid size-8 place-items-center rounded-lg border border-white/25 bg-white/14 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-[#141414]">
                    <Layers3 size={15} aria-hidden="true" />
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#777870]">{project.category}</p>
                  <p className="mt-1 text-sm font-black uppercase leading-tight text-[#141414]">{project.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
