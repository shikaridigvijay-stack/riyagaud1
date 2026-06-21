"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Home, Layers3, Mail, UserRound } from "lucide-react";
import { STUDIO_IDENTITY } from "@/data/PortfolioData";

const navItems = [
  { name: "Home", path: "/", Icon: Home },
  { name: "About", path: "/about", Icon: UserRound },
  { name: "Works", path: "/work", Icon: Layers3 },
  { name: "Contact", path: "/contact", Icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      animate={{
        paddingTop: scrolled ? 10 : 18,
        paddingBottom: scrolled ? 10 : 18,
        backgroundColor: scrolled ? "rgba(246, 242, 233, 0.84)" : "rgba(246, 242, 233, 0.58)",
      }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 top-0 z-50 flex w-full items-center justify-between border-b border-black/10 px-4 backdrop-blur-xl md:px-10"
    >
      <Link href="/" className="group flex items-center gap-3" aria-label="Go to home page">
        <span className="grid size-9 place-items-center rounded-lg bg-[#141414] text-xs font-black text-white shadow-lg shadow-black/15 transition-transform duration-300 group-hover:rotate-3">
          XN
        </span>
        <span className="hidden flex-col leading-none sm:flex">
          <span className="text-xs font-black uppercase text-[#141414]">{STUDIO_IDENTITY.studioName}</span>
          <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#686861]">
            {STUDIO_IDENTITY.name}
          </span>
        </span>
      </Link>

      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-2 rounded-lg border border-black/10 bg-white/58 px-3 py-2 text-[9px] font-black uppercase tracking-[0.16em] text-[#555650] backdrop-blur-md lg:inline-flex">
          <span className="size-2 rounded-full bg-[#607856]" />
          {STUDIO_IDENTITY.availability}
        </span>

        <nav
          className="glass-surface flex items-center gap-1 rounded-lg p-1"
          onMouseLeave={() => setHoveredPath(null)}
          aria-label="Primary navigation"
        >
          {navItems.map(({ name, path, Icon }) => {
            const isActive = pathname === path || (path !== "/" && pathname?.startsWith(path));

            return (
              <Link
                key={path}
                href={path}
                aria-label={name}
                className={`relative z-10 inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-[11px] font-black uppercase tracking-[0.08em] transition-colors md:px-3.5 ${
                  isActive ? "text-white" : "text-[#686861] hover:text-[#141414]"
                }`}
                onMouseEnter={() => setHoveredPath(path)}
              >
                <Icon size={15} strokeWidth={2.4} aria-hidden="true" />
                <span className="hidden sm:inline">{name}</span>

                <AnimatePresence>
                  {hoveredPath === path && !isActive && (
                    <motion.span
                      layoutId="navbar-hover"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[#fffdf8]"
                    />
                  )}
                </AnimatePresence>

                {isActive && (
                  <motion.span
                    layoutId="navbar-active"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-[#141414]"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
}
