import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Search, Target, Sparkles, Milestone, Heart, Star, Award, Trophy, TrendingUp, Rocket } from "lucide-react";
import { members } from "@/lib/members";
import { CinematicLoader } from "@/components/CinematicLoader";
import { MemberConstellation } from "@/components/MemberConstellation";
import { MemberRevealPortal } from "@/components/MemberReveal";
import { PresentationMode } from "@/components/PresentationMode";
import { RotaractLogo } from "@/components/RotaractLogo";
import type { Member } from "@/lib/members";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rotaract Club · Member Showcase 2025" },
      {
        name: "description",
        content:
          "A cinematic projector-ready showcase introducing the visionaries, leaders and changemakers behind the Rotaract Club.",
      },
      { property: "og:title", content: "Rotaract Club · Member Showcase 2025" },
      {
        property: "og:description",
        content:
          "Meet the leaders behind the change — a premium cinematic experience built for projector screens.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [entered, setEntered] = useState(false);
  const [active, setActive] = useState<Member | null>(null);
  const [presenting, setPresenting] = useState(false);

  const goNext = () => {
    if (!active) return;
    const i = members.findIndex((m) => m.id === active.id);
    setActive(members[(i + 1) % members.length]);
  };
  const goPrev = () => {
    if (!active) return;
    const i = members.findIndex((m) => m.id === active.id);
    setActive(members[(i - 1 + members.length) % members.length]);
  };

  if (presenting)
    return <PresentationMode members={members} onExit={() => setPresenting(false)} />;

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Nav onPresent={() => setPresenting(true)} />
      <Hero onExplore={() => document.getElementById("members")?.scrollIntoView({ behavior: "smooth" })} onPresent={() => setPresenting(true)} />
      <MembersSection onSelect={setActive} onPresent={() => setPresenting(true)} />
      <ClubOverview />
      <Journey />
      <Achievements />
      <Testimonials />
      <Contact />
      <Footer />
      <MemberRevealPortal
        member={active}
        onClose={() => setActive(null)}
        onNext={goNext}
        onPrev={goPrev}
      />
      <AnimatePresence>
        {!entered && (
          <CinematicLoader onEnter={() => setEntered(true)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Nav({ onPresent }: { onPresent: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-primary/5 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <RotaractLogo className="h-8 w-8 sm:h-10 sm:w-10" />
          <div>
            <div className="font-heading text-[8px] sm:text-[10px] tracking-[0.35em] text-primary/60">
              ROTARACT CLUB
            </div>
            <div className="font-display text-xs sm:text-base text-primary">Member Showcase 2025</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-heading text-xs tracking-[0.25em] text-primary/70">
          <a href="#members" className="hover:text-primary transition">MEMBERS</a>
          <a href="#about" className="hover:text-primary transition">CLUB</a>
          <a href="#journey" className="hover:text-primary transition">JOURNEY</a>
          <a href="#contact" className="hover:text-primary transition">CONTACT</a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={onPresent}
            className="rounded-full bg-primary px-3 py-1.5 sm:px-5 sm:py-2.5 font-heading text-[9px] sm:text-[11px] tracking-[0.25em] text-primary-foreground hover:bg-primary/90 transition whitespace-nowrap"
          >
            ▶ PRESENT
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/10 bg-white/50 text-primary md:hidden hover:bg-white transition"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-primary/5 bg-white/95 backdrop-blur-xl md:hidden overflow-hidden"
          >
            <nav className="flex flex-col gap-4 px-6 py-6 font-heading text-xs tracking-[0.25em] text-primary/70">
              <a
                href="#members"
                onClick={() => setIsOpen(false)}
                className="hover:text-primary transition py-2 border-b border-primary/5"
              >
                MEMBERS
              </a>
              <a
                href="#about"
                onClick={() => setIsOpen(false)}
                className="hover:text-primary transition py-2 border-b border-primary/5"
              >
                CLUB
              </a>
              <a
                href="#journey"
                onClick={() => setIsOpen(false)}
                className="hover:text-primary transition py-2 border-b border-primary/5"
              >
                JOURNEY
              </a>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="hover:text-primary transition py-2"
              >
                CONTACT
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero({ onExplore, onPresent }: { onExplore: () => void; onPresent: () => void }) {
  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-80px)] flex items-start justify-center pt-4 sm:pt-6 md:pt-8 lg:pt-10">
      {/* Subtle dotted background pattern */}
      <div
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(var(--color-primary) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating blurred ambient shapes */}
      <motion.div
        className="absolute -top-32 -left-32 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] rounded-full bg-[var(--mint)]/60 blur-3xl z-0"
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 -right-40 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] rounded-full bg-[var(--gold)]/20 blur-3xl z-0"
        animate={{ y: [0, -30, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Statistic Badges (Desktop/Tablet) */}
      <div className="absolute inset-0 pointer-events-none z-10 hidden md:block max-w-7xl mx-auto">
        {/* Left Floating Badge */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0, y: [0, -12, 0] }}
          transition={{
            x: { duration: 1, ease: "easeOut" },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute left-6 lg:left-12 top-[35%] glass px-4 py-3 rounded-2xl border border-primary/5 flex items-center gap-3 shadow-md"
        >
          <div className="w-8 h-8 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <div className="font-display font-bold text-primary text-sm leading-none">40+ Active</div>
            <div className="font-heading text-[8px] tracking-wider text-primary/50 uppercase mt-1">Social Projects</div>
          </div>
        </motion.div>

        {/* Right Floating Badge */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0, y: [0, 12, 0] }}
          transition={{
            x: { duration: 1, ease: "easeOut" },
            y: { duration: 6, delay: 1, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute right-6 lg:right-12 top-[55%] glass px-4 py-3 rounded-2xl border border-primary/5 flex items-center gap-3 shadow-md"
        >
          <div className="w-8 h-8 rounded-xl bg-mint/40 flex items-center justify-center text-primary">
            <Heart className="w-4 h-4" />
          </div>
          <div>
            <div className="font-display font-bold text-primary text-sm leading-none">25K+ Volunteer</div>
            <div className="font-heading text-[8px] tracking-wider text-primary/50 uppercase mt-1">Hours Logged</div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-0 sm:px-6 sm:pb-20 text-center">
        <div>
          {/* Rotary Brand Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 backdrop-blur-md text-gold text-[9px] tracking-[0.25em] font-heading font-semibold uppercase shadow-sm shadow-gold/5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              ROTARY INTERNATIONAL
            </span>
          </motion.div>

          {/* Logo animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-6 sm:mb-8 animate-float"
          >
            <RotaractLogo className="mx-auto h-20 w-20 sm:h-28 sm:w-28 drop-shadow-2xl" />
          </motion.div>

          {/* Sub-tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-heading text-[10px] sm:text-xs tracking-[0.4em] sm:tracking-[0.6em] text-gold"
          >
            SERVICE · FELLOWSHIP · LEADERSHIP
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.9 }}
            className="mt-4 sm:mt-6 font-display text-4xl sm:text-6xl md:text-8xl font-bold leading-[1.1] sm:leading-[0.95] text-primary"
          >
            ROTARACT CLUB
            <span className="block mt-2 sm:mt-3 text-lg sm:text-3xl md:text-5xl font-medium italic text-primary/80">
              Member Showcase <span className="shimmer-text">2025</span>
            </span>
          </motion.h1>

          {/* Tagline Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mx-auto mt-6 sm:mt-8 max-w-2xl text-sm sm:text-lg text-primary/70 px-2 sm:px-0"
          >
            Introducing the visionaries, leaders, professionals and changemakers behind our
            club — a cinematic introduction designed for the stage.
          </motion.p>

          {/* Interactive Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto"
          >
            <button
              onClick={onExplore}
              className="w-full sm:w-auto rounded-full bg-primary px-6 py-3.5 sm:px-8 sm:py-4 font-heading text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-foreground shadow-xl shadow-primary/20 hover:scale-[1.03] hover:bg-primary/95 transition duration-300 cursor-pointer"
            >
              EXPLORE MEMBERS
            </button>
            <button
              onClick={onPresent}
              className="w-full sm:w-auto rounded-full glass px-6 py-3.5 sm:px-8 sm:py-4 font-heading text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.3em] text-primary hover:bg-primary hover:text-primary-foreground transition duration-300 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>▶</span> START PRESENTATION MODE
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MembersSection({
  onSelect,
  onPresent,
}: {
  onSelect: (m: Member) => void;
  onPresent: () => void;
}) {
  const [search, setSearch] = useState("");

  const filteredMembers = members.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.rotaractPosition.toLowerCase().includes(search.toLowerCase()) ||
    m.designation.toLowerCase().includes(search.toLowerCase())
  );

  // Construct marquee members list:
  // 1. Ensure we have enough items to fill the viewport width before doubling
  // 2. Double the final array so that shifting it by -50% creates a seamless, infinite loop
  let marqueeMembers: Member[] = [];
  if (filteredMembers.length > 0) {
    marqueeMembers = [...filteredMembers];
    const minItemsNeeded = 8;
    while (marqueeMembers.length < minItemsNeeded) {
      marqueeMembers = [...marqueeMembers, ...filteredMembers];
    }
    marqueeMembers = [...marqueeMembers, ...marqueeMembers];
  }

  return (
    <section id="members" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-6">
        <div>
          <p className="font-heading text-xs tracking-[0.5em] text-gold">DIRECTORY</p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl md:text-6xl font-bold text-primary">
            Meet the Members
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-primary/70">
            Hover to pause and select any member to view their cinematic profile.
          </p>
        </div>

        {/* Search and Presentation controls */}
        <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px] sm:min-w-[280px]">
            <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-primary/40" />
            </span>
            <input
              type="text"
              placeholder="Search members, roles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-primary/10 bg-white/60 pl-11 pr-4 py-2.5 text-sm text-primary placeholder-primary/40 focus:border-[var(--gold)] focus:outline-none backdrop-blur-md transition shadow-sm focus:shadow-md focus:bg-white"
            />
          </div>

          <button
            onClick={onPresent}
            className="rounded-full bg-primary px-5 py-2.5 sm:px-6 sm:py-3 font-heading text-[10px] sm:text-[11px] tracking-[0.3em] text-primary-foreground hover:bg-primary/90 transition shadow-md whitespace-nowrap cursor-pointer hover:scale-[1.02] duration-200"
          >
            ▶ AUTO PRESENTATION
          </button>
        </div>
      </div>

      {/* Infinite Scrolling Marquee View */}
      {filteredMembers.length > 0 ? (
        <div className="w-full overflow-hidden px-1">
          <div className="animate-marquee flex gap-6 py-4">
            {marqueeMembers.map((m, index) => (
              <div
                key={`${m.id}-${index}`}
                className="w-[280px] sm:w-[320px] shrink-0"
              >
                <motion.button
                  onClick={() => onSelect(m)}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex flex-col rounded-3xl glass p-4 text-left w-full border border-primary/5 hover:border-[var(--gold)]/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Photo Frame */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 to-[var(--mint)]/20 mb-4 ring-1 ring-primary/5 group-hover:ring-[var(--gold)]/30 transition-colors">
                    {m.photo ? (
                      <img
                        src={m.photo}
                        alt={m.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center font-display text-5xl text-primary/20 font-bold bg-gradient-to-tr from-primary/5 to-white/20 select-none">
                        {m.name.charAt(0)}
                      </div>
                    )}
                    {/* Light sweep overlay */}
                    <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>

                  {/* Text Info */}
                  <div className="flex-1 min-w-0 px-1">
                    <p className="text-[9px] tracking-[0.2em] text-gold font-heading uppercase font-semibold">
                      {m.rotaractPosition}
                    </p>
                    <h3 className="font-display text-xl font-bold text-primary mt-1 truncate group-hover:text-gold transition-colors">
                      {m.name}
                    </h3>
                    <p className="text-xs text-primary/60 truncate mt-1 leading-relaxed">
                      {m.designation}
                    </p>
                  </div>

                  {/* View Profile arrow */}
                  <div className="mt-4 pt-3 border-t border-primary/5 flex items-center justify-between text-[10px] tracking-widest text-primary/40 group-hover:text-[var(--gold)] transition-colors font-heading font-semibold w-full">
                    <span>VIEW PROFILE</span>
                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </motion.button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-16 glass rounded-3xl">
          <p className="text-base text-primary/60 font-heading">No members found matching "{search}"</p>
        </div>
      )}
    </section>
  );
}

function ClubOverview() {
  const blocks = [
    {
      title: "Mission",
      body: "To unite young professionals in service, fellowship and leadership — building communities that thrive.",
      icon: Target,
    },
    {
      title: "Vision",
      body: "A society where every changemaker has a stage, every leader has a team, and every act of service compounds.",
      icon: Sparkles,
    },
    {
      title: "Objectives",
      body: "Develop leadership, advance ethical business, serve our communities, and build international understanding.",
      icon: Milestone,
    },
    {
      title: "Core Values",
      body: "Service. Fellowship. Diversity. Integrity. Leadership.",
      icon: Heart,
    },
  ];

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 overflow-hidden">
      {/* Background radial highlight */}
      <span className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--mint)]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="grid gap-12 lg:grid-cols-12 items-start relative z-10">
        {/* Left Column (Sticky Intro) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <p className="font-heading text-xs tracking-[0.5em] text-gold uppercase">THE CLUB</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-primary leading-tight">
            Our Story, In Four Pillars
          </h2>
          <div className="w-16 h-1 bg-[var(--gold)] rounded-full" />
          <p className="text-sm sm:text-base text-primary/70 leading-relaxed max-w-md">
            For years, our club has stood as a beacon of young leadership and service. These four core pillars form the foundation of every initiative we launch, every project we sponsor, and every partnership we build.
          </p>

          {/* Animated circular emblem */}
          <div className="hidden lg:flex items-center gap-6 pt-6">
            <div className="relative w-28 h-28 flex items-center justify-center">
              {/* Rotating circular SVG text */}
              <svg viewBox="0 0 100 100" className="w-full h-full opacity-60" style={{ animation: "spin 25s linear infinite" }}>
                <path
                  id="circlePath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text className="font-heading text-[7px] uppercase fill-primary font-semibold tracking-[0.22em]">
                  <textPath href="#circlePath" startOffset="0%">
                    Service Above Self • Fellowship Through Action •
                  </textPath>
                </text>
              </svg>

              {/* Pinned center logo */}
              <div className="absolute w-12 h-12 rounded-full bg-white/80 backdrop-blur-md border border-primary/5 shadow-md flex items-center justify-center">
                <RotaractLogo className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="font-heading text-[10px] tracking-[0.2em] text-primary/50 leading-relaxed">
              ESTABLISHED 2018<br />
              <span className="text-gold font-semibold">DISTRICT 3201</span>
            </div>
          </div>
        </div>

        {/* Right Column (Pillar Cards) */}
        <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
          {blocks.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative overflow-hidden rounded-3xl glass p-6 sm:p-8 hover:-translate-y-1.5 transition-all duration-300 border border-primary/5 hover:border-[var(--gold)]/30 hover:shadow-xl hover:shadow-[var(--gold)]/5 flex flex-col justify-between min-h-[220px]"
              >
                {/* Floating Translucent Outline Number */}
                <div className="absolute top-4 right-6 text-6xl sm:text-7xl font-bold font-display select-none text-stroke-gold opacity-15 transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">
                  0{i + 1}
                </div>

                <div>
                  {/* Icon Badge */}
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/5 to-[var(--mint)]/20 border border-primary/5 group-hover:border-[var(--gold)]/30 flex items-center justify-center text-primary group-hover:text-gold transition-colors duration-300">
                    <Icon className="w-6 h-6 stroke-[1.5]" />
                  </div>

                  <h3 className="mt-6 font-display text-2xl text-primary font-bold group-hover:text-gold transition-colors duration-300">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-primary/70 leading-relaxed">
                    {b.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const steps = [
    {
      year: "2018",
      title: "Charter Granted",
      body: "Twenty founding members took an oath of service, launching the Rotaract Club to drive local change.",
      icon: Award,
    },
    {
      year: "2020",
      title: "Community First",
      body: "Pivoted entirely to community relief and emergency supply operations during the global pandemic.",
      icon: Heart,
    },
    {
      year: "2022",
      title: "Regional Recognition",
      body: "Awarded 'Best New Club' in District 3201 for outstanding project impact and membership retention.",
      icon: Trophy,
    },
    {
      year: "2024",
      title: "Scaling Impact",
      body: "Crossed 25,000 combined volunteer hours across 40 active healthcare, education, and civic projects.",
      icon: TrendingUp,
    },
    {
      year: "2025",
      title: "New Stage",
      body: "A new generation of young leaders steps forward, presenting a cinematic showcase of our values.",
      icon: Rocket,
    },
  ];

  return (
    <section id="journey" className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      {/* Background glow highlights */}
      <span className="absolute left-1/3 top-1/4 w-72 h-72 bg-[var(--mint)]/10 rounded-full blur-3xl pointer-events-none" />
      <span className="absolute right-1/4 bottom-1/4 w-80 h-80 bg-[var(--gold)]/5 rounded-full blur-3xl pointer-events-none" />

      <p className="font-heading text-xs tracking-[0.5em] text-gold text-center">TIMELINE</p>
      <h2 className="mt-3 text-center font-display text-3xl sm:text-5xl md:text-6xl font-bold text-primary">
        A Journey of Service
      </h2>

      <div className="relative mt-12 sm:mt-20 pl-10 sm:pl-16">
        {/* Spine Line */}
        <div className="absolute left-4 sm:left-[23px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[var(--gold)]/40 to-transparent" />

        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative mb-8 sm:mb-10 group"
            >
              {/* Pulsing indicator node */}
              <span className="absolute left-[-33px] sm:left-[-50px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-white border border-[var(--gold)]/30 shadow-sm z-10 transition-transform duration-300 group-hover:scale-125 group-hover:border-[var(--gold)]">
                <span className="h-2 w-2 rounded-full bg-[var(--gold)] group-hover:animate-pulse" />
              </span>

              {/* Shifting glass card */}
              <motion.div
                whileHover={{ x: 8 }}
                transition={{ duration: 0.2 }}
                className="glass rounded-3xl p-5 sm:p-6 border border-primary/5 hover:border-[var(--gold)]/20 hover:shadow-lg hover:shadow-primary/5 transition-colors duration-300"
              >
                <div className="flex items-start gap-4">
                  {/* Icon Badge */}
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary/5 to-[var(--mint)]/20 border border-primary/5 group-hover:border-[var(--gold)]/30 flex items-center justify-center text-primary group-hover:text-gold transition-colors duration-300 shrink-0">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>

                  <div>
                    {/* Year badge */}
                    <div className="font-heading text-[10px] sm:text-xs tracking-[0.4em] text-gold uppercase font-semibold">
                      {s.year}
                    </div>
                    {/* Title */}
                    <h3 className="mt-1 font-display text-xl sm:text-2xl text-primary font-bold group-hover:text-gold transition-colors duration-300">
                      {s.title}
                    </h3>
                    {/* Paragraph */}
                    <p className="mt-2 text-sm sm:text-base text-primary/70 leading-relaxed">
                      {s.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function Achievements() {
  const stats = [
    { v: 120, s: "+", label: "Members" },
    { v: 240, s: "+", label: "Events Conducted" },
    { v: 65, s: "", label: "Social Projects" },
    { v: 25000, s: "+", label: "Volunteer Hours" },
    { v: 18, s: "", label: "Awards Won" },
  ];
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="rounded-3xl bg-primary p-6 sm:p-12 md:p-16 text-primary-foreground overflow-hidden relative">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[var(--gold)]/30 blur-3xl" />
          <p className="font-heading text-xs tracking-[0.5em] text-gold">BY THE NUMBERS</p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl md:text-6xl font-bold">A Track Record That Speaks.</h2>
          <div className="mt-8 sm:mt-12 grid gap-6 sm:gap-8 grid-cols-2 md:grid-cols-5">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="last:col-span-2 last:md:col-span-1 last:flex last:flex-col last:items-center last:text-center md:last:block md:last:text-left"
              >
                <div className="font-display text-4xl sm:text-5xl text-gold">
                  {s.v.toLocaleString()}{s.s}
                </div>
                <div className="mt-2 font-heading text-[10px] tracking-[0.3em] uppercase text-white/70">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote: "The most professionally run club in our district — and the warmest. They set a benchmark for fellowship.",
      author: "Gov. Suresh Babu",
      role: "District Governor 3201",
      category: "District Leadership",
      initials: "SB",
      color: "from-[var(--gold)]/20 to-[var(--mint)]/20",
    },
    {
      quote: "Rotaract changed how I lead my business and my community. The network is outstanding and genuine.",
      author: "Pooja Hegde",
      role: "Charter Member & Founder",
      category: "Career & Business",
      initials: "PH",
      color: "from-primary/10 to-[var(--gold)]/10",
    },
    {
      quote: "Every event feels like a stage — and every member is the star. Their energy is contagious.",
      author: "Dr. Anand Krishnan",
      role: "Visiting Rotarian & Advisor",
      category: "Rotary Fellowship",
      initials: "AK",
      color: "from-[var(--mint)]/30 to-primary/5",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 relative overflow-hidden">
      {/* Background blur highlight */}
      <span className="absolute right-1/4 bottom-0 w-80 h-80 bg-[var(--gold)]/10 rounded-full blur-3xl pointer-events-none" />

      <p className="font-heading text-xs tracking-[0.5em] text-gold text-center">VOICES</p>
      <h2 className="mt-3 text-center font-display text-3xl sm:text-5xl md:text-6xl font-bold text-primary">In Their Words</h2>

      <div className="mt-10 sm:mt-14 grid gap-6 md:grid-cols-3 relative z-10">
        {testimonials.map((t, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="group relative overflow-hidden rounded-3xl glass p-6 sm:p-8 hover:-translate-y-1.5 transition-all duration-300 border border-primary/5 hover:border-[var(--gold)]/30 hover:shadow-xl hover:shadow-[var(--gold)]/5 flex flex-col justify-between"
          >
            {/* Huge translucent background quote mark */}
            <div className="absolute -top-6 -right-4 text-9xl font-display font-bold select-none text-stroke-gold opacity-10 transition-transform duration-500 group-hover:scale-110 group-hover:translate-x-1 group-hover:-translate-y-1">
              ”
            </div>

            <div>
              {/* Category Badge & Star Rating */}
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="px-3 py-1 rounded-full bg-primary/5 text-primary text-[9px] tracking-wider font-heading uppercase font-semibold">
                  {t.category}
                </span>
                <div className="flex items-center gap-0.5 text-gold">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-gold stroke-[1.5]" />
                  ))}
                </div>
              </div>

              {/* Quote text */}
              <blockquote className="font-display text-lg sm:text-xl italic text-primary leading-relaxed relative z-10">
                “{t.quote}”
              </blockquote>
            </div>

            {/* Author Footer */}
            <div className="mt-8 pt-6 border-t border-primary/5 flex items-center gap-4 relative z-10">
              {/* Avatar Initial Circle */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${t.color} border border-primary/5 flex items-center justify-center font-heading text-xs font-bold text-primary group-hover:border-[var(--gold)]/30 transition-colors duration-300`}>
                {t.initials}
              </div>

              {/* Author name & title */}
              <div>
                <figcaption className="font-display font-bold text-primary text-base leading-snug group-hover:text-gold transition-colors duration-300">
                  {t.author}
                </figcaption>
                <p className="font-heading text-[10px] tracking-[0.05em] text-primary/60 mt-0.5 uppercase">
                  {t.role}
                </p>
              </div>
            </div>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 items-start">
        <div>
          <p className="font-heading text-xs tracking-[0.5em] text-gold">CONNECT</p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl md:text-6xl font-bold text-primary">Join the Movement.</h2>
          <p className="mt-4 max-w-md text-sm sm:text-base text-primary/70">
            Reach out to become a member, sponsor a project, or host the next gathering.
          </p>
          <div className="mt-6 sm:mt-8 space-y-3 font-heading text-xs sm:text-sm text-primary/80">
            <div><span className="text-gold mr-3">·</span> hello@rotaractclub.example</div>
            <div><span className="text-gold mr-3">·</span> +91 98765 43210</div>
            <div><span className="text-gold mr-3">·</span> Club House, Kerala, India</div>
          </div>
        </div>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="glass rounded-3xl p-6 sm:p-8 space-y-4"
        >
          {["Name", "Email", "Message"].map((f) => (
            <div key={f}>
              <label className="block font-heading text-[10px] tracking-[0.3em] text-primary/60 mb-2">
                {f.toUpperCase()}
              </label>
              {f === "Message" ? (
                <textarea
                  rows={4}
                  className="w-full rounded-xl border border-primary/15 bg-white/60 px-4 py-3 text-sm text-primary focus:border-[var(--gold)] focus:outline-none transition"
                />
              ) : (
                <input
                  className="w-full rounded-xl border border-primary/15 bg-white/60 px-4 py-3 text-sm text-primary focus:border-[var(--gold)] focus:outline-none transition"
                />
              )}
            </div>
          ))}
          <button className="rounded-full bg-primary px-6 py-2.5 sm:px-8 sm:py-3 font-heading text-[11px] sm:text-xs tracking-[0.3em] text-primary-foreground hover:bg-primary/90 transition cursor-pointer">
            SEND MESSAGE
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <RotaractLogo className="h-10 w-10 sm:h-12 sm:w-12" />
              <div>
                <div className="font-heading text-[8px] sm:text-[10px] tracking-[0.35em] text-primary/60">ROTARACT</div>
                <div className="font-display text-base sm:text-lg text-primary">Member Showcase</div>
              </div>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-primary/60 leading-relaxed">
              Service Through Fellowship. A cinematic experience built for the stage,
              celebrating the people behind our club.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12 font-heading text-[11px] sm:text-xs tracking-[0.2em] text-primary/70">
            <div>
              <div className="text-gold mb-3 text-[9px] sm:text-[10px] tracking-[0.4em]">EXPLORE</div>
              <ul className="space-y-2">
                <li><a href="#members" className="hover:text-primary">Members</a></li>
                <li><a href="#about" className="hover:text-primary">Club</a></li>
                <li><a href="#journey" className="hover:text-primary">Journey</a></li>
                <li><a href="#contact" className="hover:text-primary">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="text-gold mb-3 text-[9px] sm:text-[10px] tracking-[0.4em]">CONNECT</div>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-primary">Instagram</a></li>
                <li><a href="#" className="hover:text-primary">Facebook</a></li>
                <li><a href="#" className="hover:text-primary">LinkedIn</a></li>
                <li><a href="#" className="hover:text-primary">YouTube</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="divider-gold mt-10 sm:mt-12" />
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-[11px] tracking-[0.25em] text-primary/50 font-heading text-center sm:text-left">
          <div>© 2025 ROTARACT CLUB · ALL RIGHTS RESERVED</div>
          <motion.a
            href="#"
            className="group inline-flex items-center gap-2"
            whileHover={{ scale: 1.04 }}
          >
            DESIGNED & DEVELOPED BY
            <span className="font-display text-sm sm:text-base not-italic text-primary normal-case tracking-normal group-hover:text-gold transition relative">
              SNTech Business Solutions
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all group-hover:w-full" />
            </span>
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
