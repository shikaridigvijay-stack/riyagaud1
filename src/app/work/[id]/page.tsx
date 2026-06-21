"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Layers3, Palette, Target, UserRound } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectImage from "@/components/ProjectImage";
import { projects } from "@/data/projects";

export default function CaseStudyPage() {
  const params = useParams();
  const currentId = params?.id as string;
  const currentIndex = projects.findIndex((project) => project.id === currentId);
  const data = projects[currentIndex];

  if (!data) notFound();

  const nextProject = projects[(currentIndex + 1) % projects.length];
  const isSocialMediaProject = data.category === "Social Media Design";

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f2e9] text-[#141414]">
      <Navbar />

      <section className="studio-grid diagonal-field relative px-4 pb-20 pt-32 md:px-10 md:pt-40">
        <div className="relative z-10 mx-auto max-w-7xl">
          <Link
            href="/work"
            className="mb-8 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-[#686861] transition-colors hover:text-[#141414]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to work
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-[10px] font-black uppercase tracking-[0.24em]" style={{ color: data.accent }}>
                  {data.category}
                </span>
                <h1 className="text-balance mt-4 text-5xl font-black uppercase leading-none md:text-8xl">
                  {data.title}
                </h1>
                <p className="text-pretty mt-5 max-w-2xl text-base font-semibold leading-8 text-[#555650]">
                  {data.subtitle}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={`studio-shadow-strong scanline relative mt-10 aspect-[16/10] overflow-hidden rounded-lg border border-black/10 ${
                  isSocialMediaProject ? "bg-[#f5ead7]" : "bg-[#141414]"
                }`}
              >
                <ProjectImage
                  src={data.image}
                  alt={data.title}
                  fallbackLabel={data.title}
                  className={`image-grade-deep h-full w-full ${
                    isSocialMediaProject ? "object-contain p-3" : "object-cover"
                  }`}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,20,20,0)_44%,rgba(20,20,20,0.82)_100%)]" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-6 text-white">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white/64">
                      Case study
                    </p>
                    <p className="mt-2 text-4xl font-black uppercase leading-none">{data.num}</p>
                  </div>
                  <div className="flex gap-1.5">
                    {data.palette.map((color) => (
                      <span
                        key={`${data.id}-${color}`}
                        className="size-8 rounded-lg border border-white/20 shadow-lg"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                <NarrativeBlock icon={<Target size={18} aria-hidden="true" />} label="Challenge" value={data.challenge} />
                <NarrativeBlock icon={<Layers3 size={18} aria-hidden="true" />} label="Solution" value={data.solution} />
              </motion.div>

              {data.catalogueDetails && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4"
                >
                  {data.catalogueDetails.map((item) => (
                    <div key={item.label} className="premium-surface rounded-lg p-4">
                      <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#8b8c84]">{item.label}</p>
                      <p className="mt-2 text-sm font-black uppercase leading-tight text-[#141414]">{item.value}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 border-t border-black/10 pt-8"
              >
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8b8c84]">
                  Project narrative
                </span>
                <p className="text-pretty mt-4 text-base font-semibold leading-8 text-[#4f504b]">
                  {data.description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10"
              >
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8b8c84]">
                  Outcomes
                </span>
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {data.outcomes.map((outcome) => (
                    <div key={outcome} className="premium-surface rounded-lg p-4">
                      <CheckCircle2 size={18} className="text-[#607856]" aria-hidden="true" />
                      <p className="mt-4 text-sm font-black uppercase leading-tight text-[#141414]">{outcome}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {data.gallery && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-12 border-t border-black/10 pt-8"
                >
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8b8c84]">
                    Project gallery
                  </span>
                  <div className="mt-5 grid grid-cols-1 gap-5">
                    {data.gallery.map((item, index) => {
                      const galleryFrame = isSocialMediaProject
                        ? "aspect-square"
                        : index === 0
                          ? "aspect-[16/10]"
                          : "aspect-[16/9]";
                      const galleryImageFit = isSocialMediaProject ? "object-contain bg-[#f5ead7]" : "object-cover";

                      return (
                        <figure key={item.src} className="premium-surface overflow-hidden rounded-lg">
                          <div className={`${galleryFrame} overflow-hidden`}>
                            <ProjectImage
                              src={item.src}
                              alt={item.alt}
                              fallbackLabel={`Gallery ${index + 1}`}
                              className={`image-grade h-full w-full ${galleryImageFit}`}
                            />
                          </div>
                          <figcaption className="border-t border-black/10 p-4 text-sm font-semibold leading-6 text-[#4f504b]">
                            {item.caption}
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>

            <motion.aside
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="premium-surface h-fit rounded-lg p-5 lg:sticky lg:top-28 lg:col-span-4"
            >
              <h2 className="border-b border-black/10 pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#8b8c84]">
                Case parameters
              </h2>
              <div className="divide-y divide-black/10">
                <MetaRow icon={<UserRound size={17} aria-hidden="true" />} label="Context" value={data.client} />
                <MetaRow icon={<Calendar size={17} aria-hidden="true" />} label="Year" value={data.year} />
                <MetaRow icon={<Layers3 size={17} aria-hidden="true" />} label="Discipline" value={data.category} />
                <MetaRow icon={<Target size={17} aria-hidden="true" />} label="Impact" value={data.impact} />
              </div>

              <div className="border-t border-black/10 pt-5">
                <div className="mb-3 flex items-center gap-2 text-[#bd9b57]">
                  <Palette size={16} aria-hidden="true" />
                  <span className="text-[10px] font-black uppercase tracking-[0.18em]">Scope</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.scope.map((item) => (
                    <span key={item} className="rounded-lg border border-black/10 bg-[#f6f2e9] px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-[#62635d]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-20 flex flex-col gap-5 border-t border-black/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8b8c84]">Up next</p>
              <Link
                href={`/work/${nextProject.id}`}
                className="mt-2 inline-flex items-center gap-2 text-2xl font-black uppercase leading-none text-[#141414] transition-colors hover:text-[#bd9b57]"
              >
                {nextProject.title}
                <ArrowRight size={22} aria-hidden="true" />
              </Link>
            </div>

            <Link
              href="/work"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-black/10 bg-[#fffdf8] px-5 text-xs font-black uppercase tracking-[0.12em] text-[#141414] transition-colors hover:border-[#141414]"
            >
              Return to archive
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function NarrativeBlock({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="premium-surface rounded-lg p-5">
      <div className="flex items-center gap-2 text-[#bd9b57]">
        {icon}
        <span className="text-[10px] font-black uppercase tracking-[0.18em]">{label}</span>
      </div>
      <p className="text-pretty mt-4 text-sm font-semibold leading-7 text-[#4f504b]">{value}</p>
    </div>
  );
}

function MetaRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 py-5">
      <span className="mt-0.5 text-[#bd9b57]">{icon}</span>
      <div>
        <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#8b8c84]">{label}</p>
        <p className="mt-1 text-sm font-black uppercase text-[#141414]">{value}</p>
      </div>
    </div>
  );
}
