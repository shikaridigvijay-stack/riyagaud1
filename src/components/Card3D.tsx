"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Card3D({ children }: { children: React.ReactNode }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const lift = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 25, mass: 0.8 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);
  const liftSpring = useSpring(lift, springConfig);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  const translateZ = useTransform(liftSpring, [0, 1], ["0px", "30px"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareOpacity = useTransform(liftSpring, [0, 1], [0, 0.16]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.86) 0%, transparent 58%)`
  );

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div className="h-full w-full [perspective:1200px]">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => lift.set(1)}
        onMouseLeave={() => {
          lift.set(0);
          x.set(0);
          y.set(0);
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full cursor-pointer will-change-transform"
      >
        <motion.div
          style={{
            translateZ,
            transformStyle: "preserve-3d",
          }}
          className="relative h-full w-full"
        >
          {children}
          <motion.div
            style={{
              background: glareBackground,
              opacity: glareOpacity,
              transform: "translateZ(1px)",
            }}
            className="pointer-events-none absolute inset-0 z-30 rounded-lg mix-blend-overlay will-change-transform"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
