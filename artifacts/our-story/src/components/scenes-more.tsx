import type { ReactNode } from "react";
import { Boy, Girl, Heart, Frame, sk, INK, SKIN, BUB, MUN, SUN } from "./scenes";

const OLA = "#B5E61D";
const SWG = "#FF7A1A";
const GOLD = "#F5B700";

export function Parent({ x, y, s = 1, mom = false }: { x: number; y: number; s?: number; mom?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...sk}>
      <rect x={-12} y={10} width={24} height={30} rx={9} fill={mom ? "#9B5DE5" : "#5C6B9A"} />
      <circle cx={0} cy={0} r={11} fill={SKIN} />
      {mom ? <path d="M-11 -1 C-12 -14 12 -14 11 -1 C6 -7 -6 -7 -11 -1Z" fill={INK} /> : <path d="M-10 -4 C-8 -12 8 -12 10 -4 C5 -8 -5 -8 -10 -4Z" fill={INK} />}
      {mom && <circle cx={0} cy={-11} r={4} fill={INK} />}
      <circle cx={-4} cy={0} r={3} fill="#fff" />
      <circle cx={4} cy={0} r={3} fill="#fff" />
      <path d="M-1 0 L1 0" />
      <path d="M-4 0.5 l1 0 M4 0.5 l1 0" strokeWidth={2} />
      <path d="M-3 6 L3 6" />
      {!mom && <path d="M-4 4 Q0 2 4 4" strokeWidth={2} fill="none" />}
    </g>
  );
}

export function Groom({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...sk}>
      <path d="M-11 8 L11 8 L13 36 L-13 36Z" fill="#FFF1D0" />
      <path d="M0 8 L0 36" />
      {[14, 20, 26, 32].map((yy) => <circle key={yy} cx={0} cy={yy} r={1.2} fill={GOLD} strokeWidth={0.8} />)}
      <path d="M-11 12 Q0 22 11 12" fill="none" stroke="#E0233A" strokeWidth={2.4} />
      <circle cx={0} cy={0} r={10} fill={SKIN} />
      <path d="M-11 -2 C-13 -16 13 -16 11 -2 C6 -6 -6 -6 -11 -2Z" fill={SWG} />
      <path d="M-11 -2 C-6 -10 6 -10 11 -2" fill="none" stroke={GOLD} strokeWidth={1.6} />
      <circle cx={0} cy={-9} r={2.4} fill={MUN} />
      <path d="M10 -6 Q18 4 14 14" fill="none" stroke={SWG} strokeWidth={3} />
      <circle cx={-3.5} cy={2} r={1.2} fill={INK} stroke="none" />
      <circle cx={3.5} cy={2} r={1.2} fill={INK} stroke="none" />
      <path d="M-2 6 Q0 8 2 6" fill="none" strokeWidth={1.2} />
    </g>
  );
}

export function Bride({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...sk}>
      <path d="M-12 0 C-14 14 -10 20 -7 20 L7 20 C10 20 14 14 12 0Z" fill={INK} />
      <path d="M-8 8 L8 8 L16 36 L-16 36Z" fill="#E0233A" />
      <path d="M-15 32 L15 32" stroke={GOLD} strokeWidth={2.4} />
      <circle cx={0} cy={0} r={10} fill={SKIN} />
      <path d="M-10.5 1 C-12 -13 12 -13 10.5 1 C6 -5 -6 -5 -10.5 1Z" fill={INK} />
      <path d="M-14 4 C-14 -18 14 -18 14 4 L12 30 C8 14 10 0 0 -10 C-10 0 -8 14 -12 30Z" fill="#FF6FA5" fillOpacity={0.55} />
      <path d="M0 -9 L0 -4" stroke={GOLD} strokeWidth={1.4} />
      <circle cx={0} cy={-3.5} r={1.6} fill={GOLD} strokeWidth={0.8} />
      <circle cx={0} cy={-1} r={0.9} fill="#E0233A" stroke="none" />
      <circle cx={2.6} cy={4.6} r={1.5} fill="none" stroke={GOLD} strokeWidth={0.9} />
      <path d="M-6 9 Q0 14 6 9" fill="none" stroke={GOLD} strokeWidth={2} />
      <circle cx={-3.5} cy={1.5} r={1.2} fill={INK} stroke="none" />
      <circle cx={3.5} cy={1.5} r={1.2} fill={INK} stroke="none" />
      <path d="M-2 6 Q0 7.5 2 6" fill="none" strokeWidth={1.2} />
    </g>
  );
}

