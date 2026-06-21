"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, Sparkles } from "lucide-react";
import { CAPABILITIES_ARRAY } from "@/data/PortfolioData";

export default function Capabilities() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndex = hoveredIndex ?? 0;

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: event.clientX - rect.left - 126,
      y: event.clientY - rect.top - 160,
    });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIndex(null)}
      className="relative overflow-hidden border-t border-black/10 bg-[#f6f2e9] px-4 py-20 text-[#141414] md:px-10 md:py-28"
    >
      <div className="ambient-ribbon animate-ribbon bottom-20 right-[-20%] h-24 w-[62%] opacity-80" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#bd9b57]">
              Capabilities
            </span>
            <h2 className="text-balance mt-4 text-4xl font-black uppercase leading-none md:text-6xl">
              Disciplines with a finished visual edge.
            </h2>
          </div>
          <p className="text-pretty text-sm font-semibold leading-7 text-[#555650] md:col-span-4 md:col-start-9">
            Social media, branding, print, and digital marketing visuals are treated as one consistent creative system.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative border-b border-black/10">
              {CAPABILITIES_ARRAY.map((skill, index) => {
                const active = hoveredIndex === index;

                return (
                  <motion.article
                    key={skill.name}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onFocus={() => setHoveredIndex(index)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="group grid grid-cols-1 gap-5 border-t py-7 outline-none transition-colors md:grid-cols-12 md:items-center"
                    style={{ borderColor: active ? skill.color : "rgba(20,20,20,0.1)" }}
                    tabIndex={0}
                  >
                    <div className="md:col-span-2">
                      <span className="text-sm font-black" style={{ color: active ? skill.color : "#8b8c84" }}>
                        0{index + 1}
                      </span>
                    </div>

                    <div className="md:col-span-6">
                      <h3 className="text-2xl font-black uppercase leading-tight transition-transform duration-300 group-hover:translate-x-2 md:text-4xl">
                        {skill.name}
                      </h3>
                      <p className="mt-3 text-sm font-semibold leading-6 text-[#555650]">{skill.spec}</p>
                      <p className="mt-3 max-w-xl text-xs font-bold uppercase tracking-[0.08em] text-[#7b776d]">
                        {skill.proof}
                      </p>
                    </div>

                    <div className="md:col-span-3 md:col-start-10">
                      <div className="aspect-[16/10] overflow-hidden rounded-lg border border-black/10 bg-[#fffdf8] md:hidden">
                        <img src={skill.img} className="image-grade h-full w-full object-cover" alt={skill.name} />
                      </div>
                      <div className="hidden items-center justify-end gap-2 text-xs font-black uppercase tracking-[0.14em] text-[#8b8c84] transition-colors group-hover:text-[#141414] md:flex">
                        Inspect
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="premium-surface sticky top-28 hidden overflow-hidden rounded-lg lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={CAPABILITIES_ARRAY[activeIndex].name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#141414]">
                    <img
                      src={CAPABILITIES_ARRAY[activeIndex].img}
                      className="image-grade-deep h-full w-full object-cover"
                      alt={CAPABILITIES_ARRAY[activeIndex].name}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,20,0)_44%,rgba(20,20,20,0.82)_100%)]" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="rounded-lg border border-white/20 bg-white/14 px-3 py-2 text-[9px] font-black uppercase tracking-[0.16em] backdrop-blur-md">
                          Live preview
                        </span>
                        <Eye size={18} aria-hidden="true" />
                      </div>
                      <h3 className="text-3xl font-black uppercase leading-none">
                        {CAPABILITIES_ARRAY[activeIndex].name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[#bd9b57]">
                      <Sparkles size={16} aria-hidden="true" />
                      <span className="text-[10px] font-black uppercase tracking-[0.18em]">
                        Craft signal
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-semibold leading-6 text-[#555650]">
                      {CAPABILITIES_ARRAY[activeIndex].proof}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <AnimatePresence>
            {hoveredIndex !== null && (
              <motion.div
                key={hoveredIndex}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: "spring", stiffness: 340, damping: 34 }}
                style={{ left: mousePos.x, top: mousePos.y }}
                className="pointer-events-none absolute z-30 hidden w-[252px] overflow-hidden rounded-lg border border-white bg-white shadow-2xl xl:block"
              >
                <img
                  src={CAPABILITIES_ARRAY[hoveredIndex].img}
                  className="image-grade aspect-[4/5] w-full object-cover"
                  alt=""
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
