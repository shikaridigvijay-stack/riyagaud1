"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BarChart3, Layers3, SlidersHorizontal } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectImage from "./ProjectImage";

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = useMemo(
    () => ["ALL", ...Array.from(new Set(projects.map((project) => project.category.toUpperCase())))],
    []
  );

  const filteredProjects =
    activeCategory === "ALL"
      ? projects
      : projects.filter((project) => project.category.toUpperCase() === activeCategory);

  return (
    <section id="work" className="studio-grid relative border-t border-black/10 bg-[#fffdf8] px-4 py-20 text-[#141414] md:px-10 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#bd9b57]">
              Selected works
            </span>
            <h2 className="text-balance mt-4 text-4xl font-black uppercase leading-none md:text-6xl">
              Case studies with room to inspect the craft.
            </h2>
            <p className="text-pretty mt-5 max-w-2xl text-sm font-semibold leading-7 text-[#555650]">
              Every project card carries a visual system, a measurable signal, and a route into the actual case narrative.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-surface flex items-center gap-2 rounded-lg p-1.5">
              <span className="hidden h-9 w-9 place-items-center rounded-lg bg-[#141414] text-white shadow-sm sm:grid">
                <SlidersHorizontal size={16} aria-hidden="true" />
              </span>
              <div className="flex gap-1 overflow-x-auto">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`h-9 shrink-0 rounded-lg px-3 text-[10px] font-black uppercase tracking-[0.12em] transition-colors ${
                      activeCategory === category
                        ? "bg-[#141414] text-white"
                        : "text-[#63645d] hover:bg-white hover:text-[#141414]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const featured = index === 0 && activeCategory === "ALL";

              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 18, scale: 0.98 }}
                  transition={{ duration: 0.55, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  key={project.id}
                  className={featured ? "md:col-span-2" : ""}
                >
                  <Link
                    href={`/work/${project.id}`}
                    className="group chromatic-border block h-full overflow-hidden rounded-lg bg-[#f6f2e9] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className={`relative overflow-hidden bg-[#141414] ${featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                      <ProjectImage
                        src={project.image}
                        alt={project.title}
                        fallbackLabel={project.title}
                        className={`image-grade h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                          project.category === "Social Media Design" ? "object-contain p-3" : "object-cover"
                        }`}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,20,0.02)_18%,rgba(20,20,20,0.86)_100%)]" />
                      <div className="absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(255,253,248,0.18),rgba(255,253,248,0))]" />

                      <div className="absolute left-4 top-4 flex items-center gap-2">
                        <span
                          className="grid size-11 place-items-center rounded-lg text-xs font-black text-white shadow-lg"
                          style={{ backgroundColor: project.accent }}
                        >
                          {project.num}
                        </span>
                        <span className="hidden rounded-lg border border-white/20 bg-white/14 px-3 py-2 text-[9px] font-black uppercase tracking-[0.16em] text-white backdrop-blur-md sm:inline-flex">
                          {project.year}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-5 text-white">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white/72">
                            {project.category}
                          </p>
                          <h3 className={`mt-2 font-black uppercase leading-none ${featured ? "text-4xl md:text-6xl" : "text-3xl md:text-4xl"}`}>
                            {project.title}
                          </h3>
                        </div>
                        <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/25 bg-white/14 backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-[#141414]">
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 border border-t-0 border-black/10 bg-[#fffdf8] p-4 md:grid-cols-[1fr_auto]">
                      <div>
                        <p className="text-sm font-semibold leading-6 text-[#4f504b]">{project.subtitle}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.scope.slice(0, featured ? 4 : 3).map((item) => (
                            <span key={item} className="rounded-lg border border-black/10 bg-[#f6f2e9] px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.12em] text-[#62635d]">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-end justify-between gap-5 md:block md:text-right">
                        <div>
                          <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#8b8c84] md:justify-end">
                            <BarChart3 size={13} aria-hidden="true" />
                            Impact
                          </p>
                          <p className="mt-1 max-w-[12rem] text-sm font-black uppercase leading-tight text-[#141414] md:max-w-[10rem]">
                            {project.impact}
                          </p>
                        </div>
                        <div className="mt-4 flex justify-end gap-1.5">
                          {project.palette.map((color) => (
                            <span
                              key={`${project.id}-${color}`}
                              className="size-4 rounded-full border border-black/10"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col gap-3 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-2xl text-sm font-semibold leading-6 text-[#555650]">
            The archive is built from Riya's resume experience across social media design, branding, marketing collateral, print, and web visuals.
          </p>
          <Link
            href="/work"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-black/10 bg-[#141414] px-5 text-xs font-black uppercase tracking-[0.12em] text-white transition-transform duration-300 hover:-translate-y-0.5"
          >
            Open archive
            <Layers3 size={16} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
