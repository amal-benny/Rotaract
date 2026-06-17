import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { RotaractLogo } from "./RotaractLogo";

const scenes = [
  { kind: "intro" as const, duration: 4500 },
  { kind: "quote1" as const, duration: 3200 },
  { kind: "quote2" as const, duration: 3200 },
];

export function CinematicLoader({ onEnter }: { onEnter: () => void }) {
  const [scene, setScene] = useState(0);
  const [particles] = useState(() =>
    Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      d: 0.6 + Math.random() * 1.2,
    })),
  );

  useEffect(() => {
    const t = setTimeout(() => {
      if (scene < scenes.length - 1) {
        setScene((s) => s + 1);
      } else {
        onEnter();
      }
    }, scenes[scene].duration);
    return () => clearTimeout(t);
  }, [scene, onEnter]);

  const current = scenes[scene].kind;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-hero overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* particles */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute h-1 w-1 rounded-full bg-[var(--gold)]"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: scene === 0 ? [0, 0.9, 0.4] : 0,
              scale: scene === 0 ? [0, 1.4, 1] : 0,
              x: scene === 0 ? [0, (50 - p.x) * 6] : 0,
              y: scene === 0 ? [0, (50 - p.y) * 6] : 0,
            }}
            transition={{ duration: 2, delay: p.d * 0.4, ease: "easeOut" }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {current === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20, filter: "blur(5px)" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            {/* Logo area with pulsing glow */}
            <div className="relative inline-block mb-8 animate-float">
              <div className="absolute inset-0 -m-16 rounded-full bg-[var(--gold)]/20 blur-3xl animate-pulse-glow" />
              <RotaractLogo className="relative h-32 w-32 sm:h-36 sm:w-36 drop-shadow-2xl" />
            </div>

            {/* Title block */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-display text-5xl md:text-7xl font-bold text-primary tracking-tight leading-none"
            >
              ROTARACT
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="divider-gold mt-4 w-48 mx-auto"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-3 font-heading text-[10px] sm:text-xs tracking-[0.5em] text-primary/70"
            >
              CLUB
            </motion.p>
          </motion.div>
        )}

        {(current === "quote1" || current === "quote2") && (
          <motion.p
            key={current}
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.9 }}
            className="font-display text-3xl md:text-5xl italic text-primary text-center px-8 max-w-3xl"
          >
            {current === "quote1"
              ? "“Service Through Fellowship”"
              : "“Meet The Leaders Behind The Change”"}
          </motion.p>
        )}


      </AnimatePresence>
    </motion.div>
  );
}
