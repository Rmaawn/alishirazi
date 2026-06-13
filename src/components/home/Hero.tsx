"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Sculpture } from "@/components/ui/Sculpture";

export function Hero() {
  const t = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Mouse-driven depth
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });

  // Scroll-driven parallax
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yForm = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  function onMove(e: React.MouseEvent) {
    if (reduce) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    mx.set((e.clientX / w - 0.5) * 28);
    my.set((e.clientY / h - 0.5) * 18);
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative grain flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* sculptural centerpiece */}
      <motion.div
        style={reduce ? undefined : { x: px, y: py }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <motion.div style={reduce ? undefined : { y: yForm, opacity }} className="h-[78vh] w-[42vw] min-w-[300px]">
          <Sculpture tone="stone" seed={2} pedestal={false} className="h-full w-full rounded-[2rem]" />
        </motion.div>
      </motion.div>

      {/* vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_40%,transparent_40%,rgba(14,14,13,0.85)_100%)]" />

      <div className="container-art relative z-10 w-full">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="eyebrow"
        >
          {t("home.manifestoEyebrow")}
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35 }}
          className="font-display mt-5 max-w-4xl text-balance text-[clamp(2.6rem,7vw,7rem)] leading-[1.02] text-stone"
        >
          {t("brand.name")}
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55 }}
          className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-warm md:text-lg"
        >
          {t("home.manifesto")}
        </motion.p>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute inset-x-0 bottom-8 flex justify-center"
      >
        <span className="flex flex-col items-center gap-3 text-[0.7rem] uppercase tracking-[0.3em] text-warm">
          {t("common.scroll")}
          <motion.span
            animate={reduce ? undefined : { y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="h-10 w-px bg-gradient-to-b from-bronze to-transparent"
          />
        </span>
      </motion.div>
    </section>
  );
}
