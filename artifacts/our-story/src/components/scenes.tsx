import type { ReactNode } from "react";

export const INK = "#3A1E52";
export const SKIN = "#F4BE8E";
export const BUB = "#0B98B8";
export const MUN = "#F2367F";
export const SUN = "#FFC22E";

type P = { x: number; y: number; s?: number };

export function Boy({ x, y, s = 1 }: P) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={1.6} strokeLinejoin="round">
      <rect x={-9} y={8} width={18} height={20} rx={7} fill={BUB} />
      <circle cx={0} cy={0} r={10} fill={SKIN} />
      <path d="M-10 -1 C-11 -12 9 -14 10 -3 C6 -8 0 -6 -3 -9 C-5 -5 -8 -4 -10 -1Z" fill={INK} />
      <circle cx={-3.5} cy={1} r={1.2} fill={INK} stroke="none" />
      <circle cx={3.5} cy={1} r={1.2} fill={INK} stroke="none" />
      <circle cx={-6} cy={4} r={1.8} fill="#FF8FA8" stroke="none" opacity={0.8} />
      <circle cx={6} cy={4} r={1.8} fill="#FF8FA8" stroke="none" opacity={0.8} />
      <path d="M-2 5 Q0 7 2 5" fill="none" strokeWidth={1.2} />
    </g>
  );
}

export function Girl({ x, y, s = 1 }: P) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={1.6} strokeLinejoin="round">
      <path d="M-11 0 C-13 14 -9 20 -6 20 L6 20 C9 20 13 14 11 0Z" fill={INK} />
      <path d="M-9 8 L9 8 L12 28 L-12 28Z" fill={MUN} />
      <circle cx={0} cy={0} r={10} fill={SKIN} />
      <path d="M-10.5 1 C-12 -13 12 -13 10.5 1 C7 -5 2 -7 0 -5 C-3 -7 -7 -5 -10.5 1Z" fill={INK} />
      <circle cx={0} cy={-12} r={4.5} fill={INK} />
      <circle cx={5} cy={-9} r={2.2} fill={SUN} />
      <circle cx={-3.5} cy={1.5} r={1.2} fill={INK} stroke="none" />
      <circle cx={3.5} cy={1.5} r={1.2} fill={INK} stroke="none" />
      <circle cx={-6} cy={4.5} r={1.8} fill="#FF8FA8" stroke="none" />
      <circle cx={6} cy={4.5} r={1.8} fill="#FF8FA8" stroke="none" />
      <path d="M-2 5.5 Q0 7.5 2 5.5" fill="none" strokeWidth={1.2} />
    </g>
  );
}

export function Heart({ x, y, s = 1, fill = MUN }: P & { fill?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 4 C-6 -2 -10 -6 -6 -9 C-3 -11 -1 -9 0 -7 C1 -9 3 -11 6 -9 C10 -6 6 -2 0 4Z"
      fill={fill}
      stroke={INK}
      strokeWidth={1.4}
    />
  );
}

export function Frame({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 160 110" className="w-full h-auto block" role="img">
      <rect x={1.5} y={1.5} width={157} height={107} rx={14} fill={bg} stroke={INK} strokeWidth={2.5} />
      <clipPath id="clip"><rect x={3} y={3} width={154} height={104} rx={12} /></clipPath>
      <g clipPath="url(#clip)">{children}</g>
    </svg>
  );
}

export const sk = { stroke: INK, strokeWidth: 1.6, strokeLinejoin: "round" as const };

