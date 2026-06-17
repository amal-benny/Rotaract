import { motion, AnimatePresence } from "motion/react";
import { useEffect } from "react";
import { X } from "lucide-react";
import type { Member } from "@/lib/members";

function AnimatedName({ name }: { name: string }) {
  const letters = name.toUpperCase().split("");
  return (
    <h2 className="font-display text-4xl sm:text-6xl md:text-8xl font-bold text-primary tracking-tight leading-none flex flex-wrap justify-start">
      {letters.map((l, i) => (
        <motion.span
          key={i}
          initial={{ y: 60, opacity: 0, rotate: 6 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ delay: 0.25 + i * 0.05, type: "spring", stiffness: 140, damping: 14 }}
          className="inline-block"
        >
          {l === " " ? "\u00A0" : l}
        </motion.span>
      ))}
    </h2>
  );
}

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  // simple framer counter
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <CountUp to={value} />
      {suffix ?? ""}
    </motion.span>
  );
}

function CountUp({ to }: { to: number }) {
  return (
    <motion.span
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      {to.toLocaleString()}
    </motion.span>
  );
}

export function MemberReveal({
  member,
  onClose,
  onPrev,
  onNext,
}: {
  member: Member;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      key={member.id}
      className="fixed inset-0 z-[80] overflow-y-auto bg-gradient-hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="absolute inset-0 bg-white/60 backdrop-blur-2xl pointer-events-none" />
      {/* spotlight */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)]/20 blur-3xl pointer-events-none"
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2 }}
      />

      {/* Floating Close Button */}
      <button
        onClick={onClose}
        className="fixed top-4 right-4 z-[90] flex h-10 w-10 items-center justify-center rounded-full border border-primary/10 bg-white/80 text-primary shadow-lg backdrop-blur-md hover:bg-primary hover:text-primary-foreground transition cursor-pointer"
        aria-label="Close Profile"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="min-h-screen flex items-center justify-center w-full relative px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1.05fr_1.25fr] lg:items-center lg:gap-12">
          {/* IMAGE */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0, rotate: -2 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-xs sm:max-w-md"
          >
            <div className="absolute -inset-4 sm:-inset-6 rounded-[2rem] bg-gradient-to-br from-[var(--gold)]/40 via-transparent to-primary/30 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] glass p-2 animate-float">
              <div className="relative overflow-hidden rounded-[1.6rem] ring-1 ring-[var(--gold)]/40">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="aspect-[3/4] w-full object-cover"
                  />
                ) : (
                  <div className="aspect-[3/4] w-full bg-gradient-to-br from-primary/10 to-[var(--mint)] flex items-center justify-center font-display text-6xl sm:text-7xl text-primary/30">
                    {member.name.charAt(0)}
                  </div>
                )}
                {/* light sweep */}
                <motion.div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "200%" }}
                  transition={{ duration: 1.8, delay: 0.6, ease: "easeOut" }}
                  style={{ width: "60%" }}
                />
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-4 sm:mt-6 text-center font-heading text-[10px] sm:text-xs tracking-[0.4em] text-primary/70"
            >
              {member.rotaractPosition.toUpperCase()}
            </motion.div>
          </motion.div>

          {/* DETAILS */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="font-heading text-[10px] sm:text-xs tracking-[0.5em] text-gold mb-3 sm:mb-4"
            >
              ROTARACT · MEMBER PROFILE
            </motion.p>

            <AnimatedName name={member.name} />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-3 sm:mt-4 font-display italic text-xl sm:text-2xl text-primary/80"
            >
              {member.designation}
            </motion.p>

            <div className="divider-gold mt-6 sm:mt-8 w-32" />

            {/* businesses */}
            <div className="mt-6 sm:mt-8">
              <p className="font-heading text-[10px] sm:text-xs tracking-[0.3em] text-primary/50 mb-3 sm:mb-4">
                ENTERPRISES
              </p>
              <ul className="space-y-2">
                {member.businesses.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + i * 0.12 }}
                    className="flex items-center gap-3 sm:gap-4 group"
                  >
                    <span className="h-px w-6 sm:w-8 bg-gold transition-all group-hover:w-14" />
                    <span className="font-display text-xl sm:text-2xl text-primary">{b}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* bio */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="mt-6 sm:mt-8 max-w-xl text-sm sm:text-base text-primary/70 leading-relaxed"
            >
              {member.bio}
            </motion.p>

            {/* achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9 }}
              className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {member.achievements.map((a) => (
                <div
                  key={a.label}
                  className="glass rounded-2xl p-3 sm:p-4 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
                >
                  <div className="font-display text-2xl sm:text-3xl text-primary">
                    <Counter value={a.value} suffix={a.suffix} />
                  </div>
                  <div className="mt-1 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-primary/60 font-heading">
                    {a.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* nav */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={onPrev}
                className="rounded-full glass px-4 py-2.5 sm:px-5 sm:py-3 font-heading text-[10px] sm:text-xs tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition cursor-pointer"
              >
                ← PREVIOUS
              </button>
              <button
                onClick={onNext}
                className="rounded-full bg-primary px-4 py-2.5 sm:px-6 sm:py-3 font-heading text-[10px] sm:text-xs tracking-[0.2em] text-primary-foreground hover:bg-primary/90 transition cursor-pointer"
              >
                NEXT MEMBER →
              </button>
              <button
                onClick={onClose}
                className="rounded-full px-4 py-2.5 sm:px-5 sm:py-3 font-heading text-[10px] sm:text-xs tracking-[0.2em] text-primary/60 hover:text-primary transition cursor-pointer"
              >
                ← Back to Directory
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function MemberRevealPortal(props: {
  member: Member | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <AnimatePresence>
      {props.member && (
        <MemberReveal
          member={props.member}
          onClose={props.onClose}
          onPrev={props.onPrev}
          onNext={props.onNext}
        />
      )}
    </AnimatePresence>
  );
}
