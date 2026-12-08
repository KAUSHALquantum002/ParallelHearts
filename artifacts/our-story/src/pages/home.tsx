import { useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronDown, NotebookPen } from "lucide-react";
import { useMemories } from "@/lib/memories";
import { rows, meeting, together, distanceRows, timeDiff, videoCalls, reunion, wedding, weddingMoments, finale, type Chapter, type Row } from "@/lib/story";
import { Boy, Girl, Heart } from "@/components/scenes";
import { scenes } from "@/components/scene-registry";
import { Mandap } from "@/components/scenes-more";
import { BangaloreBand, ScriptDrift, Petals } from "@/components/extras";
import { CheckpointSheet, AllMemoriesSheet } from "@/components/memory-sheets";

type Counts = Record<string, number>;

function Dot({ chapter, count, color, onOpen }: { chapter: Chapter; count: number; color: string; onOpen: () => void }) {
  return (
    <motion.button
      data-testid={`button-checkpoint-${chapter.id}`}
      onClick={onOpen}
      whileTap={{ scale: 0.8 }}
      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 400, damping: 14 }}
      className={`relative h-6 w-6 rounded-full ${color} sticker-sm grid place-items-center`}
      aria-label={`Notes for ${chapter.title}`}
    >
      <span className="h-2 w-2 rounded-full bg-cream" />
      {count > 0 && (
        <span data-testid={`badge-count-${chapter.id}`} className="absolute -top-2.5 -right-3 min-w-[18px] h-[18px] px-1 rounded-full bg-sun text-[10px] font-extrabold grid place-items-center sticker-sm">
          {count}
        </span>
      )}
    </motion.button>
  );
}

function StoryCard({ chapter, count, side, onOpen }: { chapter: Chapter; count: number; side: "left" | "right" | "center"; onOpen: () => void }) {
  const Scene = scenes[chapter.scene];
  const tilt = side === "left" ? -1.5 : side === "right" ? 1.5 : 0;
  const isB = chapter.side === "bubbu";
  const yearBg = chapter.side ? (isB ? "bg-bub" : "bg-mun") : "bg-sun";
  return (
    <motion.button
      data-testid={`card-chapter-${chapter.id}`}
      id={`chapter-${chapter.id}`}
      onClick={onOpen}
      initial={{ opacity: 0, y: 40, x: side === "left" ? -24 : side === "right" ? 24 : 0, rotate: tilt * 3 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: tilt }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      whileTap={{ scale: 0.96 }}
      className={`relative w-full scroll-mt-20 text-left bg-card sticker rounded-[18px] p-1.5 sm:p-2.5 ${chapter.badge ? "outline-dashed outline-2 outline-offset-4 outline-mun" : ""}`}
    >
      <Scene />
      <div className="px-1 pt-1.5 pb-1">
        {chapter.badge && <span className="inline-block mr-1 mb-1 rounded-full px-2 py-[1px] text-[10px] sm:text-xs font-extrabold border-2 border-dashed border-ink bg-cream">{chapter.badge}</span>}
        <span className={`inline-block ${yearBg} ${chapter.side ? "text-white" : ""} rounded-full px-2 py-[1px] text-[10px] sm:text-xs font-extrabold sticker-sm`}>{chapter.year}</span>
        <h3 className="font-display font-extrabold text-[15px] leading-[17px] sm:text-xl sm:leading-6 mt-1.5">{chapter.title}</h3>
        <p className="text-[11.5px] leading-[15px] sm:text-sm sm:leading-5 font-semibold text-muted-foreground mt-1">{chapter.caption}</p>
        <div className="mt-1.5 flex items-center gap-1 text-[10px] sm:text-xs font-extrabold text-mun">
          <NotebookPen className="h-3 w-3" /> {count > 0 ? `${count} note${count > 1 ? "s" : ""}` : "add a note"}
        </div>
      </div>
    </motion.button>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 60]);
  return (
    <section ref={ref} className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-bub/25" />
      <div className="absolute -right-16 bottom-24 h-72 w-72 rounded-full bg-mun/25" />
      <div className="absolute right-8 top-20 h-16 w-16 rounded-full bg-sun sticker floaty" />
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="font-hand text-2xl text-mun relative">a storybook, from Bubbu, for Munnu</motion.p>
      <motion.h1 style={{ y }} className="font-display font-extrabold text-[64px] leading-[0.85] sm:text-[110px] relative mt-3">
        <motion.span style={{ x: leftX }} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", delay: 0.2 }} className="block text-bub [-webkit-text-stroke:2px_hsl(var(--ink))] [paint-order:stroke]">Bubbu</motion.span>
        <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 0.55 }} className="block text-sun text-5xl sm:text-7xl [-webkit-text-stroke:2px_hsl(var(--ink))]">&amp;</motion.span>
        <motion.span style={{ x: rightX }} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", delay: 0.35 }} className="block text-mun [-webkit-text-stroke:2px_hsl(var(--ink))] [paint-order:stroke]">Munnu</motion.span>
      </motion.h1>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="relative mt-6 w-60">
        <svg viewBox="0 0 160 70" className="w-full">
          <Boy x={40} y={30} s={1.3} />
          <g className="floaty"><Heart x={80} y={22} s={1.1} /></g>
          <Girl x={120} y={30} s={1.3} />
        </svg>
      </motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        className="relative mt-4 max-w-xs text-[15px] font-bold text-muted-foreground">
        Two kids, two cities, two timelines that took twenty-four years to bump into each other. Scroll slowly.
      </motion.p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
        className="relative mt-2 font-hand text-xl">psst Munnu — tap any dot to scribble your side of the story</motion.p>
      <ChevronDown className="absolute bottom-6 h-7 w-7 floaty" strokeWidth={3} />
    </section>
  );
}