export const baseScenes: Record<string, () => ReactNode> = {
  vizag: () => (
    <Frame bg="#BFF1FF">
      <circle cx={130} cy={22} r={11} fill={SUN} {...sk} />
      <path d="M0 62 Q30 30 62 58 Q75 45 90 60 L90 72 L0 72Z" fill="#5DD39E" {...sk} />
      <rect x={44} y={36} width={6} height={20} fill="#fff" {...sk} />
      <path d="M42 36 L47 29 L52 36Z" fill={MUN} {...sk} />
      <path d="M0 70 Q20 64 40 70 T80 70 T120 70 T160 70 L160 110 L0 110Z" fill="#2BB3E8" {...sk} />
      <path d="M0 90 L160 90 L160 110 L0 110Z" fill="#FFE2A8" {...sk} />
      <path d="M108 66 L140 66 L134 74 L114 74Z" fill="#fff" {...sk} />
      <rect x={120} y={56} width={10} height={10} fill={MUN} {...sk} />
      <Girl x={30} y={78} s={0.7} />
      <circle cx={52} cy={98} r={3} fill="#fff" {...sk} />
    </Frame>
  ),
  mumbai: () => (
    <Frame bg="#FFD9A0">
      <circle cx={28} cy={24} r={11} fill="#FF7A45" {...sk} />
      <path d="M70 70 L70 40 Q85 26 100 40 L100 70Z" fill="#F7E3C0" {...sk} />
      <path d="M80 70 L80 52 Q85 44 90 52 L90 70Z" fill="#E8A86A" {...sk} />
      <rect x={110} y={30} width={14} height={40} fill="#B39CFF" {...sk} />
      <rect x={126} y={42} width={12} height={28} fill="#7DD6F0" {...sk} />
      <rect x={140} y={22} width={14} height={48} fill={BUB} {...sk} />
      <rect x={52} y={46} width={14} height={24} fill="#FFB3C8" {...sk} />
      <rect x={4} y={70} width={70} height={12} rx={3} fill="#E23B3B" {...sk} />
      <rect x={10} y={73} width={8} height={5} fill="#FFF3D6" stroke="none" />
      <rect x={24} y={73} width={8} height={5} fill="#FFF3D6" stroke="none" />
      <rect x={38} y={73} width={8} height={5} fill="#FFF3D6" stroke="none" />
      <path d="M0 84 Q40 80 80 84 T160 84 L160 110 L0 110Z" fill="#2BB3E8" {...sk} />
      <Boy x={120} y={86} s={0.7} />
    </Frame>
  ),
  cityschool: () => (
    <Frame bg="#D6E8FF">
      <rect x={20} y={28} width={90} height={60} fill="#FFB86B" {...sk} />
      <rect x={52} y={14} width={26} height={16} fill="#E23B3B" {...sk} />
      <circle cx={65} cy={22} r={5} fill="#fff" {...sk} />
      {[30, 50, 70, 90].map((x) => <rect key={x} x={x} y={40} width={10} height={10} fill="#BFF1FF" {...sk} />)}
      {[30, 50, 70, 90].map((x) => <rect key={x} x={x} y={58} width={10} height={10} fill="#BFF1FF" {...sk} />)}
      <rect x={58} y={72} width={14} height={16} fill={INK} />
      <rect x={0} y={88} width={160} height={22} fill="#9AA4C8" {...sk} />
      <rect x={118} y={70} width={34} height={18} rx={5} fill={SUN} {...sk} />
      <Boy x={132} y={60} s={0.7} />
    </Frame>
  ),
  hillschool: () => (
    <Frame bg="#CFEFFF">
      <circle cx={130} cy={20} r={10} fill={SUN} {...sk} />
      <path d="M0 58 L34 27 L60 52 L93 20 L128 54 L160 34 L160 78 L0 78Z" fill="#78B98A" {...sk} />
      <path d="M0 66 L42 43 L69 62 L112 38 L160 63 L160 82 L0 82Z" fill="#A3D49C" {...sk} />
      <rect x={25} y={50} width={86} height={42} fill="#FFF0C2" {...sk} />
      <path d="M18 52 L68 33 L118 52Z" fill="#E86A3A" {...sk} />
      <rect x={60} y={68} width={16} height={24} fill={INK} />
      {[34, 48, 86, 100].map((x) => <rect key={x} x={x} y={60} width={9} height={10} fill="#BFF1FF" {...sk} />)}
      <rect x={0} y={92} width={160} height={18} fill="#9AA4C8" {...sk} />
      <Girl x={132} y={80} s={0.68} />
      <circle cx={144} cy={45} r={9} fill={SUN} {...sk} />
      <path d="M140 45 l3 3 l6 -7" fill="none" stroke={INK} strokeWidth={2} />
    </Frame>
  ),
  marks100: () => (
    <Frame bg="#FFE0EE">
      <rect x={58} y={18} width={84} height={76} rx={6} fill="#fff" {...sk} transform="rotate(4 100 56)" />
      <text x={100} y={64} textAnchor="middle" fontFamily="Baloo 2" fontWeight={800} fontSize={30} fill={MUN} transform="rotate(4 100 56)">100%</text>
      <path d="M76 78 L124 78" stroke={INK} strokeWidth={1.6} transform="rotate(4 100 56)" />
      <circle cx={135} cy={22} r={9} fill={SUN} {...sk} />
      <path d="M131 22 l3 3 l5 -6" fill="none" stroke={INK} strokeWidth={2} />
      <Girl x={30} y={62} s={1} />
      <path d="M14 46 l-6 -6 M46 46 l6 -6" stroke={INK} strokeWidth={2} />
    </Frame>
  ),
  marks986: () => (
    <Frame bg="#D2F6FF">
      <rect x={18} y={18} width={84} height={76} rx={6} fill="#fff" {...sk} transform="rotate(-4 60 56)" />
      <text x={60} y={64} textAnchor="middle" fontFamily="Baloo 2" fontWeight={800} fontSize={27} fill={BUB} transform="rotate(-4 60 56)">98.6%</text>
      <path d="M36 78 L84 78" stroke={INK} strokeWidth={1.6} transform="rotate(-4 60 56)" />
      <Boy x={130} y={62} s={1} />
      <path d="M114 46 l-6 -6 M146 46 l6 -6" stroke={INK} strokeWidth={2} />
    </Frame>
  ),
  jee: () => (
    <Frame bg="#2E2160">
      <circle cx={130} cy={22} r={10} fill="#FFF3B0" {...sk} />
      {[[20, 18], [60, 12], [96, 28], [150, 50]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={1.6} fill="#FFF3B0" />)}
      <rect x={10} y={76} width={140} height={34} fill="#8A5A3B" {...sk} />
      <rect x={20} y={58} width={40} height={8} fill={MUN} {...sk} />
      <rect x={24} y={50} width={36} height={8} fill={SUN} {...sk} />
      <rect x={18} y={66} width={44} height={10} fill={BUB} {...sk} />
      <path d="M110 60 L128 60 L126 76 L112 76Z" fill="#fff" {...sk} />
      <path d="M128 64 q6 0 6 5 q0 5 -6 5" fill="none" stroke={INK} strokeWidth={1.6} />
      <path d="M116 54 q-3 -5 0 -9 M122 54 q-3 -5 0 -9" fill="none" stroke="#fff" strokeWidth={1.4} />
      <rect x={70} y={60} width={30} height={16} rx={2} fill="#FFF3D6" {...sk} />
      <text x={85} y={72} textAnchor="middle" fontSize={8} fontWeight={800} fill={INK}>f(x)</text>
    </Frame>
  ),
  kalyani: () => (
    <Frame bg="#FFF0B8">
      <rect x={30} y={36} width={100} height={52} fill="#FF9EC0" {...sk} />
      <path d="M24 38 L80 14 L136 38Z" fill={MUN} {...sk} />
      {[42, 62, 92, 112].map((x) => <rect key={x} x={x} y={50} width={8} height={38} fill="#FFF3D6" {...sk} />)}
      <rect x={0} y={88} width={160} height={22} fill="#7BD66B" {...sk} />
      <path d="M62 30 L80 22 L98 30 L80 38Z" fill={INK} />
      <Girl x={80} y={78} s={0.6} />
    </Frame>
  ),
  bhagalpur: () => (
    <Frame bg="#C8F2E8">
      <rect x={30} y={36} width={100} height={52} fill="#7DD6F0" {...sk} />
      <path d="M24 38 L80 14 L136 38Z" fill={BUB} {...sk} />
      {[42, 62, 92, 112].map((x) => <rect key={x} x={x} y={50} width={8} height={38} fill="#FFF3D6" {...sk} />)}
      <rect x={0} y={88} width={160} height={22} fill="#7BD66B" {...sk} />
      <path d="M62 30 L80 22 L98 30 L80 38Z" fill={INK} />
      <Boy x={80} y={78} s={0.6} />
    </Frame>
  ),
  coding: () => (
    <Frame bg="#FFD6E7">
      <rect x={36} y={24} width={88} height={56} rx={5} fill="#2E2160" {...sk} />
      <path d="M48 38 l-6 6 l6 6 M112 38 l6 6 l-6 6" fill="none" stroke={SUN} strokeWidth={2.4} />
      <rect x={58} y={36} width={30} height={4} rx={2} fill={MUN} />
      <rect x={58} y={44} width={44} height={4} rx={2} fill="#7DD6F0" />
      <rect x={64} y={52} width={24} height={4} rx={2} fill="#7BD66B" />
      <rect x={58} y={60} width={36} height={4} rx={2} fill={MUN} />
      <path d="M26 80 L134 80 L144 92 L16 92Z" fill="#C9C4E8" {...sk} />
      <Girl x={20} y={50} s={0.7} />
    </Frame>
  ),
  research: () => (
    <Frame bg="#E6DCFF">
      <rect x={14} y={20} width={60} height={44} rx={4} fill="#fff" {...sk} />
      <path d="M20 56 L34 42 L46 50 L66 26" fill="none" stroke={MUN} strokeWidth={2.4} />
      <circle cx={66} cy={26} r={3} fill={SUN} {...sk} />
      <path d="M100 86 L132 86 M116 86 L116 72 M106 72 L126 72" stroke={INK} strokeWidth={2} />
      <rect x={110} y={34} width={10} height={36} rx={3} fill={BUB} {...sk} transform="rotate(-20 115 52)" />
      <circle cx={116} cy={30} r={6} fill={SUN} {...sk} />
      <rect x={0} y={90} width={160} height={20} fill="#B39CFF" {...sk} />
      <Boy x={48} y={82} s={0.7} />
    </Frame>
  ),
  bangaloreM: () => (
    <Frame bg="#FFE4C4">
      <rect x={10} y={40} width={24} height={50} fill="#B39CFF" {...sk} />
      <rect x={36} y={26} width={22} height={64} fill={MUN} {...sk} />
      <rect x={100} y={34} width={26} height={56} fill="#7DD6F0" {...sk} />
      <rect x={128} y={50} width={24} height={40} fill={SUN} {...sk} />
      <circle cx={78} cy={52} r={16} fill="#3FB56B" {...sk} />
      <rect x={75} y={64} width={6} height={26} fill="#9A5B32" {...sk} />
      <circle cx={70} cy={46} r={3} fill="#C77DFF" stroke="none" />
      <circle cx={86} cy={52} r={3} fill="#C77DFF" stroke="none" />
      <rect x={0} y={90} width={160} height={20} fill="#9AA4C8" {...sk} />
      <Girl x={56} y={80} s={0.65} />
    </Frame>
  ),
  bangaloreB: () => (
    <Frame bg="#D2F6FF">
      <rect x={8} y={34} width={26} height={56} fill="#7DD6F0" {...sk} />
      <rect x={36} y={48} width={24} height={42} fill={SUN} {...sk} />
      <rect x={104} y={26} width={22} height={64} fill={BUB} {...sk} />
      <rect x={128} y={40} width={24} height={50} fill="#B39CFF" {...sk} />
      <circle cx={80} cy={52} r={16} fill="#3FB56B" {...sk} />
      <rect x={77} y={64} width={6} height={26} fill="#9A5B32" {...sk} />
      <circle cx={74} cy={48} r={3} fill="#C77DFF" stroke="none" />
      <rect x={0} y={90} width={160} height={20} fill="#9AA4C8" {...sk} />
      <Boy x={102} y={80} s={0.65} />
    </Frame>
  ),
  gym: () => (
    <Frame bg="#FFF0B8">
      <rect x={0} y={86} width={160} height={24} fill="#F7A072" {...sk} />
      <path d="M58 40 L102 40" stroke={INK} strokeWidth={3} />
      <rect x={50} y={30} width={8} height={20} rx={2} fill={BUB} {...sk} />
      <rect x={102} y={30} width={8} height={20} rx={2} fill={MUN} {...sk} />
      <Boy x={44} y={68} s={0.95} />
      <Girl x={116} y={68} s={0.95} />
      <g className="floaty"><Heart x={80} y={22} s={1.4} /></g>
      <path d="M70 16 l-6 -4 M90 16 l6 -4 M80 6 l0 -4" stroke={SUN} strokeWidth={2.4} strokeLinecap="round" />
    </Frame>
  ),
  couple: () => (
    <Frame bg="#FFD6E7">
      <circle cx={80} cy={50} r={36} fill="#FFF3D6" {...sk} />
      <Boy x={66} y={56} s={1} />
      <Girl x={94} y={56} s={1} />
      <Heart x={80} y={28} s={1.1} />
      <Heart x={24} y={30} s={0.8} fill={SUN} />
      <Heart x={140} y={80} s={0.8} fill={BUB} />
    </Frame>
  ),
  bike: () => (
    <Frame bg="#BFF1FF">
      <path d="M0 70 Q40 40 80 60 T160 50 L160 110 L0 110Z" fill="#7BD66B" {...sk} />
      <path d="M0 92 L160 84 L160 100 L0 108Z" fill="#9AA4C8" {...sk} />
      <circle cx={52} cy={88} r={10} fill="#fff" {...sk} />
      <circle cx={104} cy={86} r={10} fill="#fff" {...sk} />
      <path d="M52 88 L72 72 L100 72 L104 86 M72 72 L80 84" fill="none" stroke={INK} strokeWidth={2.4} />
      <path d="M62 74 L96 70 L92 62 L66 66Z" fill="#E23B3B" {...sk} />
      <Girl x={70} y={46} s={0.7} />
      <Boy x={88} y={46} s={0.7} />
      <path d="M20 60 l-12 0 M24 68 l-14 0" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
    </Frame>
  ),
  dates: () => (
    <Frame bg="#2E2160">
      {[[20, 16], [140, 20], [110, 10], [40, 30]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={1.6} fill="#FFF3B0" />)}
      <path d="M10 20 Q80 40 150 20" fill="none" stroke="#FFF3B0" strokeWidth={1} />
      {[30, 55, 80, 105, 130].map((x) => <circle key={x} cx={x} cy={26 + (x === 80 ? 4 : 2)} r={3} fill={SUN} />)}
      <rect x={30} y={78} width={100} height={8} rx={3} fill="#FFF3D6" {...sk} />
      <rect x={76} y={64} width={8} height={14} fill="#fff" {...sk} />
      <path d="M80 58 q3 -4 0 -6 q-3 2 0 6" fill={SUN} />
      <Boy x={48} y={62} s={0.85} />
      <Girl x={112} y={62} s={0.85} />
      <Heart x={80} y={44} s={0.9} />
    </Frame>
  ),
  badminton: () => (
    <Frame bg="#D7FFC9">
      <rect x={0} y={84} width={160} height={26} fill="#3FB56B" {...sk} />
      <path d="M80 50 L80 86" stroke={INK} strokeWidth={2} />
      <rect x={70} y={50} width={20} height={14} fill="url(#net)" stroke={INK} strokeWidth={1.4} />
      <defs><pattern id="net" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0 L4 4 M4 0 L0 4" stroke={INK} strokeWidth={0.5} /></pattern></defs>
      <Boy x={34} y={64} s={0.9} />
      <Girl x={126} y={64} s={0.9} />
      <path d="M48 64 l10 -14" stroke={INK} strokeWidth={2} />
      <ellipse cx={60} cy={46} rx={5} ry={7} fill="#fff" {...sk} />
      <path d="M112 64 l-10 -14" stroke={INK} strokeWidth={2} />
      <ellipse cx={100} cy={46} rx={5} ry={7} fill="#fff" {...sk} />
      <path d="M78 24 l6 0 l-3 6Z" fill="#fff" {...sk} />
      <path d="M64 34 Q80 10 96 30" fill="none" stroke={INK} strokeDasharray="3 3" strokeWidth={1.2} />
    </Frame>
  ),
  tt: () => (
    <Frame bg="#FFE0C2">
      <rect x={24} y={62} width={112} height={12} fill={BUB} {...sk} />
      <path d="M80 54 L80 74" stroke="#fff" strokeWidth={2} />
      <path d="M36 74 L36 98 M124 74 L124 98" stroke={INK} strokeWidth={2.4} />
      <Boy x={22} y={40} s={0.85} />
      <Girl x={138} y={40} s={0.85} />
      <circle cx={34} cy={56} r={6} fill="#E23B3B" {...sk} />
      <circle cx={126} cy={56} r={6} fill="#E23B3B" {...sk} />
      <circle cx={92} cy={34} r={3.4} fill="#fff" {...sk} />
      <path d="M44 50 Q70 20 88 34" fill="none" stroke={INK} strokeDasharray="3 3" strokeWidth={1.2} />
    </Frame>
  ),
  gaming: () => (
    <Frame bg="#3A1E52">
      <rect x={30} y={16} width={100} height={52} rx={4} fill="#1A0F2E" {...sk} />
      <rect x={38} y={24} width={84} height={36} fill="#7B2CBF" />
      <path d="M46 52 L62 36 L72 46 L84 32 L114 52Z" fill={BUB} />
      <circle cx={104} cy={32} r={5} fill={SUN} />
      <text x={80} y={30} textAnchor="middle" fontSize={7} fontWeight={800} fill="#fff">VICTORY</text>
      <rect x={20} y={86} width={120} height={24} fill="#5C3A7A" {...sk} />
      <Boy x={56} y={84} s={0.75} />
      <Girl x={104} y={84} s={0.75} />
      <rect x={62} y={96} width={14} height={7} rx={3} fill={BUB} {...sk} />
      <rect x={86} y={96} width={14} height={7} rx={3} fill={MUN} {...sk} />
    </Frame>
  ),
};