function Clock({ x, y, h, m, night }: { x: number; y: number; h: number; m: number; night: boolean }) {
  const ha = ((h % 12) + m / 60) * 30;
  const ma = m * 6;
  return (
    <g transform={`translate(${x} ${y})`} {...sk}>
      <circle r={20} fill={night ? "#E6E1FF" : "#FFF6C9"} strokeWidth={2.4} />
      {[0, 90, 180, 270].map((a) => <path key={a} d="M0 -17 L0 -14" transform={`rotate(${a})`} />)}
      <path d="M0 0 L0 -10" transform={`rotate(${ha})`} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M0 0 L0 -15" transform={`rotate(${ma})`} strokeWidth={1.8} strokeLinecap="round" />
      <circle r={1.8} fill={INK} />
    </g>
  );
}

function Flame({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="wiggle">
        <path d="M0 -22 C10 -10 12 -2 0 4 C-12 -2 -10 -10 0 -22Z" fill={SWG} stroke={INK} strokeWidth={1.6} />
        <path d="M0 -12 C5 -6 6 -2 0 2 C-6 -2 -5 -6 0 -12Z" fill={SUN} />
      </g>
    </g>
  );
}

function Marigolds({ x1, x2, y, sag }: { x1: number; x2: number; y: number; sag: number }) {
  const n = 9;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = i / (n - 1);
        const cx = x1 + (x2 - x1) * t;
        const cy = y + Math.sin(t * Math.PI) * sag;
        return <circle key={i} cx={cx} cy={cy} r={3.4} fill={i % 2 ? SUN : SWG} stroke={INK} strokeWidth={1} />;
      })}
    </g>
  );
}

function Firework({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={c} strokeWidth={2} strokeLinecap="round">
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d="M0 -5 L0 -12" transform={`rotate(${i * 45})`} />)}
      <circle r={2} fill={c} stroke="none" />
    </g>
  );
}

export function Mandap() {
  return (
    <svg viewBox="0 0 320 250" className="w-full h-auto block" role="img">
      <rect x={2} y={2} width={316} height={246} rx={22} fill="#3A1E52" stroke={INK} strokeWidth={3} />
      <Firework x={40} y={34} c={SUN} />
      <Firework x={282} y={28} c="#FF6FA5" />
      <Firework x={250} y={60} c="#7DD6F0" />
      <Firework x={70} y={70} c="#B5E61D" />
      {[[120, 20], [200, 14], [160, 40], [20, 110], [300, 100]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={1.6} fill="#FFF3B0" />)}
      <path d="M40 72 Q160 30 280 72 L280 82 L40 82Z" fill={MUN} stroke={INK} strokeWidth={2} />
      <path d="M40 82 L280 82" stroke={GOLD} strokeWidth={4} />
      <Marigolds x1={44} x2={160} y={86} sag={18} />
      <Marigolds x1={160} x2={276} y={86} sag={18} />
      {[50, 270].map((x) => (
        <g key={x}>
          <rect x={x - 6} y={82} width={12} height={136} fill={GOLD} stroke={INK} strokeWidth={2} />
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={x} cy={96 + i * 20} r={4} fill={i % 2 ? SUN : SWG} stroke={INK} strokeWidth={1} />)}
        </g>
      ))}
      <rect x={20} y={218} width={280} height={30} fill="#E0233A" stroke={INK} strokeWidth={2} />
      <path d="M20 226 L300 226" stroke={GOLD} strokeWidth={2} strokeDasharray="6 4" />
      <ellipse cx={160} cy={204} rx={74} ry={16} fill="none" stroke={SUN} strokeWidth={1.6} strokeDasharray="5 5" />
      <rect x={146} y={196} width={28} height={14} fill="#B5651D" stroke={INK} strokeWidth={2} />
      <Flame x={160} y={194} s={1.1} />
      <Groom x={104} y={168} s={1.3} />
      <Bride x={216} y={168} s={1.3} />
      <path d="M118 196 Q160 222 200 196" fill="none" stroke="#FF6FA5" strokeWidth={3} />
      <Heart x={160} y={120} s={1.6} fill="#FF6FA5" />
    </svg>
  );
}


