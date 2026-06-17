import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Member } from "@/lib/members";

type Node = { id: string; name: string; x: number; y: number; vx: number; vy: number };

export function MemberConstellation({
  members,
  onSelect,
  searchQuery = "",
}: {
  members: Member[];
  onSelect: (m: Member) => void;
  searchQuery?: string;
}) {
  const wrap = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ w: 1200, h: 700 });
  const [mouse, setMouse] = useState({ x: -999, y: -999 });

  const nodes = useMemo<Node[]>(() => {
    return members.map((m, i) => {
      const angle = (i / members.length) * Math.PI * 2;
      const radius = 0.32 + ((i * 37) % 100) / 480;
      return {
        id: m.id,
        name: m.name,
        x: 0.5 + Math.cos(angle) * radius,
        y: 0.5 + Math.sin(angle) * radius * 0.7,
        vx: (Math.sin(i) * 0.0005),
        vy: (Math.cos(i * 1.3) * 0.0005),
      };
    });
  }, [members]);

  const [positions, setPositions] = useState(nodes);

  useEffect(() => {
    const onResize = () => {
      if (!wrap.current) return;
      const r = wrap.current.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.008;
      setPositions((prev) =>
        prev.map((n, i) => ({
          ...n,
          x: n.x + Math.sin(t + i) * 0.0006,
          y: n.y + Math.cos(t * 0.8 + i * 1.4) * 0.0006,
        })),
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // build connecting lines for nearest neighbors
  const lines = useMemo(() => {
    const out: { a: number; b: number }[] = [];
    for (let i = 0; i < positions.length; i++) {
      const dists = positions
         .map((p, j) => ({ j, d: Math.hypot(p.x - positions[i].x, p.y - positions[i].y) }))
         .filter((x) => x.j !== i)
         .sort((a, b) => a.d - b.d)
         .slice(0, 2);
      for (const { j } of dists) if (!out.some((l) => (l.a === j && l.b === i))) out.push({ a: i, b: j });
    }
    return out;
  }, [positions]);

  return (
    <div
      ref={wrap}
      onMouseMove={(e) => {
        const r = wrap.current!.getBoundingClientRect();
        setMouse({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onMouseLeave={() => setMouse({ x: -999, y: -999 })}
      className="relative h-[78vh] min-h-[560px] w-full overflow-hidden rounded-3xl glass"
    >
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--mint)]/40 via-white to-[var(--mint)]/20" />
        <div
          className="absolute h-[600px] w-[600px] rounded-full bg-[var(--gold)]/10 blur-3xl"
          style={{ left: mouse.x - 300, top: mouse.y - 300, transition: "all 0.3s" }}
        />
      </div>

      <svg className="absolute inset-0 h-full w-full">
        {lines.map((l, i) => {
          const a = positions[l.a], b = positions[l.b];
          const ma = members[l.a], mb = members[l.b];
          const query = searchQuery.trim().toLowerCase();
          const matchA = !query || 
            ma.name.toLowerCase().includes(query) || 
            ma.rotaractPosition.toLowerCase().includes(query) || 
            ma.designation.toLowerCase().includes(query);
          const matchB = !query || 
            mb.name.toLowerCase().includes(query) || 
            mb.rotaractPosition.toLowerCase().includes(query) || 
            mb.designation.toLowerCase().includes(query);
          
          const strokeColor = query 
            ? (matchA && matchB ? "rgba(212,175,55,0.4)" : "rgba(12,59,53,0.02)")
            : "rgba(12,59,53,0.12)";

          return (
            <line
              key={i}
              x1={a.x * size.w}
              y1={a.y * size.h}
              x2={b.x * size.w}
              y2={b.y * size.h}
              stroke={strokeColor}
              strokeWidth={query && matchA && matchB ? 1.5 : 1}
            />
          );
        })}
      </svg>

      {positions.map((n, i) => {
        const m = members[i];
        const px = n.x * size.w;
        const py = n.y * size.h;
        const dx = mouse.x - px;
        const dy = mouse.y - py;
        const dist = Math.hypot(dx, dy);
        const near = dist < 180;

        const query = searchQuery.trim().toLowerCase();
        const matchesSearch = !query || 
          m.name.toLowerCase().includes(query) || 
          m.rotaractPosition.toLowerCase().includes(query) || 
          m.designation.toLowerCase().includes(query);

        const offX = near && matchesSearch ? (dx / dist) * Math.min(20, (180 - dist) / 8) : 0;
        const offY = near && matchesSearch ? (dy / dist) * Math.min(20, (180 - dist) / 8) : 0;

        return (
          <motion.button
            key={m.id}
            onClick={() => matchesSearch && onSelect(m)}
            className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${matchesSearch ? "cursor-pointer z-10" : "pointer-events-none z-0"}`}
            style={{ 
              left: px + offX, 
              top: py + offY,
              opacity: matchesSearch ? 1 : 0.15 
            }}
            whileHover={matchesSearch ? { scale: 1.12 } : {}}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          >
            <div className="relative flex flex-col items-center gap-2">
              <div className="relative">
                <span className={`absolute inset-0 -m-3 rounded-full bg-[var(--gold)]/30 blur-md transition-opacity ${query && matchesSearch ? "opacity-100 animate-pulse" : "opacity-0 group-hover:opacity-100"}`} />
                <span className={`relative block h-2.5 w-2.5 rounded-full transition-colors ${query && matchesSearch ? "bg-gold" : "bg-primary group-hover:bg-[var(--gold)]"}`} />
              </div>
              <span className={`whitespace-nowrap rounded-full px-3 py-1 font-heading text-xs tracking-wider backdrop-blur-md transition-all ${
                query && matchesSearch
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "bg-white/70 text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/30"
              }`}>
                {m.name}
              </span>
              <span className={`text-[10px] tracking-[0.25em] text-primary/50 uppercase transition-all duration-300 ${
                query && matchesSearch
                  ? "opacity-100 text-gold"
                  : "opacity-0 group-hover:opacity-100"
              }`}>
                {m.rotaractPosition}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
