"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Grid3X3, Move, Palette, Sparkles } from "lucide-react";

const moods = [
  {
    name: "Warm",
    bg: "linear-gradient(135deg, #f6f2e9 0%, #efe1c8 48%, #d4b26a 100%)",
    ink: "#141414",
    accent: "#b95b45",
  },
  {
    name: "Cobalt",
    bg: "linear-gradient(135deg, #f6f2e9 0%, #d9e3ee 48%, #315f9f 100%)",
    ink: "#111827",
    accent: "#315f9f",
  },
  {
    name: "Moss",
    bg: "linear-gradient(135deg, #f6f2e9 0%, #dce5d5 48%, #607856 100%)",
    ink: "#141414",
    accent: "#607856",
  },
];

export default function Playground() {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [activeMood, setActiveMood] = useState(0);
  const mood = moods[activeMood];

  const stickers = [
    { text: "SHIKARI", color: "bg-[#b95b45] text-white rotate-[-6deg]", top: "18%", left: "10%" },
    { text: "RADICAL", color: "bg-[#141414] text-white rotate-[8deg]", top: "48%", left: "18%" },
    { text: "4K ASSET", color: "bg-[#315f9f] text-white rotate-[-10deg]", top: "14%", left: "58%" },
    { text: "BRAVE", color: "bg-[#f3e16d] text-[#141414] rotate-[4deg]", top: "64%", left: "52%" },
    { text: "RIYA DESIGN", color: "bg-[#607856] text-white rotate-[-3deg]", top: "34%", left: "40%" },
    { text: "MOTION", color: "bg-[#7b6bb1] text-white rotate-[5deg]", top: "72%", left: "16%" },
  ];

  return (
    <section className="relative overflow-hidden border-t border-black/10 bg-[#141414] px-4 py-20 text-white md:px-10 md:py-28">
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#bd9b57]">
            Tactile board
          </span>
          <h2 className="text-balance mt-4 text-4xl font-black uppercase leading-none md:text-6xl">
            Graphic fragments in motion.
          </h2>
          <p className="text-pretty mt-5 text-sm font-semibold leading-7 text-white/64">
            Brand marks, campaign labels, and poster-language scraps collide with motion, surface texture, and color grading.
          </p>

          <div className="mt-7 rounded-lg border border-white/12 bg-white/8 p-2 backdrop-blur-md">
            <div className="mb-2 flex items-center gap-2 px-2 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-white/54">
              <Palette size={14} aria-hidden="true" />
              Grade
            </div>
            <div className="grid grid-cols-3 gap-1">
              {moods.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setActiveMood(index)}
                  className={`h-10 rounded-lg text-[10px] font-black uppercase tracking-[0.12em] transition-colors ${
                    activeMood === index ? "bg-white text-[#141414]" : "text-white/64 hover:bg-white/12 hover:text-white"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div
            ref={constraintsRef}
            className="relative h-[430px] overflow-hidden rounded-lg border border-white/12 shadow-2xl shadow-black/30 md:h-[520px]"
            style={{ background: mood.bg, color: mood.ink }}
          >
            <div className="absolute inset-0 bg-fine-dots opacity-45" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-black/10 bg-white/38 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#5d5a52]">
                <Grid3X3 size={14} aria-hidden="true" />
                Asset board
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em]" style={{ color: mood.accent }}>
                <Sparkles size={14} aria-hidden="true" />
                {mood.name}
              </div>
            </div>

            <motion.div
              animate={{ rotate: [0, 1.4, 0], y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-8 top-20 hidden w-52 rounded-lg border border-black/10 bg-white/74 p-4 shadow-xl backdrop-blur-md md:block"
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-black uppercase tracking-[0.18em] text-[#777870]">Motion cue</span>
                <Move size={15} aria-hidden="true" />
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/10">
                <motion.div
                  animate={{ x: ["-10%", "84%", "-10%"] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-1/3 rounded-full"
                  style={{ backgroundColor: mood.accent }}
                />
              </div>
            </motion.div>

            {stickers.map((sticker, index) => (
              <motion.div
                key={sticker.text}
                drag
                dragConstraints={constraintsRef}
                dragElastic={0.08}
                dragMomentum
                initial={{ opacity: 0, scale: 0.9, y: 18 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileDrag={{ scale: 1.08, zIndex: 50, rotate: 0 }}
                whileHover={{ y: -4 }}
                style={{ top: sticker.top, left: sticker.left }}
                className={`absolute cursor-grab rounded-lg px-5 py-3 text-sm font-black uppercase tracking-[0.1em] shadow-xl active:cursor-grabbing ${sticker.color}`}
              >
                {sticker.text}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