function Separate({ counts, open, data, leftLabel, rightLabel }: { counts: Counts; open: (c: Chapter) => void; data: Row[]; leftLabel: string; rightLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section ref={ref} className="relative px-2 sm:px-6 max-w-4xl mx-auto">
      <div className="sticky top-0 z-20 -mx-2 sm:-mx-6 px-3 py-2 bg-background/85 backdrop-blur grid grid-cols-2 gap-2 border-b-2 border-[hsl(var(--ink)/0.12)]">
        <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-bub sticker-sm" /><span className="font-display font-extrabold text-bub text-lg">Bubbu</span><span className="text-[10px] font-bold text-muted-foreground">{leftLabel}</span></div>
        <div className="flex items-center gap-2 justify-end"><span className="text-[10px] font-bold text-muted-foreground">{rightLabel}</span><span className="font-display font-extrabold text-mun text-lg">Munnu</span><span className="h-3 w-3 rounded-full bg-mun sticker-sm" /></div>
      </div>
      <div className="absolute top-12 bottom-0 left-[25%] w-1 -translate-x-1/2 rounded-full bg-bub/15" />
      <div className="absolute top-12 bottom-0 left-[75%] w-1 -translate-x-1/2 rounded-full bg-mun/15" />
      <motion.div style={{ scaleY: draw }} className="absolute top-12 bottom-0 left-[25%] w-1 -translate-x-1/2 rounded-full bg-bub origin-top" />
      <motion.div style={{ scaleY: draw }} className="absolute top-12 bottom-0 left-[75%] w-1 -translate-x-1/2 rounded-full bg-mun origin-top" />

      <div className="relative pt-8 pb-4 space-y-8">
        {data.map((r, i) => (
          <div key={i} className="grid grid-cols-2 gap-2.5 sm:gap-8 items-start">
            {[r.left, r.right].map((c, j) => (
              <div key={j} className={`relative flex flex-col items-center gap-2 ${c && j === 1 && !r.left ? "mt-6" : ""}`}>
                {c ? (
                  <>
                    {c.script && <ScriptDrift script={c.script} />}
                    <Dot chapter={c} count={counts[c.id] ?? 0} color={j === 0 ? "bg-bub" : "bg-mun"} onOpen={() => open(c)} />
                    <StoryCard chapter={c} count={counts[c.id] ?? 0} side={j === 0 ? "left" : "right"} onOpen={() => open(c)} />
                  </>
                ) : (
                  <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    className="font-hand text-lg text-muted-foreground text-center px-2 pt-16 leading-5 bg-background">
                    {(j === 0 ? r.leftNote : r.rightNote) ?? "meanwhile…"}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Split({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  return (
    <section ref={ref} className="relative max-w-4xl mx-auto px-4 pt-10">
      <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-hand text-3xl text-center">{label}</motion.p>
      <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="w-full h-[150px] sm:h-[200px] block mt-2">
        <path d="M200 0 C200 100 100 80 100 200" fill="none" stroke="hsl(var(--bub) / .15)" strokeWidth={6} strokeLinecap="round" />
        <path d="M200 0 C200 100 300 80 300 200" fill="none" stroke="hsl(var(--mun) / .15)" strokeWidth={6} strokeLinecap="round" />
        <motion.path style={{ pathLength: p }} d="M200 0 C200 100 100 80 100 200" fill="none" stroke="hsl(var(--bub))" strokeWidth={6} strokeLinecap="round" />
        <motion.path style={{ pathLength: p }} d="M200 0 C200 100 300 80 300 200" fill="none" stroke="hsl(var(--mun))" strokeWidth={6} strokeLinecap="round" strokeDasharray="1 14" />
      </svg>
    </section>
  );
}

function CenterChapter({ chapter, count, onOpen }: { chapter: Chapter; count: number; onOpen: () => void }) {
  return (
    <div className="relative flex flex-col items-center gap-3 max-w-md mx-auto px-5">
      <Dot chapter={chapter} count={count} color="bg-sun" onOpen={onOpen} />
      <StoryCard chapter={chapter} count={count} side="center" onOpen={onOpen} />
    </div>
  );
}

function LongDistance({ counts, open }: { counts: Counts; open: (c: Chapter) => void }) {
  return (
    <>
      <Split label="then, a plane ticket…" />
      <Separate counts={counts} open={open} data={distanceRows} leftLabel="NYC" rightLabel="Bengaluru" />
      <div className="relative py-6">
        <div className="absolute inset-y-0 left-1/2 w-0 border-l-4 border-dashed border-mun/40" />
        <div className="relative space-y-10">
          <CenterChapter chapter={timeDiff} count={counts[timeDiff.id] ?? 0} onOpen={() => open(timeDiff)} />
          <CenterChapter chapter={videoCalls} count={counts[videoCalls.id] ?? 0} onOpen={() => open(videoCalls)} />
        </div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="relative mt-8 font-hand text-2xl text-center px-8 bg-background">
          12,500 km is just a number. So is 9.5 hours.
        </motion.p>
      </div>
    </>
  );
}

function Wedding({ counts, open }: { counts: Counts; open: (c: Chapter) => void }) {
  const count = counts[wedding.id] ?? 0;
  return (
    <section id={`chapter-${wedding.id}`} className="relative scroll-mt-8 mt-16 overflow-hidden bg-ink text-cream border-y-[3px] border-ink">
      <Petals />
      <div className="relative max-w-xl mx-auto px-4 py-16 text-center">
        <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring" }}
          className="inline-block bg-sun text-ink rounded-full px-3 py-1 text-xs font-extrabold sticker-sm">someday, 2029</motion.span>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ type: "spring" }}
          className="font-display font-extrabold text-[40px] leading-[0.95] sm:text-6xl mt-4 text-sun [-webkit-text-stroke:1.5px_hsl(var(--cream))] [paint-order:stroke]">
          The big fat Telugu-Marathi wedding
        </motion.h2>
        <p className="font-hand text-2xl mt-3">a dream, written down so the universe can read it</p>
        <motion.button data-testid="button-checkpoint-wedding-2029" onClick={() => open(wedding)}
          initial={{ opacity: 0, scale: 0.85, y: 40 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 80, damping: 14 }} whileTap={{ scale: 0.97 }}
          className="relative block w-full mt-8 rounded-[24px] sticker overflow-hidden">
          <Mandap />
          <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-cream text-ink text-xs font-extrabold rounded-full px-3 py-1 sticker-sm">
            <NotebookPen className="h-3 w-3" /> {count > 0 ? `${count} note${count > 1 ? "s" : ""}` : "add a note"}
          </span>
        </motion.button>
        <p className="mt-6 text-[15px] font-bold max-w-sm mx-auto text-cream/90">
          He in a cream sherwani and saffron safa. She in red and gold, jewellery catching the firelight. Marigolds everywhere. Two families, one very loud dhol.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-3 text-ink">
          {weddingMoments.map((c, i) => (
            <div key={c.id} className={i === 2 ? "col-span-2 max-w-xs mx-auto w-full" : ""}>
              <StoryCard chapter={c} count={counts[c.id] ?? 0} side={i % 2 ? "right" : "left"} onOpen={() => open(c)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Converge({ chapter, count, onOpen, lead, children }: { chapter: Chapter; count: number; onOpen: () => void; lead: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center 50%"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const heartScale = useTransform(p, [0.75, 1], [0, 1]);
  return (
    <section ref={ref} className="relative max-w-4xl mx-auto px-4">
      <svg viewBox="0 0 400 220" preserveAspectRatio="none" className="w-full h-[180px] sm:h-[240px] block">
        <path d="M100 0 C100 120 200 100 200 220" fill="none" stroke="hsl(var(--bub) / .15)" strokeWidth={6} strokeLinecap="round" />
        <path d="M300 0 C300 120 200 100 200 220" fill="none" stroke="hsl(var(--mun) / .15)" strokeWidth={6} strokeLinecap="round" />
        <motion.path style={{ pathLength: p }} d="M100 0 C100 120 200 100 200 220" fill="none" stroke="hsl(var(--bub))" strokeWidth={6} strokeLinecap="round" />
        <motion.path style={{ pathLength: p }} d="M300 0 C300 120 200 100 200 220" fill="none" stroke="hsl(var(--mun))" strokeWidth={6} strokeLinecap="round" />
      </svg>
      <div className="relative flex flex-col items-center -mt-6">
        <motion.div style={{ scale: heartScale }} className="relative">
          <span className="absolute inset-0 rounded-full bg-mun pulse-ring" />
          <button data-testid={`button-heart-${chapter.id}`} onClick={onOpen} className="relative h-16 w-16 rounded-full bg-mun sticker grid place-items-center active:scale-90 transition-transform" aria-label={`Notes for ${chapter.title}`}>
            <svg viewBox="-12 -12 24 18" className="w-9"><Heart x={0} y={0} s={1} fill="#FFC22E" /></svg>
            {count > 0 && <span data-testid={`badge-heart-${chapter.id}`} className="absolute -top-2 -right-2 min-w-[22px] h-[22px] px-1 rounded-full bg-sun text-xs font-extrabold grid place-items-center sticker-sm">{count}</span>}
          </button>
        </motion.div>
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return (
            <motion.span key={i} initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              whileInView={{ opacity: [0, 1, 0], x: Math.cos(a) * 90, y: Math.sin(a) * 70 + 30, scale: [0, 1.2, 0.6] }}
              viewport={{ once: true, margin: "-35%" }} transition={{ duration: 1.3, delay: 0.3 }}
              className={`absolute top-0 h-3 w-3 rounded-full ${i % 3 === 0 ? "bg-sun" : i % 3 === 1 ? "bg-mun" : "bg-bub"} sticker-sm`} />
          );
        })}
        <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-5 font-hand text-3xl text-center">{lead}</motion.p>
        {children}
        <div className="w-full max-w-md mt-4">
          <StoryCard chapter={chapter} count={count} side="center" onOpen={onOpen} />
        </div>
      </div>
    </section>
  );
}

function Together({ counts, open }: { counts: Counts; open: (c: Chapter) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section ref={ref} className="relative max-w-md mx-auto px-5 pt-14 pb-6">
      <div className="absolute top-0 bottom-0 left-1/2 w-2 -translate-x-1/2 rounded-full bg-[hsl(var(--mun)/0.12)]" />
      <motion.div style={{ scaleY: draw }} className="absolute top-0 bottom-0 left-1/2 w-2 -translate-x-1/2 rounded-full origin-top bg-[linear-gradient(90deg,hsl(var(--bub))_50%,hsl(var(--mun))_50%)]" />
      <motion.h2 initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
        className="relative text-center font-display font-extrabold text-4xl bg-background py-2">
        One line <span className="text-mun">now.</span>
      </motion.h2>
      <div className="relative mt-8 space-y-12">
        {together.map((c, i) => (
          <div key={c.id} className="flex flex-col items-center gap-3">
            <Dot chapter={c} count={counts[c.id] ?? 0} color="bg-sun" onOpen={() => open(c)} />
            <div className={`w-[88%] ${i % 2 ? "self-end" : "self-start"}`}>
              <StoryCard chapter={c} count={counts[c.id] ?? 0} side={i % 2 ? "right" : "left"} onOpen={() => open(c)} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Finale({ count, onOpen }: { count: number; onOpen: () => void }) {
  const hearts = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ x: (i * 37) % 100, d: (i % 5) * 0.4, s: 0.6 + (i % 4) * 0.25 })), []);
  return (
    <section id={`chapter-${finale.id}`} className="relative scroll-mt-8 overflow-hidden bg-mun text-cream border-t-[3px] border-ink">
      {hearts.map((h, i) => (
        <motion.svg key={i} viewBox="-12 -12 24 18" className="absolute w-8 pointer-events-none" style={{ left: `${h.x}%`, scale: h.s }}
          initial={{ y: 700, opacity: 0 }} whileInView={{ y: -80, opacity: [0, 1, 1, 0] }} viewport={{ once: false }}
          transition={{ duration: 7, delay: h.d, repeat: Infinity, ease: "linear" }}>
          <Heart x={0} y={0} s={1} fill={i % 2 ? "#FFC22E" : "#FFD6E7"} />
        </motion.svg>
      ))}
      <div className="relative min-h-[100dvh] flex flex-col items-center justify-center text-center px-6 py-20">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 90 }} className="w-56">
          <svg viewBox="0 0 160 90" className="w-full">
            <circle cx={80} cy={50} r={38} fill="#FFC22E" stroke="#3A1E52" strokeWidth={2.5} />
            <Boy x={66} y={52} s={1.1} />
            <Girl x={94} y={52} s={1.1} />
            <g className="floaty"><Heart x={80} y={14} s={1.3} fill="#fff" /></g>
          </svg>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="font-hand text-2xl mt-6">
          Munnu, the story doesn't end here. It just stops having two columns.
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.6, type: "spring" }}
          className="font-display font-extrabold text-[44px] leading-[0.95] sm:text-7xl mt-5 [-webkit-text-stroke:2px_hsl(var(--ink))] [paint-order:stroke]">
          More years of amazing happiness to come.
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1 }} className="mt-6 max-w-xs font-bold text-[15px]">
          Every gym session, every wrong turn on the bike, every rally you definitely won — I'd pick all of it again. Every year. With you.
        </motion.p>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.3 }} className="font-hand text-3xl mt-5">
          — yours, Bubbu
        </motion.p>
        <motion.button whileTap={{ scale: 0.92 }} data-testid="button-checkpoint-finale-forever" onClick={onOpen}
          className="mt-8 bg-cream text-ink font-extrabold rounded-full px-5 py-3 sticker flex items-center gap-2">
          <NotebookPen className="h-4 w-4" /> Write the next chapter {count > 0 && <span className="bg-sun rounded-full px-2 text-xs sticker-sm">{count}</span>}
        </motion.button>
      </div>
    </section>
  );
}

export default function Home() {
  const [active, setActive] = useState<Chapter | null>(null);
  const [allOpen, setAllOpen] = useState(false);
  const memories = useMemories();
  const counts = useMemo<Counts>(() => memories.reduce<Counts>((result, memory) => {
    result[memory.checkpointId] = (result[memory.checkpointId] ?? 0) + 1;
    return result;
  }, {}), [memories]);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <main className="paper dots relative min-h-[100dvh] overflow-x-hidden">
      <motion.div style={{ scaleX: bar }} className="fixed top-0 left-0 right-0 h-1.5 z-40 origin-left bg-[linear-gradient(90deg,hsl(var(--bub)),hsl(var(--sun)),hsl(var(--mun)))]" />
      <Hero />
      <Separate counts={counts} open={setActive} data={rows} leftLabel="him" rightLabel="her" />
      <Converge chapter={meeting} count={counts[meeting.id] ?? 0} onOpen={() => setActive(meeting)} lead="and then, finally — in Bengaluru">
        <BangaloreBand />
      </Converge>
      <Together counts={counts} open={setActive} />
      <LongDistance counts={counts} open={setActive} />
      <Converge chapter={reunion} count={counts[reunion.id] ?? 0} onOpen={() => setActive(reunion)} lead="a few more sleeps, then —" />
      <Wedding counts={counts} open={setActive} />
      <Finale count={counts[finale.id] ?? 0} onOpen={() => setActive(finale)} />

      <motion.button
        data-testid="button-open-all-memories"
        onClick={() => setAllOpen(true)}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.6, type: "spring" }}
        whileTap={{ scale: 0.88 }}
        className="fixed z-40 right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] h-14 pl-4 pr-5 rounded-full bg-sun sticker flex items-center gap-2 font-extrabold"
      >
        <NotebookPen className="h-5 w-5" />
        <span className="text-sm">Notes</span>
        <span data-testid="text-total-memories" className="bg-ink text-cream text-xs rounded-full min-w-6 h-6 px-1.5 grid place-items-center">
          {memories.length}
        </span>
      </motion.button>

      <CheckpointSheet chapter={active} onClose={() => setActive(null)} />
      <AllMemoriesSheet open={allOpen} onClose={() => setAllOpen(false)} onJump={(c) => { setAllOpen(false); setActive(c); }} />
    </main>
  );
}
