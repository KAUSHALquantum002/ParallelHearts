import { motion } from "framer-motion";
import { INK, SUN, MUN } from "./scenes";

const LETTERS = {
  marathi: ["म", "रा", "ठी", "आई", "अ", "घर"],
  telugu: ["తె", "లు", "గు", "అమ్మ", "అ", "ఇల్లు"],
};

export function ScriptDrift({ script }: { script: "marathi" | "telugu" }) {
  const font = script === "marathi" ? "'Noto Sans Devanagari'" : "'Noto Sans Telugu'";
  const color = script === "marathi" ? "text-bub" : "text-mun";
  return (
    <div aria-hidden className="pointer-events-none absolute -inset-x-1 -top-4 bottom-0 overflow-hidden">
      {LETTERS[script].slice(0, 4).map((l, i) => (
        <motion.span
          key={l}
          className={`absolute ${color} font-bold select-none`}
          style={{ fontFamily: font, left: `${[6, 70, 18, 78][i]}%`, top: `${[2, 30, 62, 88][i]}%`, fontSize: 14 + (i % 2) * 6 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.16, y: [0, -8, 0] }}
          viewport={{ once: true }}
          transition={{ opacity: { duration: 1.2 }, y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" } }}
        >
          {l}
        </motion.span>
      ))}
    </div>
  );
}

export function BangaloreBand() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="w-full max-w-md mt-4 rounded-[18px] sticker overflow-hidden"
    >
      <svg viewBox="0 0 400 140" className="w-full h-auto block" role="img" aria-label="Bengaluru skyline">
        <rect width={400} height={140} fill="#FFE9B8" />
        <circle cx={350} cy={30} r={14} fill={SUN} stroke={INK} strokeWidth={2} />
        <g stroke={INK} strokeWidth={2} strokeLinejoin="round">
          <rect x={120} y={60} width={160} height={50} fill="#F7E3C0" />
          <rect x={170} y={44} width={60} height={16} fill="#F7E3C0" />
          <path d="M180 44 Q200 6 220 44Z" fill="#E8C990" />
          <path d="M200 10 L200 0" />
          {[132, 148, 164, 236, 252, 268, 184, 200, 216].map((x) => <rect key={x} x={x - 3} y={68} width={6} height={42} fill="#fff" />)}
          <path d="M150 60 Q156 50 162 60 M238 60 Q244 50 250 60" fill="#E8C990" />
          <rect x={20} y={50} width={30} height={60} fill="#B39CFF" />
          <rect x={56} y={66} width={26} height={44} fill="#7DD6F0" />
          <rect x={320} y={56} width={30} height={54} fill="#FFB3C8" />
          <rect x={354} y={70} width={30} height={40} fill="#7DD6F0" />
          {[95, 300].map((x) => (
            <g key={x}>
              <rect x={x - 3} y={84} width={6} height={26} fill="#9A5B32" />
              <circle cx={x} cy={74} r={18} fill="#FF5A36" />
              <circle cx={x - 8} cy={70} r={3} fill={SUN} stroke="none" />
              <circle cx={x + 6} cy={78} r={3} fill={SUN} stroke="none" />
            </g>
          ))}
          <rect x={0} y={110} width={400} height={8} fill="#C9C4E8" />
          {[40, 140, 240, 340].map((x) => <rect key={x} x={x} y={118} width={8} height={22} fill="#C9C4E8" />)}
        </g>
        <motion.g initial={{ x: -260 }} animate={{ x: 420 }} transition={{ duration: 9, repeat: Infinity, ease: "linear" }}>
          <rect x={0} y={96} width={120} height={14} rx={5} fill="#8E44AD" stroke={INK} strokeWidth={2} />
          {[10, 34, 58, 82].map((x) => <rect key={x} x={x} y={99} width={16} height={6} fill="#FFF3D6" />)}
        </motion.g>
        <text x={200} y={134} textAnchor="middle" fontFamily="Baloo 2" fontWeight={800} fontSize={13} fill={MUN}>Bengaluru, mid 2025</text>
      </svg>
    </motion.div>
  );
}

export function Petals() {
  const petals = Array.from({ length: 16 }, (_, i) => ({ x: (i * 23) % 100, d: (i % 6) * 0.7, c: i % 3 === 0 ? "#FF6FA5" : i % 3 === 1 ? SUN : "#FF7A1A" }));
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p, i) => (
        <motion.span
          key={i}
          className="absolute top-0 h-3 w-2 rounded-[60%_10%_60%_10%]"
          style={{ left: `${p.x}%`, backgroundColor: p.c }}
          initial={{ y: -20, rotate: 0, opacity: 0 }}
          whileInView={{ y: 1400, rotate: 360, opacity: [0, 1, 1, 0] }}
          transition={{ duration: 9, delay: p.d, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}