export const moreScenes: Record<string, () => ReactNode> = {
  strictB: () => (
    <Frame bg="#E1E7FF">
      <rect x={10} y={10} width={44} height={28} rx={3} fill="#fff" {...sk} />
      <text x={32} y={22} textAnchor="middle" fontSize={7} fontWeight={800} fill={INK}>STUDY</text>
      <text x={32} y={32} textAnchor="middle" fontSize={7} fontWeight={800} fill={MUN}>FIRST</text>
      <Clock x={140} y={26} h={9} m={0} night />
      <text x={140} y={56} textAnchor="middle" fontSize={7} fontWeight={800} fill={INK}>lights out</text>
      <rect x={20} y={70} width={84} height={22} rx={4} fill={BUB} {...sk} />
      <rect x={16} y={62} width={10} height={34} rx={3} fill="#9A5B32" {...sk} />
      <rect x={30} y={66} width={62} height={12} rx={5} fill="#fff" {...sk} />
      <Boy x={40} y={66} s={0.7} />
      <Parent x={128} y={70} s={0.95} />
      <path d="M110 64 l-6 -4 M110 70 l-8 0" stroke={INK} strokeWidth={1.6} />
    </Frame>
  ),
  strictM: () => (
    <Frame bg="#FFE6D6">
      <rect x={96} y={10} width={56} height={44} rx={3} fill="#fff" {...sk} />
      <text x={124} y={21} textAnchor="middle" fontSize={6.5} fontWeight={800} fill={MUN}>TIMETABLE</text>
      {["5:30 wake", "6:00 study", "8:30 bed"].map((t, i) => <text key={t} x={102} y={32 + i * 8} fontSize={6} fontWeight={700} fill={INK}>{t}</text>)}
      <rect x={14} y={70} width={70} height={8} fill="#9A5B32" {...sk} />
      <path d="M20 78 L20 100 M78 78 L78 100" stroke={INK} strokeWidth={2} />
      <rect x={34} y={60} width={24} height={10} fill={BUB} {...sk} />
      <Girl x={46} y={42} s={0.75} />
      <Parent x={120} y={74} s={0.95} mom />
      <path d="M106 86 Q120 80 134 86" fill="none" stroke={INK} strokeWidth={2.4} />
    </Frame>
  ),
  mHobbies: () => (
    <Frame bg="#FFE0EE">
      <path d="M80 0 L80 110 M0 55 L160 55" stroke={INK} strokeWidth={1.6} strokeDasharray="4 3" />
      <Girl x={22} y={22} s={0.6} />
      <rect x={34} y={18} width={4} height={14} rx={2} fill={INK} />
      <circle cx={36} cy={16} r={4} fill="#9AA4C8" {...sk} />
      <path d="M52 12 l0 -8 l8 -2 l0 8 M50 12 a2 2 0 1 0 2 0 M58 10 a2 2 0 1 0 2 0" fill="none" stroke={MUN} strokeWidth={1.6} />
      <text x={60} y={44} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">sing</text>
      <g transform="rotate(-10 116 24)"><Girl x={116} y={22} s={0.6} /></g>
      <path d="M100 18 q-6 6 0 12 M134 18 q6 6 0 12" fill="none" stroke={SWG} strokeWidth={1.8} />
      <text x={140} y={46} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">dance</text>
      <Girl x={26} y={74} s={0.6} />
      <path d="M36 80 l14 -14" stroke={INK} strokeWidth={1.8} />
      <ellipse cx={53} cy={63} rx={5} ry={7} fill="#fff" {...sk} />
      <path d="M66 68 l5 0 l-2.5 5Z" fill="#fff" {...sk} />
      <text x={56} y={100} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">smash</text>
      <rect x={96} y={64} width={48} height={30} rx={3} fill="#2E2160" {...sk} />
      <path d="M104 74 l-4 4 l4 4 M136 74 l4 4 l-4 4" fill="none" stroke={SUN} strokeWidth={1.8} />
      <rect x={110} y={72} width={18} height={3} rx={1.5} fill={MUN} />
      <rect x={110} y={80} width={14} height={3} rx={1.5} fill="#7DD6F0" />
      <text x={120} y={104} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">and code</text>
    </Frame>
  ),
  bHobbies: () => (
    <Frame bg="#D6F4FF">
      <path d="M80 0 L80 110 M0 55 L160 55" stroke={INK} strokeWidth={1.6} strokeDasharray="4 3" />
      <path d="M40 10 L30 46 M40 10 L50 46" stroke="#9A5B32" strokeWidth={2} />
      <rect x={28} y={12} width={24} height={20} fill="#fff" {...sk} />
      <path d="M32 28 Q38 16 48 22" fill="none" stroke={MUN} strokeWidth={2} />
      <circle cx={38} cy={20} r={2.5} fill={SUN} />
      <Boy x={14} y={26} s={0.55} />
      <ellipse cx={64} cy={38} rx={9} ry={6} fill="#FFE2A8" {...sk} />
      <circle cx={61} cy={37} r={1.4} fill={MUN} /><circle cx={66} cy={36} r={1.4} fill={BUB} />
      <path d="M90 18 L150 18" stroke={INK} strokeWidth={3} />
      <rect x={88} y={8} width={7} height={20} rx={2} fill={MUN} {...sk} />
      <rect x={145} y={8} width={7} height={20} rx={2} fill={MUN} {...sk} />
      <Boy x={120} y={30} s={0.6} />
      <path d="M112 34 L108 20 M128 34 L132 20" stroke={INK} strokeWidth={2} />
      <text x={120} y={51} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">200 kg (he says)</text>
      <rect x={6} y={62} width={68} height={22} rx={2} fill={INK} />
      {[10, 26, 42, 58].map((x, i) => (
        <g key={x}><rect x={x} y={66} width={12} height={14} fill={["#FFD6E7", "#BFF1FF", "#FFF3B0", "#C9F5D2"][i]} />
          <circle cx={x + 6} cy={73 + (i % 2 ? -2 : 2)} r={2.5} fill={SWG} /></g>
      ))}
      <text x={40} y={100} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">animation club boss</text>
      {[[94, 70], [94, 90], [120, 64], [120, 80], [120, 96], [146, 80]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4} fill={i === 5 ? SUN : BUB} {...sk} />)}
      <path d="M98 70 L116 64 M98 70 L116 80 M98 90 L116 80 M98 90 L116 96 M124 64 L142 80 M124 80 L142 80 M124 96 L142 80" stroke={INK} strokeWidth={1} />
      <text x={120} y={108} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">AI research</text>
    </Frame>
  ),
  ola: () => (
    <Frame bg="#F0FFD0">
      <rect x={10} y={30} width={22} height={50} fill="#B39CFF" {...sk} />
      <rect x={128} y={24} width={24} height={56} fill="#7DD6F0" {...sk} />
      <rect x={0} y={80} width={160} height={30} fill="#9AA4C8" {...sk} />
      <path d="M40 82 L44 66 Q48 58 60 58 L96 58 Q106 58 110 66 L118 74 L124 76 L124 88 L36 88 L36 82Z" fill={OLA} {...sk} />
      <rect x={58} y={50} width={26} height={8} rx={2} fill={INK} />
      <text x={71} y={56.5} textAnchor="middle" fontSize={6} fontWeight={800} fill={OLA}>CAB</text>
      <path d="M58 62 L64 72 L84 72 L84 62Z" fill="#BFF1FF" {...sk} />
      <circle cx={56} cy={90} r={7} fill={INK} /><circle cx={108} cy={90} r={7} fill={INK} />
      <circle cx={56} cy={90} r={2.5} fill="#fff" /><circle cx={108} cy={90} r={2.5} fill="#fff" />
      <Girl x={140} y={56} s={0.6} />
      <rect x={20} y={14} width={44} height={22} rx={3} fill="#fff" {...sk} />
      <path d="M24 32 L32 24 L40 28 L58 18" fill="none" stroke="#2A8F4A" strokeWidth={2} />
      <text x={42} y={46} fontSize={6} fontWeight={800} fill={INK} textAnchor="middle">analyst</text>
    </Frame>
  ),
  swiggy: () => (
    <Frame bg="#FFE6CC">
      <rect x={0} y={86} width={160} height={24} fill="#9AA4C8" {...sk} />
      <circle cx={46} cy={88} r={9} fill={INK} /><circle cx={98} cy={88} r={9} fill={INK} />
      <circle cx={46} cy={88} r={3} fill="#fff" /><circle cx={98} cy={88} r={3} fill="#fff" />
      <path d="M46 88 L60 72 L90 72 L98 88" fill="none" stroke={INK} strokeWidth={2.4} />
      <path d="M60 74 L92 74 L96 82 L56 82Z" fill={SWG} {...sk} />
      <rect x={30} y={52} width={26} height={22} rx={3} fill={SWG} {...sk} />
      <path d="M36 60 Q43 54 50 60" fill="none" stroke="#fff" strokeWidth={2} />
      <Girl x={76} y={50} s={0.75} />
      <path d="M68 46 Q76 34 84 46" fill="none" stroke={INK} strokeWidth={1.6} />
      <circle cx={124} cy={30} r={14} fill="#fff" {...sk} />
      <path d="M116 30 Q124 20 132 30Z" fill={SUN} {...sk} />
      <path d="M114 32 L134 32" stroke={INK} strokeWidth={1.6} />
      <text x={124} y={58} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">hungry? 30 min</text>
    </Frame>
  ),
  manager: () => (
    <Frame bg="#FFF0B8">
      {[[20, 14, MUN], [40, 30, BUB], [120, 12, SWG], [140, 34, MUN], [100, 26, BUB], [64, 10, SWG]].map(([x, y, c], i) => (
        <rect key={i} x={x as number} y={y as number} width={5} height={8} fill={c as string} transform={`rotate(${i * 30} ${x} ${y})`} />
      ))}
      <rect x={50} y={72} width={60} height={30} fill={SWG} {...sk} />
      <text x={80} y={92} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff">MANAGER</text>
      <Girl x={80} y={44} s={0.95} />
      <path d="M66 50 l-10 -14 M94 50 l10 -14" stroke={INK} strokeWidth={2.4} />
      <circle cx={80} cy={66} r={5} fill={SUN} {...sk} />
    </Frame>
  ),
  datasci: () => (
    <Frame bg="#D2F6FF">
      <rect x={100} y={10} width={50} height={40} fill="#BFF1FF" {...sk} />
      <rect x={106} y={26} width={8} height={24} fill="#B39CFF" />
      <rect x={118} y={20} width={8} height={30} fill={BUB} />
      <circle cx={138} cy={34} r={7} fill="#3FB56B" />
      <rect x={14} y={24} width={70} height={46} rx={4} fill="#fff" {...sk} />
      {[[24, 60], [32, 52], [40, 56], [48, 44], [56, 40], [64, 34], [72, 30]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={2.4} fill={MUN} />)}
      <path d="M22 62 L76 28" stroke={BUB} strokeWidth={1.8} strokeDasharray="3 2" />
      <rect x={0} y={88} width={160} height={22} fill="#C9C4E8" {...sk} />
      <Boy x={110} y={74} s={0.75} />
      <text x={48} y={82} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">Feb 2025: Data Scientist</text>
    </Frame>
  ),
  mle: () => (
    <Frame bg="#E6DCFF">
      {[[30, 30], [30, 60], [30, 90], [72, 44], [72, 76], [114, 60]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill={i === 5 ? SUN : i > 2 ? MUN : BUB} {...sk} />)}
      <path d="M37 30 L65 44 M37 30 L65 76 M37 60 L65 44 M37 60 L65 76 M37 90 L65 44 M37 90 L65 76 M79 44 L107 60 M79 76 L107 60" stroke={INK} strokeWidth={1.2} />
      <g className="wiggle"><circle cx={138} cy={24} r={10} fill="#9AA4C8" {...sk} /><circle cx={138} cy={24} r={4} fill="#fff" {...sk} /></g>
      <Boy x={140} y={76} s={0.75} />
      <text x={80} y={104} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">model.fit(love)</text>
    </Frame>
  ),
  cooking: () => (
    <Frame bg="#FFF3D6">
      <rect x={0} y={74} width={160} height={36} fill="#7DD6F0" {...sk} />
      <rect x={0} y={70} width={160} height={6} fill="#fff" {...sk} />
      {[[24, "#FFE2A8", "dosa"], [62, SWG, "biryani"], [100, "#E8A86A", "vada pav"], [138, "#FFD6E7", "payasam"]].map(([x, c, n]) => (
        <g key={n as string}>
          <ellipse cx={x as number} cy={66} rx={14} ry={4} fill="#fff" {...sk} />
          <ellipse cx={x as number} cy={62} rx={9} ry={4} fill={c as string} {...sk} />
          <text x={x as number} y={90} textAnchor="middle" fontSize={6.5} fontWeight={800} fill={INK}>{n as string}</text>
        </g>
      ))}
      <Boy x={50} y={32} s={0.8} />
      <Girl x={110} y={32} s={0.8} />
      <path d="M48 20 l0 -12 M52 18 l0 -8" stroke="#9AA4C8" strokeWidth={1.6} />
      <rect x={72} y={14} width={16} height={10} rx={3} fill={INK} />
      <path d="M78 10 q-3 -5 0 -8 M84 10 q-3 -5 0 -8" fill="none" stroke="#9AA4C8" strokeWidth={1.4} />
      <Heart x={80} y={46} s={0.7} />
    </Frame>
  ),
  prep: () => (
    <Frame bg="#2E2160">
      <circle cx={140} cy={18} r={8} fill="#FFF3B0" {...sk} />
      <rect x={10} y={74} width={140} height={36} fill="#8A5A3B" {...sk} />
      <Boy x={44} y={50} s={0.85} />
      <Girl x={116} y={50} s={0.85} />
      <rect x={64} y={56} width={32} height={18} rx={2} fill="#fff" {...sk} />
      <text x={80} y={68} textAnchor="middle" fontSize={7} fontWeight={800} fill={MUN}>APPLY</text>
      <rect x={20} y={66} width={20} height={8} fill={BUB} {...sk} />
      <rect x={120} y={66} width={22} height={8} fill={SUN} {...sk} />
      <path d="M80 30 L72 46 L88 46Z" fill={SUN} fillOpacity={0.4} />
      <path d="M80 20 L80 30" stroke="#FFF3B0" strokeWidth={1.6} />
    </Frame>
  ),
  citi: () => (
    <Frame bg="#D6E8FF">
      <path d="M30 34 Q80 6 130 34" fill="none" stroke="#E0233A" strokeWidth={4} strokeLinecap="round" />
      <path d="M36 44 L80 30 L124 44Z" fill="#2F6FDE" {...sk} />
      <rect x={38} y={44} width={84} height={44} fill="#fff" {...sk} />
      {[48, 64, 80, 96, 112].map((x) => <rect key={x} x={x - 3} y={50} width={6} height={38} fill="#BFD8FF" {...sk} />)}
      <rect x={0} y={88} width={160} height={22} fill="#9AA4C8" {...sk} />
      <Girl x={140} y={72} s={0.7} />
      <text x={80} y={102} textAnchor="middle" fontSize={7} fontWeight={800} fill={INK}>Data Scientist, bank edition</text>
    </Frame>
  ),
  nyc: () => (
    <Frame bg="#1E2A5C">
      <circle cx={24} cy={20} r={8} fill="#FFF3B0" {...sk} />
      {[[50, 14], [90, 10], [140, 18]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={1.5} fill="#FFF3B0" />)}
      <rect x={60} y={30} width={18} height={58} fill="#5C6B9A" {...sk} />
      <path d="M64 30 L69 12 L74 30Z" fill="#9AA4C8" {...sk} />
      <rect x={80} y={44} width={20} height={44} fill="#7B5EA7" {...sk} />
      <rect x={102} y={36} width={16} height={52} fill="#3E4C86" {...sk} />
      {[64, 84, 106].map((x) => [52, 64, 76].map((y) => <rect key={x + "-" + y} x={x} y={y} width={4} height={4} fill={SUN} />))}
      <path d="M134 88 L136 58 L144 58 L146 88Z" fill="#5DC9A8" {...sk} />
      <circle cx={140} cy={52} r={5} fill="#5DC9A8" {...sk} />
      <path d="M140 46 L138 38 M142 46 L146 40" stroke="#5DC9A8" strokeWidth={2} />
      <rect x={0} y={88} width={160} height={22} fill="#4A4F6A" {...sk} />
      <rect x={10} y={80} width={30} height={12} rx={3} fill={SUN} {...sk} />
      <circle cx={16} cy={93} r={3} fill={INK} /><circle cx={34} cy={93} r={3} fill={INK} />
      <Boy x={50} y={70} s={0.7} />
    </Frame>
  ),
  blrLD: () => (
    <Frame bg="#FFE9B8">
      <circle cx={136} cy={20} r={10} fill={SUN} {...sk} />
      <rect x={10} y={40} width={40} height={50} fill="#FFB3C8" {...sk} />
      <rect x={16} y={48} width={12} height={12} fill="#BFF1FF" {...sk} />
      <rect x={32} y={48} width={12} height={12} fill="#BFF1FF" {...sk} />
      <circle cx={108} cy={44} r={20} fill="#FF5A36" {...sk} />
      <rect x={105} y={60} width={6} height={30} fill="#9A5B32" {...sk} />
      <rect x={0} y={90} width={160} height={20} fill="#7BD66B" {...sk} />
      <Girl x={72} y={68} s={0.8} />
      <rect x={80} y={66} width={7} height={12} rx={2} fill={INK} />
      <text x={70} y={30} fontSize={7} fontWeight={800} fill={INK} textAnchor="middle">holding the fort</text>
    </Frame>
  ),
  clocks: () => (
    <Frame bg="#FFF6C9">
      <rect x={0} y={0} width={80} height={110} fill="#2E2160" />
      <circle cx={18} cy={18} r={7} fill="#FFF3B0" />
      <circle cx={21} cy={16} r={6} fill="#2E2160" />
      <circle cx={142} cy={18} r={9} fill={SUN} stroke={INK} strokeWidth={1.6} />
      <Clock x={40} y={52} h={11} m={30} night />
      <Clock x={120} y={52} h={9} m={0} night={false} />
      <text x={40} y={86} textAnchor="middle" fontSize={8} fontWeight={800} fill="#FFF3B0">NYC 11:30 pm</text>
      <text x={120} y={86} textAnchor="middle" fontSize={8} fontWeight={800} fill={INK}>BLR 9:00 am</text>
      <rect x={58} y={94} width={44} height={12} rx={6} fill={MUN} {...sk} />
      <text x={80} y={102.5} textAnchor="middle" fontSize={7} fontWeight={800} fill="#fff">+9h 30m</text>
    </Frame>
  ),
  videocall: () => (
    <Frame bg="#D2F6FF">
      <circle cx={80} cy={96} r={38} fill="#2BB3E8" {...sk} />
      <path d="M52 80 Q62 70 72 80 Q70 92 58 90Z M92 74 Q104 68 110 82 Q100 90 92 84Z" fill="#7BD66B" {...sk} />
      <path d="M36 40 Q80 -4 124 40" fill="none" stroke={MUN} strokeWidth={2} strokeDasharray="4 4" />
      <g className="floaty"><Heart x={80} y={18} s={1} /></g>
      <rect x={6} y={40} width={44} height={30} rx={3} fill={INK} {...sk} />
      <rect x={10} y={44} width={36} height={22} fill="#FFD6E7" />
      <Girl x={28} y={54} s={0.5} />
      <path d="M2 70 L54 70 L50 76 L6 76Z" fill="#C9C4E8" {...sk} />
      <rect x={118} y={32} width={26} height={44} rx={5} fill={INK} {...sk} />
      <rect x={121} y={37} width={20} height={34} fill="#BFF1FF" />
      <Boy x={131} y={50} s={0.5} />
      <text x={28} y={88} fontSize={6} fontWeight={800} fill={INK} textAnchor="middle">his screen</text>
      <text x={131} y={88} fontSize={6} fontWeight={800} fill={INK} textAnchor="middle">her screen</text>
    </Frame>
  ),
  reunion: () => (
    <Frame bg="#FFE0EE">
      <path d="M10 30 L40 24 L46 14 L50 22 L70 18 L66 26 L44 32 L30 36Z" fill="#fff" {...sk} />
      <path d="M74 20 q10 10 14 26" fill="none" stroke={INK} strokeDasharray="3 3" strokeWidth={1.2} />
      <rect x={104} y={10} width={48} height={16} rx={3} fill={BUB} {...sk} />
      <text x={128} y={21} textAnchor="middle" fontSize={7} fontWeight={800} fill="#fff">ARRIVALS</text>
      <rect x={0} y={88} width={160} height={22} fill="#C9C4E8" {...sk} />
      <rect x={30} y={74} width={14} height={18} rx={3} fill={SUN} {...sk} />
      <Boy x={74} y={62} s={1} />
      <Girl x={90} y={62} s={1} />
      <path d="M64 74 Q82 86 100 74" fill="none" stroke={INK} strokeWidth={2.4} />
      <Heart x={82} y={42} s={1} />
      <Heart x={112} y={48} s={0.6} fill={SUN} />
      <Heart x={52} y={46} s={0.6} fill={BUB} />
    </Frame>
  ),
  mehendi: () => (
    <Frame bg="#E9F7C6">
      {[48, 112].map((x, i) => (
        <g key={x} transform={`rotate(${i ? 12 : -12} ${x} 60)`}>
          <path d={`M${x - 16} 100 L${x - 16} 54 Q${x - 16} 44 ${x - 10} 44 L${x - 10} 22 Q${x - 6} 18 ${x - 4} 22 L${x - 4} 40 L${x - 2} 16 Q${x + 2} 12 ${x + 4} 16 L${x + 4} 40 L${x + 8} 20 Q${x + 12} 18 ${x + 12} 24 L${x + 12} 46 L${x + 18} 38 Q${x + 24} 40 ${x + 20} 48 L${x + 14} 70 L${x + 14} 100Z`} fill={SKIN} {...sk} />
          <circle cx={x} cy={64} r={8} fill="none" stroke="#B5531D" strokeWidth={1.6} />
          <circle cx={x} cy={64} r={3} fill="#B5531D" />
          {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={x + Math.cos(a / 57.3) * 12} cy={64 + Math.sin(a / 57.3) * 12} r={1.4} fill="#B5531D" />)}
          <path d={`M${x - 8} 84 Q${x} 78 ${x + 8} 84 M${x - 8} 90 Q${x} 84 ${x + 8} 90`} fill="none" stroke="#B5531D" strokeWidth={1.4} />
        </g>
      ))}
      <text x={80} y={16} textAnchor="middle" fontSize={8} fontWeight={800} fill={INK}>find "B" in the mehendi</text>
    </Frame>
  ),
  baraat: () => (
    <Frame bg="#3A1E52">
      <Firework x={22} y={20} c={SUN} />
      <Firework x={140} y={16} c="#FF6FA5" />
      <path d="M0 30 Q40 40 80 30 T160 30" fill="none" stroke="#FFF3B0" strokeWidth={1} />
      {[10, 30, 50, 70, 90, 110, 130, 150].map((x, i) => <circle key={x} cx={x} cy={33 + (i % 2) * 3} r={2} fill={i % 2 ? SUN : "#FF6FA5"} />)}
      <rect x={0} y={92} width={160} height={18} fill="#5C3A7A" {...sk} />
      <Groom x={56} y={54} s={1} />
      <Boy x={118} y={58} s={0.8} />
      <rect x={104} y={78} width={28} height={16} rx={6} fill={SWG} {...sk} />
      <path d="M108 78 L108 94 M128 78 L128 94" stroke={GOLD} strokeWidth={2} />
      <path d="M100 70 l-6 -8 M136 70 l6 -8" stroke={SUN} strokeWidth={2} strokeLinecap="round" />
      <text x={118} y={106} textAnchor="middle" fontSize={7} fontWeight={800} fill="#FFF3B0">dhol!</text>
    </Frame>
  ),
  pheras: () => (
    <Frame bg="#FFE6CC">
      <ellipse cx={80} cy={78} rx={56} ry={18} fill="none" stroke={MUN} strokeWidth={1.8} strokeDasharray="5 4" />
      <rect x={68} y={76} width={24} height={12} fill="#B5651D" {...sk} />
      <Flame x={80} y={74} s={0.9} />
      <Groom x={36} y={48} s={0.85} />
      <Bride x={126} y={48} s={0.85} />
      <path d="M44 72 Q80 100 118 72" fill="none" stroke="#FF6FA5" strokeWidth={2.4} />
      <text x={80} y={18} textAnchor="middle" fontSize={8} fontWeight={800} fill={INK}>7 rounds, 7 promises</text>
    </Frame>
  ),
};
