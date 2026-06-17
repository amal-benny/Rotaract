import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import type { Member } from "@/lib/members";
import { RotaractLogo } from "./RotaractLogo";

const SLIDE_MS = 5000;

export function PresentationMode({
  members,
  onExit,
}: {
  members: Member[];
  onExit: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const el = document.documentElement;
    el.requestFullscreen?.().catch(() => {});
    return () => {
      document.body.style.overflow = "";
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    setProgress(0);
    const start = Date.now();
    const iv = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / SLIDE_MS);
      setProgress(p);
      if (p >= 1) setIdx((i) => (i + 1) % members.length);
    }, 60);
    return () => clearInterval(iv);
  }, [idx, playing, members.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onExit();
      if (e.key === " ") setPlaying((p) => !p);
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % members.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + members.length) % members.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [members.length, onExit]);

  const m = members[idx];

  return (
    <div className="fixed inset-0 z-[120] bg-gradient-hero overflow-y-auto">
      {/* progress */}
      <div className="absolute left-0 right-0 top-0 z-30 h-1 bg-primary/10">
        <motion.div
          className="h-full bg-[var(--gold)]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={m.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen flex items-center justify-center w-full relative px-4 py-20 sm:px-12 sm:py-28"
        >
          <div className="mx-auto grid w-full max-w-[1500px] gap-8 lg:grid-cols-[1fr_1.4fr] items-center px-4 sm:px-12">
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.9 }}
              className="relative mx-auto w-full max-w-[200px] sm:max-w-xs lg:max-w-md"
            >
              <div className="absolute -inset-4 sm:-inset-8 rounded-[2.5rem] bg-[var(--gold)]/30 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] glass p-2 animate-float">
                <div className="relative overflow-hidden rounded-[1.6rem] ring-1 ring-[var(--gold)]/40">
                  {m.photo ? (
                    <img src={m.photo} alt={m.name} className="aspect-[3/4] w-full object-cover" />
                  ) : (
                    <div className="aspect-[3/4] w-full bg-gradient-to-br from-primary/10 to-[var(--mint)] flex items-center justify-center font-display text-7xl sm:text-8xl lg:text-9xl text-primary/30">
                      {m.name.charAt(0)}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-heading text-[10px] sm:text-sm tracking-[0.4em] sm:tracking-[0.5em] text-gold"
              >
                {String(idx + 1).padStart(2, "0")} / {String(members.length).padStart(2, "0")} · ROTARACT MEMBER
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.8 }}
                className="mt-4 sm:mt-6 font-display text-3xl sm:text-5xl lg:text-9xl font-bold text-primary leading-[1.1] sm:leading-none flex flex-wrap"
              >
                {m.name}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-3 sm:mt-6 font-display italic text-lg sm:text-2xl lg:text-3xl text-primary/80"
              >
                {m.designation} · {m.rotaractPosition}
              </motion.p>
              <div className="divider-gold mt-6 sm:mt-10 w-32 sm:w-40" />
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 1 } } }}
                className="mt-6 sm:mt-8 space-y-2 sm:space-y-3"
              >
                {m.businesses.map((b) => (
                  <motion.li
                    key={b}
                    variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0 } }}
                    className="flex items-center gap-3 sm:gap-5"
                  >
                    <span className="h-px w-6 sm:w-12 bg-gold" />
                    <span className="font-display text-lg sm:text-2xl lg:text-3xl text-primary">{b}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* logo + controls */}
      <div className="absolute left-4 top-4 sm:left-8 sm:top-8 flex items-center gap-2 sm:gap-3 z-30 pointer-events-none">
        <RotaractLogo className="h-8 w-8 sm:h-12 sm:w-12" />
        <div>
          <div className="font-heading text-[8px] sm:text-[10px] tracking-[0.3em] text-primary/60">ROTARACT</div>
          <div className="font-display text-[10px] sm:text-sm text-primary">Member Showcase 2025</div>
        </div>
      </div>

      <div className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 sm:gap-2 rounded-full glass px-3 py-1.5 sm:px-4 sm:py-2 shadow-2xl w-[90%] max-w-sm sm:w-auto justify-center">
        <button
          onClick={() => setIdx((i) => (i - 1 + members.length) % members.length)}
          className="rounded-full p-1.5 sm:p-2 text-primary hover:bg-primary/10 transition cursor-pointer text-sm sm:text-base"
          aria-label="Previous"
        >
          ⏮
        </button>
        <button
          onClick={() => setPlaying((p) => !p)}
          className="rounded-full bg-primary p-2 sm:p-3 text-primary-foreground hover:bg-primary/90 transition cursor-pointer text-sm sm:text-base"
          aria-label="Play/Pause"
        >
          {playing ? "❚❚" : "▶"}
        </button>
        <button
          onClick={() => setIdx((i) => (i + 1) % members.length)}
          className="rounded-full p-1.5 sm:p-2 text-primary hover:bg-primary/10 transition cursor-pointer text-sm sm:text-base"
          aria-label="Next"
        >
          ⏭
        </button>
        <span className="mx-1 sm:mx-2 h-5 w-px bg-primary/20" />
        <button
          onClick={() => setIdx(0)}
          className="rounded-full px-2 py-1 text-[10px] sm:text-xs tracking-[0.2em] text-primary hover:bg-primary/10 transition cursor-pointer"
        >
          RESTART
        </button>
        <button
          onClick={onExit}
          className="rounded-full px-2 py-1 text-[10px] sm:text-xs tracking-[0.2em] text-primary hover:bg-primary/10 transition cursor-pointer"
        >
          EXIT
        </button>
      </div>
    </div>
  );
}
