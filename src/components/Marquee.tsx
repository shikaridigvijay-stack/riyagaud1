"use client";

import { motion } from "framer-motion";

export default function Marquee() {
  const words = [
    "Graphic Design",
    "Visual Identity",
    "Social Media Creatives",
    "Logo Design",
    "Poster Systems",
    "Marketing Ads",
    "Image Retouching",
    "Print Collateral",
  ];

  return (
    <section className="relative z-20 overflow-hidden border-y border-white/10 bg-[#141414] py-4 text-white">
      <div className="ticker-mask">
        <motion.div
          className="flex w-max gap-10 whitespace-nowrap pr-10"
          animate={{ x: [0, "-50%"] }}
          transition={{ ease: "linear", duration: 28, repeat: Infinity }}
        >
          {[...words, ...words, ...words].map((word, index) => (
            <div key={`${word}-${index}`} className="flex items-center gap-10">
              <span className="text-sm font-black uppercase tracking-[0.18em] text-white/90 md:text-base">
                {word}
              </span>
              <span className="h-2 w-8 rounded-full bg-[linear-gradient(90deg,#bd9b57,#315f9f,#b95b45)]" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
