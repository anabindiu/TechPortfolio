import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

/*
 * Illustrated places from Ana's story. Every scene shares one coordinate space:
 * 1600 x 900, with the floor Ana walks on at y = 780. Backgrounds run from
 * x = -120 to 1720 so neighbouring scenes can cross-fade into each other.
 */

export const FLOOR = 780;
const L = -120;
const W = 1840;

type SceneProps = { id: string };

function Floor({ id, top, bottom, line }: { id: string; top: string; bottom: string; line?: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-floor`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={L} y={FLOOR - 20} width={W} height={140} fill={`url(#${id}-floor)`} />
      {line ? <rect x={L} y={FLOOR - 22} width={W} height={4} fill={line} /> : null}
    </g>
  );
}

function Glow({ id, cx, cy, r, color, opacity = 0.6 }: { id: string; cx: number; cy: number; r: number; color: string; opacity?: number }) {
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
    </g>
  );
}

/** A simple background person, seen from the side or back. */
function Person({
  x,
  y,
  s = 1,
  shirt,
  hair,
  skin = "#e9bfa3",
  pants = "#3a3f52",
  long = false,
  seated = false,
  back = false,
}: {
  x: number;
  y: number;
  s?: number;
  shirt: string;
  hair: string;
  skin?: string;
  pants?: string;
  long?: boolean;
  seated?: boolean;
  back?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {long ? <path d="M-20 -196 Q0 -224 20 -196 L24 -130 L-24 -130 Z" fill={hair} /> : null}
      {seated ? (
        <g>
          <path d="M-16 -100 L22 -100 L24 -86 L-16 -86 Z" fill={pants} />
          <path d="M14 -98 L22 -98 L26 -40 L16 -40 Z" fill={pants} />
          <path d="M12 -44 L34 -44 L34 -36 L12 -36 Z" fill="#2a2a30" />
        </g>
      ) : (
        <g>
          <path d="M-12 -104 L-1 -104 L-3 -4 L-12 -4 Z" fill={pants} />
          <path d="M1 -104 L12 -104 L12 -4 L3 -4 Z" fill={pants} />
          <path d="M-14 -6 L0 -6 L0 0 L-14 0 Z M2 -6 L18 -6 L18 0 L2 0 Z" fill="#2a2a30" />
        </g>
      )}
      <path d={`M-22 ${seated ? -96 : -100} Q-24 -150 -16 -170 Q0 -178 16 -170 Q24 -150 22 ${seated ? -96 : -100} Z`} fill={shirt} />
      <rect x="-6" y="-182" width="12" height="14" fill={skin} />
      <ellipse cx="0" cy="-198" rx="17" ry="19" fill={back ? hair : skin} />
      {!back ? <path d="M-17 -200 Q-16 -222 2 -220 Q18 -218 17 -202 Q8 -212 -4 -208 Q-12 -206 -17 -200 Z" fill={hair} /> : null}
      {!back ? <circle cx="8" cy="-198" r="1.8" fill="#2a1d18" /> : null}
    </g>
  );
}

function Window({ x, y, w, h, sky, frame = "#fff", children }: { x: number; y: number; w: number; h: number; sky: string; frame?: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx="4" fill={frame} />
      <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <rect width={w} height={h} fill={sky} />
        {children}
      </svg>
      <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill={frame} />
      <rect x={x} y={y + h / 2 - 4} width={w} height="8" fill={frame} />
    </g>
  );
}

/* 1. Baby Ana in a Romanian living room, watching an animated castle on the TV. */
function Baby({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f4e2c8" />
          <stop offset="1" stopColor="#e9cfae" />
        </linearGradient>
        <pattern id={`${id}-paper`} width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M30 6 Q38 18 30 30 Q22 18 30 6 Z M0 36 Q8 48 0 60 M60 36 Q52 48 60 60" fill="#e2c39e" opacity="0.55" />
        </pattern>
        <linearGradient id={`${id}-screen`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1b2a5c" />
          <stop offset="0.65" stopColor="#4b4b9a" />
          <stop offset="1" stopColor="#e7a5c4" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-wall)`} />
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-paper)`} />
      {/* Window with lace curtains and soft daylight */}
      <Window x={120} y={170} w={260} h={330} sky="#cfe6f4">
        <rect y="220" width="260" height="110" fill="#b7d3a0" />
        <rect x="20" y="120" width="70" height="110" fill="#e8dccb" />
        <rect x="150" y="90" width="90" height="140" fill="#dfd2bf" />
      </Window>
      <path d="M100 150 Q140 330 110 520 L200 520 Q230 330 180 150 Z" fill="#fffdf8" opacity="0.88" />
      <path d="M400 150 Q360 330 390 520 L300 520 Q270 330 320 150 Z" fill="#fffdf8" opacity="0.88" />
      <path d="M110 170 Q150 340 120 510 M140 170 Q170 340 150 510 M390 170 Q350 340 380 510" stroke="#efe6d8" strokeWidth="3" fill="none" />
      <rect x="90" y="140" width="320" height="14" rx="6" fill="#b48a5a" />
      {/* Polished wooden wall unit, the centrepiece of so many Romanian living rooms */}
      <rect x="700" y="210" width="760" height="570" fill="#8a5631" />
      <rect x="700" y="210" width="760" height="22" fill="#6e4224" />
      <rect x="720" y="250" width="160" height="230" fill="#a9c4cf" opacity="0.55" stroke="#6e4224" strokeWidth="8" />
      <rect x="1280" y="250" width="160" height="230" fill="#a9c4cf" opacity="0.55" stroke="#6e4224" strokeWidth="8" />
      <g fill="#fdf6ec" stroke="#c9a77c" strokeWidth="2">
        <path d="M740 470 Q750 420 770 470 Z" />
        <path d="M790 470 Q805 400 820 470 Z" />
        <path d="M1300 470 Q1320 410 1340 470 Z" />
        <circle cx="1395" cy="445" r="22" />
      </g>
      <rect x="720" y="520" width="720" height="240" fill="#7a4a29" />
      <rect x="740" y="540" width="200" height="200" rx="4" fill="#8a5631" stroke="#5f381e" strokeWidth="3" />
      <rect x="1220" y="540" width="200" height="200" rx="4" fill="#8a5631" stroke="#5f381e" strokeWidth="3" />
      <circle cx="925" cy="640" r="5" fill="#d9b26a" />
      <circle cx="1235" cy="640" r="5" fill="#d9b26a" />
      {/* CRT television */}
      <Glow id={`${id}-tvglow`} cx={1035} cy={545} r={300} color="#c9b7ff" opacity={0.45} />
      <rect x="890" y="420" width="290" height="240" rx="26" fill="#3a3a40" />
      <rect x="905" y="434" width="200" height="190" rx="30" fill="#0e0e14" />
      <g className="wk-flicker">
        <svg x="914" y="444" width="182" height="170" viewBox="0 0 182 170">
          <rect width="182" height="170" fill={`url(#${id}-screen)`} />
          {/* A fairytale castle with fireworks */}
          <g fill="#f5edf8">
            <rect x="62" y="80" width="58" height="70" />
            <rect x="50" y="96" width="14" height="54" />
            <rect x="118" y="96" width="14" height="54" />
            <path d="M48 98 L57 70 L66 98 Z M116 98 L125 70 L134 98 Z M70 82 L91 34 L112 82 Z" fill="#9fb7ff" />
            <rect x="84" y="112" width="14" height="38" rx="7" fill="#4b4b9a" />
          </g>
          <rect y="146" width="182" height="24" fill="#6a5aa8" />
          <g className="wk-twinkle">
            <circle cx="30" cy="34" r="12" fill="none" stroke="#ffd36e" strokeWidth="2" strokeDasharray="3 4" />
            <circle cx="150" cy="40" r="15" fill="none" stroke="#ff9fd2" strokeWidth="2" strokeDasharray="3 4" />
          </g>
          <g fill="#fff" className="wk-twinkle-slow">
            <circle cx="20" cy="70" r="1.4" />
            <circle cx="160" cy="88" r="1.4" />
            <circle cx="120" cy="20" r="1.2" />
            <circle cx="64" cy="18" r="1.2" />
          </g>
          <path d="M20 128 Q60 108 100 118 T 170 112" stroke="#ffe7a6" strokeWidth="1.5" fill="none" strokeDasharray="2 5" />
        </svg>
      </g>
      <rect x="1118" y="450" width="46" height="150" rx="6" fill="#2b2b30" />
      <circle cx="1141" cy="480" r="9" fill="#55555d" />
      <circle cx="1141" cy="512" r="9" fill="#55555d" />
      <g fill="#1d1d22">
        <rect x="1126" y="540" width="30" height="5" rx="2" />
        <rect x="1126" y="552" width="30" height="5" rx="2" />
        <rect x="1126" y="564" width="30" height="5" rx="2" />
      </g>
      <path d="M990 420 L960 360 M1080 420 L1110 360" stroke="#555" strokeWidth="4" />
      <Floor id={id} top="#b77d4a" bottom="#8e5a31" />
      {/* Parquet + traditional rug */}
      <g stroke="#9a6438" strokeWidth="2" opacity="0.6">
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${L + i * 90} ${FLOOR - 20} L${L + i * 90 - 40} 900`} />
        ))}
      </g>
      <path d="M260 798 L1420 798 L1500 880 L180 880 Z" fill="#9c2533" />
      <path d="M300 808 L1400 808 L1466 868 L230 868 Z" fill="none" stroke="#e9c27a" strokeWidth="5" />
      <g fill="#1f3a6b">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${380 + i * 130} 838 l26 -18 l26 18 l-26 18 Z`} />
        ))}
      </g>
      {/* Toy blocks */}
      <g>
        <rect x="640" y="742" width="36" height="36" rx="4" fill="#f2b84b" />
        <text x="658" y="768" textAnchor="middle" fontSize="22" fontWeight="700" fill="#8a4c10">A</text>
        <rect x="680" y="748" width="30" height="30" rx="4" fill="#64a8d6" />
        <rect x="660" y="712" width="30" height="30" rx="4" fill="#e66f8a" />
      </g>
    </g>
  );
}

/* 2. The family computer: borrowing it to play Disney and dress-up games. */
function Games({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#dfe7ee" />
          <stop offset="1" stopColor="#c9d5df" />
        </linearGradient>
        <linearGradient id={`${id}-crt`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#efe8d8" />
          <stop offset="1" stopColor="#d8cfbb" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-wall)`} />
      <rect x={L} y="560" width={W} height="220" fill="#c3cfda" />
      <rect x={L} y="556" width={W} height="8" fill="#f1f4f7" />
      {/* Shelf with game CDs */}
      <rect x="760" y="210" width="440" height="14" fill="#a8774b" />
      <g>
        {["#e94f8a", "#3d7ee0", "#f2b84b", "#8f5bd6", "#e94f8a", "#53b37f", "#ff8a5c", "#3d7ee0", "#d0a2f7", "#f2b84b"].map((c, i) => (
          <rect key={i} x={780 + i * 22} y="150" width="18" height="60" rx="2" fill={c} />
        ))}
        <rect x="1010" y="160" width="70" height="50" rx="4" fill="#fff" stroke="#d1c7b8" />
        <circle cx="1045" cy="185" r="18" fill="#d8dce8" />
        <circle cx="1045" cy="185" r="5" fill="#fff" />
        <path d="M1110 210 L1130 150 L1160 150 L1150 210 Z" fill="#f6c8d9" />
      </g>
      {/* Calendar */}
      <rect x="300" y="200" width="140" height="170" rx="6" fill="#fff" stroke="#d8d2c6" />
      <rect x="300" y="200" width="140" height="40" rx="6" fill="#d3455b" />
      <g fill="#c8c2b6">
        {Array.from({ length: 20 }, (_, i) => (
          <rect key={i} x={312 + (i % 5) * 25} y={252 + Math.floor(i / 5) * 28} width="16" height="16" rx="2" />
        ))}
      </g>
      {/* Desk */}
      <rect x="700" y="610" width="640" height="26" rx="4" fill="#9b6b43" />
      <rect x="720" y="636" width="24" height="144" fill="#7d5233" />
      <rect x="1296" y="636" width="24" height="144" fill="#7d5233" />
      {/* Beige CRT monitor */}
      <Glow id={`${id}-glow`} cx={1010} cy={460} r={260} color="#bfe3ff" opacity={0.45} />
      <rect x="860" y="330" width="300" height="250" rx="18" fill={`url(#${id}-crt)`} />
      <rect x="880" y="580" width="260" height="30" rx="6" fill="#d3c9b4" />
      <rect x="950" y="570" width="120" height="16" fill="#c7bda7" />
      <rect x="884" y="352" width="252" height="196" rx="10" fill="#1b1b22" />
      <g className="wk-flicker">
        <svg x="894" y="362" width="232" height="176" viewBox="0 0 232 176">
          <rect width="232" height="176" fill="#7cc7f2" />
          {/* Game window 1: a castle adventure */}
          <rect x="6" y="6" width="120" height="96" rx="4" fill="#3d7ee0" />
          <rect x="6" y="6" width="120" height="12" rx="3" fill="#1d4fa8" />
          <path d="M20 96 L20 62 L30 50 L40 62 L40 70 L58 70 L58 50 L66 30 L74 50 L74 70 L92 70 L92 62 L102 50 L112 62 L112 96 Z" fill="#fdf2ff" />
          <rect x="60" y="78" width="12" height="18" rx="6" fill="#3d7ee0" />
          <circle cx="104" cy="30" r="8" fill="#ffe27a" className="wk-twinkle" />
          {/* Game window 2: pink dress-up game */}
          <rect x="110" y="44" width="116" height="126" rx="4" fill="#ffd4e6" />
          <rect x="110" y="44" width="116" height="12" rx="3" fill="#e94f8a" />
          <circle cx="146" cy="82" r="10" fill="#f5cbb2" />
          <path d="M136 80 Q146 64 156 80 L158 96 L134 96 Z" fill="#f2c94c" />
          <path d="M134 94 L158 94 L166 150 L126 150 Z" fill="#e94f8a" />
          <g>
            <rect x="178" y="64" width="20" height="24" rx="3" fill="#fff" stroke="#e94f8a" />
            <rect x="202" y="64" width="20" height="24" rx="3" fill="#fff" stroke="#e94f8a" />
            <rect x="178" y="94" width="20" height="24" rx="3" fill="#fff" stroke="#e94f8a" />
            <rect x="202" y="94" width="20" height="24" rx="3" fill="#fff" stroke="#e94f8a" />
            <path d="M184 70 L192 70 L194 84 L182 84 Z" fill="#8f5bd6" />
            <path d="M208 70 L216 70 L218 84 L206 84 Z" fill="#53b37f" />
            <path d="M184 100 L192 100 L194 114 L182 114 Z" fill="#3d7ee0" />
            <path d="M208 100 L216 100 L218 114 L206 114 Z" fill="#f2b84b" />
          </g>
          <rect x="178" y="128" width="44" height="14" rx="7" fill="#e94f8a" />
          <path d="M214 140 l6 14 l2 -6 l6 -2 Z" fill="#fff" stroke="#000" strokeWidth="0.8" className="wk-cursor" />
        </svg>
      </g>
      <circle cx="1130" cy="568" r="4" fill="#61d36c" />
      {/* Tower, keyboard, mouse, speakers */}
      <rect x="1190" y="430" width="110" height="180" rx="8" fill={`url(#${id}-crt)`} />
      <rect x="1206" y="452" width="78" height="14" rx="3" fill="#c7bda7" />
      <rect x="1206" y="476" width="78" height="14" rx="3" fill="#c7bda7" />
      <circle cx="1245" cy="560" r="8" fill="#c7bda7" />
      <rect x="760" y="520" width="60" height="90" rx="8" fill="#3a3a40" />
      <circle cx="790" cy="545" r="14" fill="#55555d" />
      <circle cx="790" cy="585" r="10" fill="#55555d" />
      <path d="M900 600 L1100 600 L1112 612 L888 612 Z" fill="#e5dcc8" />
      <ellipse cx="1150" cy="606" rx="16" ry="8" fill="#e5dcc8" />
      {/* Office chair */}
      <path d="M560 560 Q600 470 660 560 L650 660 L570 660 Z" fill="#3a5a8c" />
      <rect x="560" y="650" width="110" height="20" rx="8" fill="#2f4a74" />
      <rect x="608" y="670" width="14" height="80" fill="#555" />
      <path d="M560 760 L615 745 L670 760" stroke="#555" strokeWidth="8" fill="none" />
      <Floor id={id} top="#c9a37a" bottom="#a9825a" line="#e9e3d8" />
    </g>
  );
}

/* 3. A Romanian classroom: maths on the board, a doctor's dream on the desk. */
function MathClass({ id }: SceneProps) {
  return (
    <g>
      <rect x={L} y="0" width={W} height={FLOOR} fill="#efe5cf" />
      <rect x={L} y="520" width={W} height={260} fill="#9fb08a" />
      <rect x={L} y="516" width={W} height="8" fill="#7d8c69" />
      {/* Portrait frames above the board, as in many Romanian classrooms */}
      {[780, 900, 1020, 1140].map((x) => (
        <g key={x}>
          <rect x={x} y="120" width="80" height="100" fill="#c8a96e" />
          <rect x={x + 8} y="128" width="64" height="84" fill="#e8e0cf" />
          <ellipse cx={x + 40} cy="162" rx="16" ry="20" fill="#bfb3a0" />
          <path d={`M${x + 18} 212 Q${x + 40} 180 ${x + 62} 212 Z`} fill="#a89b86" />
        </g>
      ))}
      {/* Green chalkboard */}
      <rect x="740" y="250" width="520" height="300" rx="6" fill="#8a6239" />
      <rect x="756" y="264" width="488" height="272" fill="#2f5a46" />
      <rect x="756" y="264" width="488" height="272" fill="#3d6b55" opacity="0.4" />
      <g fill="none" stroke="#f3f1e6" strokeWidth="3" strokeLinecap="round" opacity="0.95">
        <path d="M790 310 L840 310 M815 290 L815 330" />
        <path d="M790 380 L940 380" />
        <path d="M1050 480 L1150 330 L1210 480 Z" />
        <path d="M1050 480 L1150 480" strokeDasharray="6 6" />
      </g>
      <g fill="#f3f1e6" fontFamily="'Comic Sans MS', 'Segoe Print', cursive" fontSize="30">
        <text x="860" y="322">x² − 5x + 6 = 0</text>
        <text x="790" y="430">x₁ = 2, x₂ = 3</text>
        <text x="790" y="500" fontSize="26">∆ = b² − 4ac</text>
        <text x="1128" y="320" fontSize="22">a</text>
        <text x="1190" y="410" fontSize="22">b</text>
        <text x="1090" y="410" fontSize="22">c</text>
      </g>
      <rect x="760" y="540" width="480" height="12" fill="#7a5431" />
      <rect x="980" y="532" width="40" height="8" rx="2" fill="#fff" />
      {/* Romanian flag */}
      <rect x="1310" y="180" width="6" height="280" fill="#7a5431" />
      <g>
        <rect x="1316" y="190" width="40" height="80" fill="#002b7f" />
        <rect x="1356" y="190" width="40" height="80" fill="#fcd116" />
        <rect x="1396" y="190" width="40" height="80" fill="#ce1126" />
      </g>
      {/* Window with radiator */}
      <Window x={150} y={180} w={300} h={300} sky="#bcdcf0" frame="#f5f1e8">
        <path d="M0 220 Q80 180 150 210 T 300 200 V 300 H 0 Z" fill="#8fb27a" />
        <rect x="40" y="120" width="80" height="100" fill="#d9cdb9" />
        <rect x="180" y="140" width="80" height="80" fill="#e5d8c4" />
      </Window>
      <g fill="#e6e1d6">
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={180 + i * 28} y="560" width="20" height="120" rx="6" />
        ))}
      </g>
      {/* Desks */}
      {[600, 1300].map((x) => (
        <g key={x}>
          <rect x={x} y="640" width="230" height="20" rx="3" fill="#b88a55" />
          <rect x={x + 12} y="660" width="12" height="120" fill="#5b5b62" />
          <rect x={x + 206} y="660" width="12" height="120" fill="#5b5b62" />
        </g>
      ))}
      {/* Toy stethoscope and an anatomy book: the doctor plan */}
      <path d="M640 630 Q660 590 690 610 Q720 630 700 640" stroke="#3f8c8a" strokeWidth="5" fill="none" />
      <circle cx="702" cy="636" r="9" fill="#c9ced6" stroke="#3f8c8a" strokeWidth="3" />
      <rect x="730" y="618" width="80" height="22" rx="2" fill="#c8435a" />
      <text x="770" y="634" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="700">ANATOMIE</text>
      <rect x="1330" y="624" width="90" height="16" fill="#f8f4ea" stroke="#d6cdb8" />
      <path d="M1340 632 H1410" stroke="#3d7ee0" />
      <g className="wk-dust" fill="#fff" opacity="0.7">
        <circle cx="1000" cy="520" r="2" />
        <circle cx="1012" cy="510" r="1.5" />
        <circle cx="994" cy="500" r="1.2" />
      </g>
      <Floor id={id} top="#b68b5c" bottom="#946a42" />
      <g stroke="#8a6138" strokeWidth="2" opacity="0.5">
        {Array.from({ length: 30 }, (_, i) => (
          <path key={i} d={`M${L} ${FLOOR + 8 + i * 4} L${L + W} ${FLOOR + 8 + i * 4}`} opacity={i % 3 === 0 ? 1 : 0} />
        ))}
      </g>
    </g>
  );
}

/* 4. Exhibition Road, London: the Natural History Museum, V&A and Science Museum. */
function London({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a9bccd" />
          <stop offset="1" stopColor="#dfe5ea" />
        </linearGradient>
        <pattern id={`${id}-bands`} width="40" height="36" patternUnits="userSpaceOnUse">
          <rect width="40" height="36" fill="#d7b48c" />
          <rect y="24" width="40" height="12" fill="#8fa2ab" />
        </pattern>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-sky)`} />
      <g className="wk-drift" fill="#f2f4f6" opacity="0.85">
        <ellipse cx="300" cy="120" rx="140" ry="34" />
        <ellipse cx="400" cy="100" rx="90" ry="30" />
        <ellipse cx="1200" cy="90" rx="160" ry="32" />
        <ellipse cx="1320" cy="110" rx="100" ry="26" />
      </g>
      {/* V&A lantern tower with its crown, far behind */}
      <g fill="#c9b7a2">
        <rect x="760" y="170" width="70" height="300" />
        <path d="M750 180 L795 110 L840 180 Z" />
        <path d="M775 110 Q795 70 815 110 Z" fill="#b8a48d" />
        <circle cx="795" cy="66" r="8" fill="#b8a48d" />
      </g>
      {/* Natural History Museum: terracotta bands and twin towers */}
      <g>
        <rect x={-80} y="330" width="720" height="450" fill={`url(#${id}-bands)`} />
        <rect x="140" y="170" width="70" height="210" fill={`url(#${id}-bands)`} />
        <rect x="330" y="170" width="70" height="210" fill={`url(#${id}-bands)`} />
        <path d="M134 176 L175 96 L216 176 Z M324 176 L365 96 L406 176 Z" fill="#6f7f86" />
        <path d="M210 330 L270 250 L330 330 Z" fill="#c9a37c" />
        <path d="M230 780 L230 520 Q270 450 310 520 L310 780 Z" fill="#5b4a3d" />
        <path d="M240 780 L240 530 Q270 470 300 530 L300 780 Z" fill="#3d3028" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={i}>
            <path d={`M${-40 + i * 80} 470 l0 -50 q20 -26 40 0 l0 50 Z`} fill="#6b7b84" opacity={i === 3 || i === 4 ? 0 : 1} />
            <path d={`M${-40 + i * 80} 640 l0 -60 q20 -26 40 0 l0 60 Z`} fill="#6b7b84" opacity={i === 3 || i === 4 ? 0 : 1} />
          </g>
        ))}
        <text x="270" y="400" textAnchor="middle" fontSize="20" fill="#5b4a3d" letterSpacing="3">NATURAL HISTORY MUSEUM</text>
      </g>
      {/* Science Museum: pale Portland stone */}
      <g>
        <rect x="900" y="260" width="620" height="520" fill="#e8e1d2" />
        <rect x="900" y="260" width="620" height="30" fill="#d8cfbd" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={930 + i * 86} y="320" width="50" height="260" fill="#7f95a6" opacity="0.85" />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={910 + i * 86} y="300" width="16" height="420" fill="#efe9dd" />
        ))}
        <rect x="1080" y="600" width="260" height="180" fill="#3b4a58" />
        <rect x="1090" y="610" width="240" height="170" fill="#5d7486" opacity="0.6" />
        <text x="1210" y="595" textAnchor="middle" fontSize="34" fontWeight="700" fill="#2c2c34" letterSpacing="6">SCIENCE MUSEUM</text>
        <rect x="960" y="380" width="44" height="160" fill="#2b77b9" />
        <rect x="1420" y="380" width="44" height="160" fill="#e94f8a" />
      </g>
      {/* Street: kerb, black cab, phone box, lamp */}
      <rect x={L} y="700" width={W} height="80" fill="#6c6f76" />
      <path d={`M${L} 740 H${L + W}`} stroke="#f2f2f2" strokeWidth="4" strokeDasharray="40 30" />
      <g>
        <path d="M640 720 L660 670 Q690 650 760 650 Q800 650 820 680 L870 690 Q880 700 880 720 Z" fill="#1d1d22" />
        <path d="M680 675 Q700 660 740 660 L745 690 L675 690 Z" fill="#8fb0c8" />
        <path d="M755 660 Q790 660 806 685 L755 690 Z" fill="#8fb0c8" />
        <rect x="745" y="642" width="30" height="10" rx="2" fill="#f2b84b" />
        <circle cx="690" cy="722" r="20" fill="#121216" />
        <circle cx="690" cy="722" r="9" fill="#9a9aa2" />
        <circle cx="830" cy="722" r="20" fill="#121216" />
        <circle cx="830" cy="722" r="9" fill="#9a9aa2" />
      </g>
      <g>
        <rect x="1560" y="560" width="70" height="220" fill="#c8102e" />
        <path d="M1556 566 Q1595 540 1634 566 Z" fill="#c8102e" />
        <rect x="1572" y="600" width="46" height="120" fill="#e9d9c6" opacity="0.7" />
        <text x="1595" y="586" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">TELEPHONE</text>
      </g>
      <rect x="560" y="430" width="8" height="350" fill="#2c2c34" />
      <path d="M548 430 L580 430 L574 400 L554 400 Z" fill="#2c2c34" />
      <rect x="556" y="404" width="16" height="22" fill="#f6e7a8" />
      <Floor id={id} top="#bdb7ad" bottom="#a29c92" />
      <g stroke="#a7a198" strokeWidth="2">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M${L + i * 80} ${FLOOR - 20} L${L + i * 80 - 30} 900`} />
        ))}
      </g>
      {/* Pigeons */}
      <g fill="#7d8590">
        <ellipse cx="900" cy="772" rx="14" ry="8" />
        <circle cx="912" cy="764" r="5" />
        <ellipse cx="960" cy="775" rx="12" ry="7" />
        <circle cx="950" cy="768" r="4.5" />
      </g>
    </g>
  );
}

/* 5. Inside the Science Museum: spacecraft overhead and an interactive screen. */
function ScienceMuseum({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-hall`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#141a2e" />
          <stop offset="1" stopColor="#273150" />
        </linearGradient>
        <linearGradient id={`${id}-floor2`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a4566" />
          <stop offset="1" stopColor="#1c2236" />
        </linearGradient>
        <linearGradient id={`${id}-beam`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-hall)`} />
      {/* Ceiling trusses */}
      <g stroke="#3b4668" strokeWidth="6">
        <path d={`M${L} 80 H${L + W}`} />
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M${L + i * 140} 80 L${L + i * 140 + 70} 20 L${L + i * 140 + 140} 80`} fill="none" />
        ))}
      </g>
      {/* Spotlight beams */}
      <path d="M420 80 L300 780 L560 780 Z" fill={`url(#${id}-beam)`} />
      <path d="M1040 80 L900 780 L1180 780 Z" fill={`url(#${id}-beam)`} />
      <path d="M1420 80 L1300 780 L1560 780 Z" fill={`url(#${id}-beam)`} />
      {/* A rocket and a satellite hang overhead */}
      <g className="wk-float">
        <path d="M620 120 L620 160" stroke="#555e7a" strokeWidth="2" />
        <path d="M560 160 L700 160 L740 190 L700 220 L560 220 Z" fill="#e8ecf4" />
        <path d="M560 160 L520 140 L520 240 L560 220 Z" fill="#c8102e" />
        <circle cx="660" cy="190" r="12" fill="#7fb8e6" />
        <path d="M740 190 L790 190" stroke="#f2b84b" strokeWidth="6" />
      </g>
      <g className="wk-float-slow">
        <path d="M1240 40 L1240 140" stroke="#555e7a" strokeWidth="2" />
        <rect x="1210" y="140" width="60" height="60" fill="#d8b04c" />
        <rect x="1110" y="155" width="90" height="30" fill="#2b4f9a" stroke="#8fb0e8" />
        <rect x="1280" y="155" width="90" height="30" fill="#2b4f9a" stroke="#8fb0e8" />
        <path d="M1240 200 L1240 230 L1220 250 M1240 230 L1260 250" stroke="#ccc" strokeWidth="3" fill="none" />
      </g>
      {/* Wall of glowing exhibit cases */}
      {[150, 330, 1290, 1470].map((x, i) => (
        <g key={x}>
          <rect x={x} y="380" width="140" height="240" rx="6" fill="#0d1222" stroke="#45527a" strokeWidth="3" />
          <rect x={x + 10} y="390" width="120" height="220" fill={["#1f3d5c", "#3a2350", "#1f4d48", "#4d3a1f"][i]} opacity="0.85" />
          <circle cx={x + 70} cy="480" r="30" fill={["#7fd3ff", "#e39bff", "#7fffd4", "#ffd27f"][i]} opacity="0.55" className="wk-pulse" />
          <rect x={x + 30} y="560" width="80" height="8" rx="2" fill="#8a96b8" />
        </g>
      ))}
      {/* Apollo-style capsule on a plinth */}
      <g>
        <rect x="1300" y="700" width="260" height="80" fill="#2e3756" />
        <path d="M1340 700 L1400 560 L1460 560 L1520 700 Z" fill="#b9a27a" />
        <path d="M1400 560 L1460 560 L1450 540 L1410 540 Z" fill="#8a7a5c" />
        <path d="M1360 680 L1500 680" stroke="#8a7a5c" strokeWidth="4" />
      </g>
      {/* The interactive screen */}
      <Glow id={`${id}-kglow`} cx={1020} cy={520} r={220} color="#6fe0ff" opacity={0.5} />
      <path d="M980 780 L990 640 L1050 640 L1060 780 Z" fill="#cfd6e6" />
      <rect x="900" y="430" width="240" height="210" rx="14" fill="#dfe4ee" />
      <rect x="914" y="444" width="212" height="182" rx="6" fill="#0a1e33" />
      <svg x="914" y="444" width="212" height="182" viewBox="0 0 212 182">
        <rect width="212" height="182" fill="#0c2740" />
        <g className="wk-orbit">
          <circle cx="106" cy="88" r="56" fill="none" stroke="#2f7fb8" strokeWidth="1.5" />
          <circle cx="106" cy="88" r="34" fill="none" stroke="#2f7fb8" strokeWidth="1.5" />
          <circle cx="162" cy="88" r="7" fill="#ffcf5c" />
          <circle cx="106" cy="54" r="5" fill="#7fd3ff" />
        </g>
        <circle cx="106" cy="88" r="16" fill="#ff8a5c" />
        <circle cx="70" cy="120" r="14" fill="#fff" opacity="0.3" className="wk-ripple" />
        <rect x="16" y="150" width="54" height="20" rx="10" fill="#2f7fb8" />
        <rect x="78" y="150" width="54" height="20" rx="10" fill="#3fbf9f" />
        <rect x="140" y="150" width="54" height="20" rx="10" fill="#e94f8a" />
        <text x="106" y="22" textAnchor="middle" fontSize="12" fill="#cfe9ff" fontWeight="700">TOUCH TO EXPLORE</text>
      </svg>
      <rect x="350" y="690" width="160" height="90" rx="6" fill="#26304c" />
      <text x="430" y="742" textAnchor="middle" fontSize="16" fill="#cfd6e6" letterSpacing="2">EXPLORING SPACE</text>
      {/* Visitors */}
      <Person x={1230} y={FLOOR} s={0.95} shirt="#5d7a5a" hair="#2a1d18" back />
      <Person x={180} y={FLOOR} s={1} shirt="#9a5b3a" hair="#c9a26a" long back />
      <Floor id={id} top="#3a4566" bottom="#1c2236" />
      <rect x={L} y={FLOOR - 20} width={W} height="120" fill="#7fd3ff" opacity="0.05" />
    </g>
  );
}

/* 6. Lake Louise: turquoise water, Victoria Glacier, red canoes. */
function LakeLouise({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7fb2e0" />
          <stop offset="1" stopColor="#d9ecf7" />
        </linearGradient>
        <linearGradient id={`${id}-lake`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4cc3c9" />
          <stop offset="1" stopColor="#1f8f9e" />
        </linearGradient>
        <linearGradient id={`${id}-rock`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#8d8f98" />
          <stop offset="1" stopColor="#5d6170" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-sky)`} />
      <g className="wk-drift" fill="#fff" opacity="0.8">
        <ellipse cx="300" cy="110" rx="120" ry="24" />
        <ellipse cx="1400" cy="80" rx="140" ry="26" />
      </g>
      {/* Victoria Glacier between Fairview and Big Beehive */}
      <path d="M560 520 L760 250 L880 300 L1020 170 L1180 290 L1320 240 L1560 520 Z" fill={`url(#${id}-rock)`} />
      <path d="M760 250 L880 300 L1020 170 L1180 290 L1320 240 L1350 300 L1250 330 L1180 360 L1100 320 L1000 380 L900 340 L820 360 L740 290 Z" fill="#f7fbff" />
      <path d="M920 340 Q1000 300 1100 330 L1140 430 Q1020 400 900 430 Z" fill="#e4f1fb" />
      <path d={`M${L} 560 L80 260 L200 330 L320 210 L560 520 Z`} fill="#6b6f7d" />
      <path d="M80 260 L200 330 L320 210 L360 260 L260 300 L180 360 Z" fill="#eef4f8" />
      <path d={`M1300 520 L1480 300 L1600 380 L${L + W} 300 L${L + W} 560 Z`} fill="#727684" />
      {/* Pine forests on both shores */}
      {Array.from({ length: 34 }, (_, i) => {
        const x = L + i * 56;
        if (x > 520 && x < 1360) return null;
        const h = 120 + ((i * 37) % 60);
        return <path key={i} d={`M${x} 600 L${x + 28} ${600 - h} L${x + 56} 600 Z`} fill={i % 2 ? "#1f4a3a" : "#28594a"} />;
      })}
      {/* Lake with reflections and shimmer */}
      <rect x={L} y="560" width={W} height="200" fill={`url(#${id}-lake)`} />
      <path d="M760 562 L1020 700 L1320 562 Z" fill="#f7fbff" opacity="0.18" />
      <g className="wk-shimmer" stroke="#c8f4f6" strokeWidth="3" strokeLinecap="round" opacity="0.7">
        <path d="M200 620 h60 M420 650 h40 M700 610 h80 M1100 640 h60 M1300 690 h50 M900 700 h70 M1500 620 h50" />
      </g>
      {/* Red canoes */}
      <g>
        <path d="M1000 640 Q1040 656 1100 640 Q1050 650 1000 640 Z" fill="#c8102e" />
        <path d="M1000 640 Q1050 662 1100 640" stroke="#8a0b20" strokeWidth="3" fill="none" />
        <path d="M1150 676 Q1190 690 1240 676 Q1195 684 1150 676 Z" fill="#c8102e" />
        <circle cx="1045" cy="630" r="7" fill="#2b2b33" />
        <path d="M1040 636 L1050 650" stroke="#f2b84b" strokeWidth="3" />
      </g>
      {/* Shore path and suitcase */}
      <Floor id={id} top="#c9b48f" bottom="#a68d66" />
      <path d={`M${L} ${FLOOR - 20} Q400 ${FLOOR - 32} 800 ${FLOOR - 20} T ${L + W} ${FLOOR - 22} V ${FLOOR - 16} H${L} Z`} fill="#5e8a4d" />
      <g>
        <rect x="610" y="686" width="70" height="92" rx="10" fill="#3f6e8c" />
        <rect x="630" y="672" width="30" height="16" rx="6" fill="none" stroke="#2f566e" strokeWidth="5" />
        <rect x="622" y="700" width="46" height="4" fill="#2f566e" />
        <g transform="translate(628 718)">
          <rect width="12" height="22" fill="#002b7f" />
          <rect x="12" width="12" height="22" fill="#fcd116" />
          <rect x="24" width="12" height="22" fill="#ce1126" />
        </g>
        <circle cx="622" cy="780" r="5" fill="#222" />
        <circle cx="668" cy="780" r="5" fill="#222" />
      </g>
    </g>
  );
}

/* 7. A Calgary high school hallway: lockers and pre-med classes. */
function HighSchool({ id }: SceneProps) {
  return (
    <g>
      <rect x={L} y="0" width={W} height={FLOOR} fill="#ebeef1" />
      <rect x={L} y="0" width={W} height="60" fill="#d9dde2" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={L + i * 160 + 40} y="14" width="100" height="30" rx="4" fill="#fbfdff" />
      ))}
      {/* Lockers */}
      {Array.from({ length: 11 }, (_, i) => {
        const x = -60 + i * 64;
        return (
          <g key={i}>
            <rect x={x} y="380" width="60" height="390" fill="#2f6aa3" />
            <rect x={x} y="380" width="60" height="390" fill="none" stroke="#24527e" strokeWidth="3" />
            {[400, 412, 424].map((y) => (
              <rect key={y} x={x + 14} y={y} width="32" height="4" rx="2" fill="#24527e" />
            ))}
            <rect x={x + 44} y="560" width="6" height="26" rx="2" fill="#b8c4d0" />
          </g>
        );
      })}
      {/* Course sign */}
      <rect x="140" y="230" width="400" height="90" rx="10" fill="#fff" stroke="#c8d0da" strokeWidth="3" />
      <text x="340" y="268" textAnchor="middle" fontSize="26" fontWeight="700" fill="#2f6aa3">BIOLOGY 30 · CHEMISTRY 30</text>
      <text x="340" y="300" textAnchor="middle" fontSize="20" fill="#6b7686">PHYSICS 30 · MATH 31</text>
      {/* Anatomy poster */}
      <rect x="960" y="250" width="240" height="340" rx="6" fill="#fff" stroke="#c8d0da" strokeWidth="4" />
      <text x="1080" y="290" textAnchor="middle" fontSize="22" fontWeight="700" fill="#c8435a">THE HUMAN HEART</text>
      <path d="M1080 520 C 980 450 1000 360 1050 370 C 1070 374 1080 390 1080 400 C 1080 390 1090 374 1110 370 C 1160 360 1180 450 1080 520 Z" fill="#e06478" />
      <path d="M1060 372 L1060 330 M1095 372 L1110 330 M1120 380 L1150 350" stroke="#5b7ec8" strokeWidth="10" strokeLinecap="round" />
      <path d="M1040 420 Q1080 460 1120 420" stroke="#b33a50" strokeWidth="4" fill="none" />
      <g fontSize="14" fill="#6b7686">
        <text x="980" y="560">aorta · ventricle · atrium</text>
      </g>
      {/* Classroom door */}
      <rect x="1300" y="300" width="180" height="470" fill="#b98b5a" />
      <rect x="1330" y="340" width="70" height="120" fill="#cfe6f4" />
      <circle cx="1460" cy="560" r="8" fill="#ccc" />
      <text x="1390" y="280" textAnchor="middle" fontSize="20" fill="#6b7686">ROOM 214 · SCIENCE</text>
      {/* Trophy shelf */}
      <rect x="760" y="300" width="140" height="200" fill="#d2a46a" />
      <rect x="770" y="310" width="120" height="180" fill="#f0e7d6" opacity="0.7" />
      <path d="M800 400 L820 400 L816 430 L804 430 Z M790 400 Q790 380 810 380 Q830 380 830 400" fill="#e9c27a" />
      <rect x="840" y="440" width="34" height="40" fill="#c0c7d2" />
      <Person x={1600} y={FLOOR} s={0.92} shirt="#d36b4c" hair="#2a1d18" />
      <Floor id={id} top="#d9d6cf" bottom="#bdb8ad" line="#9aa4af" />
      <g stroke="#c9c5bb" strokeWidth="2">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M${L + i * 80} ${FLOOR - 18} L${L + i * 80 - 40} 900`} />
        ))}
      </g>
    </g>
  );
}

/* 8. Chemistry lab at Mount Royal University, and a fork in the road. */
function MRU({ id }: SceneProps) {
  return (
    <g>
      <rect x={L} y="0" width={W} height={FLOOR} fill="#e4ecec" />
      <Window x={120} y={150} w={360} h={260} sky="#a8cde8" frame="#f7f9fb">
        <path d="M0 210 L80 140 L200 160 L300 120 L360 150 V 260 H 0 Z" fill="#dfe7ee" />
        <rect x="40" y="150" width="200" height="110" fill="#c7a98a" />
        <rect x="60" y="170" width="20" height="30" fill="#8fb0c8" />
        <rect x="100" y="170" width="20" height="30" fill="#8fb0c8" />
        <rect x="140" y="170" width="20" height="30" fill="#8fb0c8" />
        <rect x="180" y="170" width="20" height="30" fill="#8fb0c8" />
      </Window>
      {/* Periodic table */}
      <rect x="560" y="150" width="340" height="200" fill="#fff" stroke="#cbd5d9" strokeWidth="3" />
      {Array.from({ length: 18 * 7 }, (_, i) => {
        const col = i % 18;
        const row = Math.floor(i / 18);
        const gap = row > 0 && row < 3 && col > 1 && col < 12;
        if (gap || (row === 0 && col > 0 && col < 17)) return null;
        const colors = ["#f6b1b1", "#f8d49b", "#bfe3b4", "#a9d3f2", "#d6c2f2"];
        return <rect key={i} x={572 + col * 17.6} y={162 + row * 25} width="15" height="21" fill={colors[(col + row) % 5]} />;
      })}
      {/* Fume hood */}
      <rect x="1220" y="200" width="320" height="400" fill="#d4dde0" />
      <rect x="1240" y="240" width="280" height="250" fill="#b9d3dc" opacity="0.7" />
      <rect x="1240" y="240" width="280" height="20" fill="#f2b84b" />
      {/* Bench with glassware */}
      <rect x="620" y="560" width="620" height="30" fill="#2d3238" />
      <rect x="640" y="590" width="580" height="190" fill="#e7ecef" />
      {[680, 900, 1100].map((x) => (
        <rect key={x} x={x} y="620" width="120" height="130" rx="4" fill="#d5dde2" stroke="#bcc6cc" />
      ))}
      <g>
        <path d="M700 560 L700 500 L690 500 L690 490 L730 490 L730 500 L720 500 L720 560 Z" fill="#e7f6fb" opacity="0.85" />
        <rect x="700" y="530" width="20" height="30" fill="#5ac8a8" />
        <path d="M800 560 L820 470 L840 470 L860 560 Z" fill="#e7f6fb" opacity="0.85" />
        <path d="M808 560 L815 520 L845 520 L852 560 Z" fill="#c45ad1" />
        <path d="M950 560 Q920 520 950 480 L960 440 L980 440 L990 480 Q1020 520 990 560 Z" fill="#e7f6fb" opacity="0.85" />
        <path d="M940 556 Q930 530 950 510 L990 510 Q1010 530 1000 556 Z" fill="#f2b84b" />
        <g className="wk-steam" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8">
          <path d="M970 430 Q960 410 975 395 Q990 380 978 360" />
          <path d="M830 460 Q820 440 835 425" />
        </g>
      </g>
      {/* The signpost: Pre-Med or Computer Science */}
      <rect x="1140" y="480" width="14" height="300" fill="#7a5431" />
      <path d="M1000 500 L1140 500 L1140 550 L1000 550 L980 525 Z" fill="#c8435a" />
      <text x="1066" y="533" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff">PRE-MED</text>
      <g className="wk-pulse">
        <path d="M1154 580 L1360 580 L1384 610 L1360 640 L1154 640 Z" fill="#7a3158" />
        <text x="1262" y="619" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff">COMP SCI →</text>
      </g>
      <Glow id={`${id}-sign`} cx={1270} cy={610} r={160} color="#f6c2db" opacity={0.6} />
      <Floor id={id} top="#cfd8da" bottom="#aeb9bc" line="#8f9a9e" />
    </g>
  );
}

/* 9. First-year lecture hall at the University of Calgary. */
function UCalgary({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a3346" />
          <stop offset="1" stopColor="#544a63" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-wall)`} />
      {/* Projector screen with code */}
      <Glow id={`${id}-proj`} cx={1000} cy={330} r={380} color="#9fd0ff" opacity={0.25} />
      <rect x="760" y="140" width="480" height="300" fill="#f7f8fb" />
      <rect x="760" y="130" width="480" height="14" fill="#2c2c34" />
      <g fontFamily="ui-monospace, Consolas, monospace" fontSize="20">
        <text x="784" y="180" fill="#6a5acd">int</text>
        <text x="824" y="180" fill="#222">factorial(int n) {"{"}</text>
        <text x="804" y="214" fill="#c8435a">if</text>
        <text x="830" y="214" fill="#222">(n &lt;= 1) return 1;</text>
        <text x="804" y="248" fill="#c8435a">return</text>
        <text x="884" y="248" fill="#222">n * factorial(n - 1);</text>
        <text x="784" y="282" fill="#222">{"}"}</text>
        <text x="784" y="330" fill="#3d8c40">// CPSC 231: recursion</text>
        <text x="784" y="364" fill="#222">int* p = &amp;x;  *p = 42;</text>
        <text x="784" y="408" fill="#999" fontSize="16">Lecture 7 · Pointers &amp; Recursion</text>
      </g>
      <text x="300" y="120" fontSize="28" fontWeight="700" fill="#e94f5a" letterSpacing="4">UNIVERSITY OF CALGARY</text>
      <rect x="300" y="134" width="120" height="6" fill="#f1be48" />
      {/* Floating doubts */}
      <g className="wk-float" fontSize="22" fill="#f5e9ff" opacity="0.85">
        <g>
          <rect x="1290" y="180" width="220" height="54" rx="27" fill="#6c5a85" />
          <text x="1400" y="214" textAnchor="middle">everyone knows this</text>
        </g>
        <g>
          <rect x="1340" y="270" width="170" height="54" rx="27" fill="#6c5a85" />
          <text x="1425" y="304" textAnchor="middle">am I behind?</text>
        </g>
      </g>
      {/* Tiered seats with students (mostly hoodies), seen from behind */}
      <path d={`M${L} 560 L${L + W} 560 L${L + W} 780 L${L} 780 Z`} fill="#2b2635" />
      {[560, 640, 720].map((y, row) => (
        <g key={y}>
          <rect x={L} y={y - 6} width={W} height="14" fill="#6b4d3a" />
          {Array.from({ length: 12 }, (_, i) => {
            const x = 600 + i * 90 + (row % 2) * 40;
            const colors = ["#4a5a7a", "#3f6e5a", "#7a4a4a", "#5a5a66", "#2f4f6f", "#6a5a4a"];
            const girl = (row === 1 && i === 3) || (row === 2 && i === 8);
            if (x > 1640) return null;
            return (
              <g key={i} transform={`translate(${x} ${y - 4}) scale(${0.62 - row * 0.03})`}>
                <path d="M-26 0 Q-28 -60 0 -70 Q28 -60 26 0 Z" fill={colors[(i + row) % colors.length]} />
                <circle cx="0" cy="-88" r="20" fill={girl ? "#6a3c22" : ["#2a1d18", "#4b3020", "#1d1d22"][i % 3]} />
                {girl ? <path d="M-20 -88 Q-24 -40 -14 -30 L14 -30 Q24 -40 20 -88 Z" fill="#6a3c22" /> : null}
              </g>
            );
          })}
        </g>
      ))}
      <Floor id={id} top="#4a4157" bottom="#2b2635" />
    </g>
  );
}

/* 10. Second year: code turns into something creative. */
function Click({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-burst`} cx="0.66" cy="0.5" r="0.7">
          <stop offset="0" stopColor="#ffe9f3" />
          <stop offset="0.5" stopColor="#f4d6ff" />
          <stop offset="1" stopColor="#cfd9ff" />
        </radialGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-burst)`} />
      {/* Ideas blooming out of the laptop */}
      <g className="wk-twinkle-slow">
        {[
          [880, 220, "#ff8fb8", 40],
          [1240, 180, "#8fc7ff", 54],
          [1360, 330, "#ffd27f", 36],
          [760, 340, "#a98bff", 30],
          [1120, 120, "#7fe0c0", 26],
        ].map(([x, y, c, r], i) => (
          <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity="0.55" />
        ))}
      </g>
      <g className="wk-float" fontFamily="ui-monospace, Consolas, monospace" fontWeight="700">
        <text x="820" y="300" fontSize="54" fill="#7a3158">{"{ }"}</text>
        <text x="1300" y="260" fontSize="48" fill="#3d7ee0">{"</>"}</text>
        <text x="1000" y="190" fontSize="44" fill="#3fa07f">{"=>"}</text>
        <text x="1420" y="420" fontSize="40" fill="#e07a3a">()</text>
      </g>
      {/* A lightbulb that has just switched on */}
      <Glow id={`${id}-bulb`} cx={1060} cy={300} r={140} color="#ffe27a" opacity={0.8} />
      <g>
        <circle cx="1060" cy="290" r="44" fill="#ffe27a" />
        <rect x="1042" y="330" width="36" height="30" rx="4" fill="#c9c9d2" />
        <path d="M1046 300 Q1060 270 1074 300" stroke="#e0a23a" strokeWidth="4" fill="none" />
      </g>
      {/* Desk with laptop */}
      <rect x="820" y="560" width="520" height="22" rx="4" fill="#e2c9a6" />
      <rect x="850" y="582" width="20" height="198" fill="#c7ab86" />
      <rect x="1290" y="582" width="20" height="198" fill="#c7ab86" />
      <path d="M940 560 L960 420 L1170 420 L1150 560 Z" fill="#3a3f4b" />
      <path d="M952 548 L970 432 L1160 432 L1142 548 Z" fill="#1d2230" />
      <g className="wk-code" fontFamily="ui-monospace, Consolas, monospace" fontSize="13">
        <text x="978" y="458" fill="#ff8fb8">const</text>
        <text x="1022" y="458" fill="#cfe3ff">world = build();</text>
        <text x="974" y="480" fill="#8fc7ff">world</text>
        <text x="1016" y="480" fill="#cfe3ff">.animate(ideas);</text>
        <text x="970" y="502" fill="#7fe0c0">// it works!!</text>
        <text x="966" y="524" fill="#ffd27f">render(dream);</text>
      </g>
      <path d="M910 560 L1190 560 L1200 570 L900 570 Z" fill="#9aa0ad" />
      <rect x="1200" y="520" width="40" height="40" rx="6" fill="#fff" />
      <path d="M1240 530 Q1256 534 1240 548" stroke="#fff" strokeWidth="4" fill="none" />
      <Floor id={id} top="#d9c9e8" bottom="#b9a6cf" />
    </g>
  );
}

/* 11. COVID: online classes from a bedroom desk. */
function Covid({ id }: SceneProps) {
  return (
    <g>
      <rect x={L} y="0" width={W} height={FLOOR} fill="#efe3ea" />
      <Window x={200} y={160} w={360} h={330} sky="#c4d7e6" frame="#fbf8f6">
        <path d="M0 230 L360 230 V330 H0 Z" fill="#f4f6f8" />
        <rect x="30" y="120" width="90" height="110" fill="#c8b8a6" />
        <path d="M24 124 L75 90 L126 124 Z" fill="#8a7a6c" />
        <rect x="200" y="140" width="110" height="90" fill="#b9a896" />
        <path d="M190 144 L255 104 L320 144 Z" fill="#7a6c60" />
        <g fill="#fff" className="wk-snow">
          {Array.from({ length: 18 }, (_, i) => (
            <circle key={i} cx={(i * 47) % 360} cy={(i * 73) % 220} r="2.5" />
          ))}
        </g>
      </Window>
      <text x="380" y="540" textAnchor="middle" fontSize="20" fill="#9a8a96">March 2020</text>
      {/* Desk, monitor with a video call grid */}
      <rect x="820" y="590" width="540" height="22" rx="4" fill="#fbf8f6" />
      <rect x="840" y="612" width="18" height="168" fill="#d8ccd2" />
      <rect x="1322" y="612" width="18" height="168" fill="#d8ccd2" />
      <rect x="880" y="330" width="320" height="220" rx="10" fill="#22252e" />
      <rect x="1020" y="550" width="40" height="40" fill="#3a3f4b" />
      <rect x="980" y="584" width="120" height="8" rx="3" fill="#3a3f4b" />
      <g>
        {Array.from({ length: 9 }, (_, i) => {
          const x = 894 + (i % 3) * 100;
          const y = 344 + Math.floor(i / 3) * 66;
          const on = i === 4;
          const colors = ["#5a6b8c", "#7a5a6b", "#4f7a6a", "#8a6b4a", "#7a3158", "#4a5a7a", "#6b5a8c", "#5a7a8c", "#8c5a5a"];
          return (
            <g key={i}>
              <rect x={x} y={y} width="92" height="58" rx="4" fill={on ? "#efd9e4" : "#353a46"} />
              {on ? (
                <g>
                  <circle cx={x + 46} cy={y + 26} r="12" fill="#f5cbb2" />
                  <path d={`M${x + 32} ${y + 26} Q${x + 46} ${y + 6} ${x + 60} ${y + 26} L${x + 62} ${y + 50} L${x + 30} ${y + 50} Z`} fill="#6a3c22" opacity="0.9" />
                  <circle cx={x + 46} cy={y + 28} r="11" fill="#f5cbb2" />
                  <path d={`M${x + 30} ${y + 58} Q${x + 46} ${y + 40} ${x + 62} ${y + 58} Z`} fill="#8b5b7e" />
                </g>
              ) : (
                <g>
                  <circle cx={x + 46} cy={y + 29} r="16" fill={colors[i]} />
                  <text x={x + 46} y={y + 35} textAnchor="middle" fontSize="15" fill="#fff" fontWeight="700">
                    {"JMKSAPLTR"[i]}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>
      <circle cx="1188" cy="340" r="4" fill="#e94f5a" className="wk-pulse" />
      {/* Desk items: mask, sanitizer, mug, plant */}
      <path d="M1220 580 Q1250 560 1290 580 Q1255 596 1220 580 Z" fill="#9fd0ea" />
      <path d="M1220 580 L1208 572 M1290 580 L1302 572" stroke="#9fd0ea" strokeWidth="2" />
      <rect x="1310" y="540" width="26" height="50" rx="4" fill="#e9f6fb" stroke="#9fc9da" />
      <rect x="1316" y="530" width="14" height="12" fill="#3d7ee0" />
      <rect x="840" y="550" width="34" height="40" rx="5" fill="#f2b84b" />
      <path d="M874 558 Q890 566 874 578" stroke="#f2b84b" strokeWidth="4" fill="none" />
      <path d="M760 590 L770 520 L800 520 L810 590 Z" fill="#d36b4c" />
      <path d="M785 520 Q760 460 740 470 Q770 480 785 520 Q790 450 820 440 Q800 470 785 520 Z" fill="#4f8a5a" />
      <Floor id={id} top="#c9b7a8" bottom="#a99585" />
      <ellipse cx="620" cy="820" rx="200" ry="40" fill="#d9c2d0" opacity="0.7" />
    </g>
  );
}

/* 12. Graduation, 2023: walking across the stage. */
function Graduation({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-curtain`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#8e0f24" />
          <stop offset="0.5" stopColor="#b8142f" />
          <stop offset="1" stopColor="#8e0f24" />
        </linearGradient>
        <pattern id={`${id}-folds`} width="60" height="10" patternUnits="userSpaceOnUse">
          <rect width="60" height="10" fill={`url(#${id}-curtain)`} />
        </pattern>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-folds)`} />
      <rect x={L} y="0" width={W} height="80" fill="#6e0b1c" />
      {/* Banner */}
      <rect x="640" y="140" width="720" height="120" rx="8" fill="#fbf6ec" />
      <text x="1000" y="196" textAnchor="middle" fontSize="44" fontWeight="700" fill="#8e0f24" fontFamily="Georgia, serif">
        Class of 2023
      </text>
      <text x="1000" y="236" textAnchor="middle" fontSize="22" fill="#b38a2e" letterSpacing="4">
        BACHELOR OF SCIENCE · COMPUTER SCIENCE
      </text>
      {/* Spotlights */}
      <path d="M1000 0 L860 780 L1160 780 Z" fill="#fff6d8" opacity="0.16" />
      <path d="M500 0 L380 780 L640 780 Z" fill="#fff6d8" opacity="0.1" />
      {/* Podium and diploma table */}
      <path d="M1180 540 L1300 540 L1290 780 L1190 780 Z" fill="#5a3a22" />
      <rect x="1170" y="526" width="140" height="20" fill="#6e4a2e" />
      <circle cx="1240" cy="640" r="30" fill="#f1be48" />
      <circle cx="1240" cy="640" r="22" fill="#c8102e" />
      <rect x="880" y="560" width="240" height="20" fill="#f8f4ea" />
      <rect x="900" y="580" width="12" height="200" fill="#d8d0c0" />
      <rect x="1088" y="580" width="12" height="200" fill="#d8d0c0" />
      <g>
        <rect x="930" y="530" width="80" height="30" rx="14" fill="#fbf6ec" stroke="#d8c6a6" />
        <rect x="960" y="528" width="14" height="34" fill="#c8102e" />
        <path d="M1030 520 Q1060 480 1080 530" stroke="#4f8a5a" strokeWidth="5" fill="none" />
        <circle cx="1050" cy="510" r="12" fill="#f4a9c0" />
        <circle cx="1070" cy="520" r="10" fill="#fff" />
      </g>
      {/* Confetti */}
      <g className="wk-confetti">
        {Array.from({ length: 36 }, (_, i) => (
          <rect
            key={i}
            x={(i * 97) % 1700 - 60}
            y={(i * 53) % 480 + 60}
            width="10"
            height="16"
            rx="2"
            fill={["#f1be48", "#fff", "#f4a9c0", "#8fc7ff"][i % 4]}
            transform={`rotate(${(i * 37) % 180} ${(i * 97) % 1700 - 60} ${(i * 53) % 480 + 60})`}
          />
        ))}
      </g>
      <Floor id={id} top="#6a4a32" bottom="#3f2a1c" line="#8a6448" />
      {/* Audience heads in the front row */}
      <g fill="#1a1418">
        {Array.from({ length: 22 }, (_, i) => (
          <circle key={i} cx={L + 40 + i * 86} cy={900 + (i % 2) * 10} r="34" />
        ))}
      </g>
    </g>
  );
}

/* 13. Research lab: reverse engineering Atari 2600 games. */
function Atari({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wood`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#6b3e1f" />
          <stop offset="0.3" stopColor="#8a5530" />
          <stop offset="0.6" stopColor="#6e4022" />
          <stop offset="1" stopColor="#93603a" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill="#e6e8ec" />
      {/* Whiteboard with the memory map */}
      <rect x="120" y="170" width="440" height="280" rx="6" fill="#fdfdfd" stroke="#b8bec8" strokeWidth="6" />
      <g fontFamily="ui-monospace, Consolas, monospace" fontSize="20" fill="#2b4f9a">
        <text x="150" y="214">ATARI 2600</text>
        <text x="150" y="254" fill="#c8435a">ROM  4 KB</text>
        <text x="150" y="288" fill="#3d8c40">RAM  128 bytes</text>
        <text x="150" y="322">CPU  6507 @ 1.19 MHz</text>
        <text x="150" y="380" fill="#555">race the beam →</text>
      </g>
      <rect x="380" y="230" width="140" height="160" fill="none" stroke="#2b4f9a" strokeWidth="3" />
      <path d="M380 270 H520 M380 310 H520 M380 350 H520" stroke="#2b4f9a" strokeWidth="2" />
      {/* Desk */}
      <rect x="700" y="610" width="760" height="24" fill="#4a4f5c" />
      <rect x="720" y="634" width="20" height="146" fill="#3a3f4b" />
      <rect x="1420" y="634" width="20" height="146" fill="#3a3f4b" />
      {/* Monitor with disassembly */}
      <rect x="1200" y="350" width="240" height="180" rx="8" fill="#22252e" />
      <rect x="1300" y="530" width="40" height="80" fill="#3a3f4b" />
      <g fontFamily="ui-monospace, Consolas, monospace" fontSize="15" className="wk-code">
        <text x="1214" y="380" fill="#7fe0c0">F000: LDA #$00</text>
        <text x="1214" y="402" fill="#cfe3ff">F002: STA WSYNC</text>
        <text x="1214" y="424" fill="#cfe3ff">F004: STA VBLANK</text>
        <text x="1214" y="446" fill="#ffd27f">F006: LDX #$C0</text>
        <text x="1214" y="468" fill="#cfe3ff">F008: DEX</text>
        <text x="1214" y="490" fill="#ff8fb8">F009: BNE $F008</text>
        <text x="1214" y="512" fill="#8a96b8">; kernel loop</text>
      </g>
      {/* CRT television showing a blocky game */}
      <rect x="880" y="360" width="260" height="210" rx="20" fill={`url(#${id}-wood)`} />
      <rect x="896" y="376" width="180" height="178" rx="24" fill="#101014" />
      <g className="wk-flicker">
        <svg x="906" y="386" width="160" height="158" viewBox="0 0 160 158">
          <rect width="160" height="158" fill="#1c1c6a" />
          <rect y="120" width="160" height="38" fill="#3a8c2a" />
          <rect x="20" y="20" width="120" height="10" fill="#e8b048" />
          <g className="wk-pixel-run">
            <rect x="30" y="96" width="12" height="24" fill="#e85c5c" />
            <rect x="32" y="88" width="8" height="8" fill="#f5cbb2" />
          </g>
          <rect x="100" y="104" width="16" height="16" fill="#f2f2f2" />
          <rect x="120" y="70" width="10" height="10" fill="#ffd27f" className="wk-twinkle" />
          <text x="80" y="50" textAnchor="middle" fontSize="14" fill="#fff" fontFamily="monospace">SCORE 0420</text>
        </svg>
      </g>
      <rect x="1088" y="400" width="38" height="140" rx="6" fill="#2b2b30" />
      <circle cx="1107" cy="430" r="8" fill="#55555d" />
      <circle cx="1107" cy="462" r="8" fill="#55555d" />
      {/* Atari 2600 console + joystick */}
      <g>
        <path d="M900 596 L920 540 L1120 540 L1140 596 Z" fill="#1b1b1f" />
        <g stroke="#2e2e34" strokeWidth="3">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M${930 + i * 18} 546 L${928 + i * 18} 566`} />
          ))}
        </g>
        <rect x="900" y="572" width="240" height="38" fill={`url(#${id}-wood)`} />
        {[930, 960, 1080, 1110].map((x) => (
          <rect key={x} x={x} y="550" width="12" height="16" rx="2" fill="#c9c9d2" />
        ))}
        <rect x="1010" y="550" width="40" height="22" fill="#3a3a40" />
        <rect x="1150" y="578" width="40" height="32" rx="4" fill="#1b1b1f" />
        <rect x="1166" y="540" width="8" height="40" rx="4" fill="#1b1b1f" />
        <circle cx="1158" cy="584" r="5" fill="#c8102e" />
        <path d="M1150 594 Q1100 620 1080 600" stroke="#1b1b1f" strokeWidth="3" fill="none" />
      </g>
      <Floor id={id} top="#c5c9d0" bottom="#a6abb4" line="#8a909b" />
    </g>
  );
}

/* 14. NOBAL Technologies: an iMirror in a boutique hotel lobby. */
function Nobal({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#efe6da" />
          <stop offset="1" stopColor="#e0d2c0" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#dfe9f0" />
          <stop offset="0.5" stopColor="#b9c9d6" />
          <stop offset="1" stopColor="#e9eff4" />
        </linearGradient>
        <linearGradient id={`${id}-marble`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f2efe9" />
          <stop offset="1" stopColor="#d9d4cb" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-wall)`} />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={L + i * 160} y="0" width="4" height={FLOOR} fill="#d8c8b2" />
      ))}
      {/* Pendant lights */}
      {[300, 700, 1400].map((x) => (
        <g key={x}>
          <path d={`M${x} 0 V120`} stroke="#8a7a66" strokeWidth="2" />
          <path d={`M${x - 40} 160 Q${x} 100 ${x + 40} 160 Z`} fill="#c9a35a" />
          <Glow id={`${id}-lamp-${x}`} cx={x} cy={170} r={120} color="#ffe2a8" opacity={0.6} />
        </g>
      ))}
      {/* Clothing rack */}
      <path d="M160 360 H560" stroke="#b8a48d" strokeWidth="6" />
      <path d="M180 360 V780 M540 360 V780" stroke="#b8a48d" strokeWidth="6" />
      {["#7a3158", "#efe9e1", "#3f6e8c", "#c9a35a", "#2c2c34", "#d98aa6"].map((c, i) => (
        <g key={i}>
          <path d={`M${220 + i * 54} 360 q6 -12 12 0`} stroke="#8a7a66" strokeWidth="2" fill="none" />
          <path d={`M${206 + i * 54} 372 L${246 + i * 54} 372 L${256 + i * 54} 560 L${196 + i * 54} 560 Z`} fill={c} />
        </g>
      ))}
      {/* The iMirror */}
      <Glow id={`${id}-mglow`} cx={1060} cy={460} r={320} color="#fff2d6" opacity={0.55} />
      <rect x="930" y="190" width="260" height="580" rx="130" fill="#c9a35a" />
      <rect x="942" y="202" width="236" height="556" rx="118" fill={`url(#${id}-glass)`} />
      <path d="M970 300 L1030 240 M960 400 L1080 280" stroke="#fff" strokeWidth="10" opacity="0.4" strokeLinecap="round" />
      <ellipse cx="1060" cy="560" rx="54" ry="150" fill="#9aacbc" opacity="0.35" />
      <g className="wk-pulse-soft">
        <rect x="970" y="300" width="180" height="56" rx="12" fill="#ffffff" opacity="0.8" />
        <text x="1060" y="324" textAnchor="middle" fontSize="17" fontWeight="700" fill="#2c2c34">Good morning ☀</text>
        <text x="1060" y="346" textAnchor="middle" fontSize="14" fill="#5c5466">Calgary · 18°C</text>
        <rect x="970" y="380" width="84" height="100" rx="10" fill="#ffffff" opacity="0.75" />
        <rect x="1066" y="380" width="84" height="100" rx="10" fill="#ffffff" opacity="0.75" />
        <path d="M996 396 L1028 396 L1034 466 L990 466 Z" fill="#7a3158" />
        <path d="M1092 396 L1124 396 L1130 466 L1086 466 Z" fill="#3f6e8c" />
        <rect x="990" y="500" width="140" height="34" rx="17" fill="#7a3158" />
        <text x="1060" y="523" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">Try it on</text>
      </g>
      <text x="1060" y="180" textAnchor="middle" fontSize="18" letterSpacing="5" fill="#8a7a66">NOBAL · iMIRROR</text>
      {/* Lounge chair and plant */}
      <path d="M1300 640 Q1300 560 1380 560 L1500 560 Q1560 560 1560 640 L1560 700 L1300 700 Z" fill="#8a9a8c" />
      <rect x="1290" y="690" width="280" height="30" rx="10" fill="#7a8a7c" />
      <path d="M1310 720 V780 M1550 720 V780" stroke="#5a4a3a" strokeWidth="6" />
      <path d="M760 780 L770 690 L830 690 L840 780 Z" fill="#c9b8a2" />
      <path d="M800 690 Q760 600 720 590 Q770 620 800 690 Q800 590 840 560 Q820 620 800 690 Q830 620 880 610 Q840 640 800 690 Z" fill="#4f8a5a" />
      <rect x={L} y={FLOOR - 20} width={W} height="140" fill={`url(#${id}-marble)`} />
      <path d="M100 800 Q300 790 500 820 M900 840 Q1100 810 1300 850" stroke="#cfc8bc" strokeWidth="2" fill="none" />
    </g>
  );
}

/* 15. MarsWorx: a team that saw her potential. */
function MarsWorx({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8fc2e8" />
          <stop offset="1" stopColor="#e8f2f8" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill="#f3f1ee" />
      {/* Floor-to-ceiling windows onto Calgary */}
      <rect x="60" y="80" width="760" height="520" fill={`url(#${id}-sky)`} />
      <g>
        <rect x="120" y="360" width="60" height="240" fill="#9aa9b8" />
        <rect x="200" y="300" width="70" height="300" fill="#7f90a2" />
        <rect x="300" y="390" width="50" height="210" fill="#a9b6c3" />
        {/* Calgary Tower */}
        <path d="M430 600 L440 260 L456 260 L466 600 Z" fill="#b8bec6" />
        <path d="M420 262 Q448 236 476 262 L470 286 L426 286 Z" fill="#8a909b" />
        <path d="M426 254 Q448 238 470 254" stroke="#c8102e" strokeWidth="8" fill="none" />
        <path d="M448 240 V210" stroke="#8a909b" strokeWidth="4" />
        <rect x="520" y="330" width="80" height="270" fill="#6f8296" />
        <rect x="620" y="400" width="60" height="200" fill="#9aa9b8" />
        <rect x="700" y="350" width="80" height="250" fill="#8a9bad" />
      </g>
      {[60, 250, 440, 630, 820].map((x) => (
        <rect key={x} x={x - 6} y="80" width="12" height="520" fill="#d8d4ce" />
      ))}
      <rect x="54" y="74" width="772" height="12" fill="#d8d4ce" />
      <rect x="54" y="594" width="772" height="12" fill="#d8d4ce" />
      {/* Logo */}
      <circle cx="1000" cy="150" r="34" fill="#d9573a" />
      <circle cx="990" cy="140" r="7" fill="#b8432a" />
      <circle cx="1012" cy="162" r="5" fill="#b8432a" />
      <text x="1050" y="166" fontSize="44" fontWeight="700" fill="#2c2c34">marsworx</text>
      {/* Team board */}
      <rect x="940" y="250" width="320" height="300" rx="8" fill="#fff" stroke="#d8d4ce" strokeWidth="4" />
      {["TO DO", "DOING", "DONE"].map((t, i) => (
        <text key={t} x={990 + i * 104} y="284" textAnchor="middle" fontSize="16" fontWeight="700" fill="#6b6774">{t}</text>
      ))}
      <path d="M1040 262 V530 M1144 262 V530" stroke="#ece8e2" strokeWidth="3" />
      {[
        [956, 300, "#ffe27a"], [956, 360, "#ffb3c7"], [1060, 300, "#a9d3f2"], [1060, 360, "#ffe27a"],
        [1164, 300, "#bfe3b4"], [1164, 360, "#bfe3b4"], [1164, 420, "#bfe3b4"], [956, 420, "#d6c2f2"],
      ].map(([x, y, c], i) => (
        <rect key={i} x={x as number} y={y as number} width="72" height="48" rx="3" fill={c as string} transform={`rotate(${(i % 3) - 1} ${x} ${y})`} />
      ))}
      <text x="1200" y="510" textAnchor="middle" fontSize="28">⭐</text>
      {/* Large break table - visible top with legs to ground */}
      <rect x="850" y={FLOOR - 220} width="500" height="30" fill="#8a6239" rx="4" />
      {/* Table legs extending to ground */}
      <rect x="880" y={FLOOR - 190} width="15" height="190" fill="#6b4927" />
      <rect x="1310" y={FLOOR - 190} width="15" height="190" fill="#6b4927" />
      {/* 7 chairs around table - positioned for sitting */}
      {/* Chair 1 - left side */}
      <rect x="820" y={FLOOR - 180} width="40" height="45" fill="#5a4a3a" rx="3" />
      <rect x="823" y={FLOOR - 135} width="34" height="135" fill="#4a3a2a" />
      {/* Chair 2 */}
      <rect x="890" y={FLOOR - 180} width="40" height="45" fill="#5a4a3a" rx="3" />
      <rect x="893" y={FLOOR - 135} width="34" height="135" fill="#4a3a2a" />
      {/* Chair 3 */}
      <rect x="960" y={FLOOR - 180} width="40" height="45" fill="#5a4a3a" rx="3" />
      <rect x="963" y={FLOOR - 135} width="34" height="135" fill="#4a3a2a" />
      {/* Chair 4 - center */}
      <rect x="1030" y={FLOOR - 180} width="40" height="45" fill="#5a4a3a" rx="3" />
      <rect x="1033" y={FLOOR - 135} width="34" height="135" fill="#4a3a2a" />
      {/* Chair 5 */}
      <rect x="1100" y={FLOOR - 180} width="40" height="45" fill="#5a4a3a" rx="3" />
      <rect x="1103" y={FLOOR - 135} width="34" height="135" fill="#4a3a2a" />
      {/* Chair 6 */}
      <rect x="1170" y={FLOOR - 180} width="40" height="45" fill="#5a4a3a" rx="3" />
      <rect x="1173" y={FLOOR - 135} width="34" height="135" fill="#4a3a2a" />
      {/* Chair 7 - right side */}
      <rect x="1240" y={FLOOR - 180} width="40" height="45" fill="#5a4a3a" rx="3" />
      <rect x="1243" y={FLOOR - 135} width="34" height="135" fill="#4a3a2a" />
      {/* 7 people sitting around table: 1 girl + 6 boys */}
      {/* Girl (Ana) with long hair - position 1 */}
      <Person x={840} y={FLOOR - 85} s={0.88} shirt="#d36b4c" hair="#8b6f47" long seated back />
      {/* Boy 1 - position 2 */}
      <Person x={910} y={FLOOR - 85} s={0.9} shirt="#6b7280" hair="#7a7a84" seated back />
      {/* Boy 2 - position 3 */}
      <Person x={980} y={FLOOR - 85} s={0.92} shirt="#8a9cb5" hair="#8a8a92" seated back />
      {/* Boy 3 - position 4 (center) */}
      <Person x={1050} y={FLOOR - 85} s={0.89} shirt="#4a7c5c" hair="#5a5a62" seated back />
      {/* Boy 4 - position 5 */}
      <Person x={1120} y={FLOOR - 85} s={0.91} shirt="#b5844a" hair="#8b7a52" seated back />
      {/* Boy 5 - position 6 */}
      <Person x={1190} y={FLOOR - 85} s={0.87} shirt="#6b5a8a" hair="#6a6a72" seated back />
      {/* Boy 6 - position 7 */}
      <Person x={1260} y={FLOOR - 85} s={0.93} shirt="#8a5a4a" hair="#7a6a5a" seated back />
      <Floor id={id} top="#b9b2a8" bottom="#9a9389" />
      <rect x={L} y={FLOOR - 20} width={W} height="120" fill="#8a8a96" opacity="0.15" />
    </g>
  );
}

/* 16. laviart Interiors/Inspired: family business with interior design and customer service. */
// Persistent animation state across component remounts and navigation
declare global {
  interface Window {
    __laviartAnimationState?: 'idle' | 'playing' | 'completed';
  }
}

function Laviart({ id }: SceneProps) {
  const [animationTime, setAnimationTime] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showFinishedState, setShowFinishedState] = useState(
    () => window.__laviartAnimationState === 'completed'
  );
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const entryDetectedRef = useRef(false);

  // Animation sequence: 0-8 seconds
  const ANIMATION_DURATION = 8000; // ms

  // Coordinate system: groundY is where characters' feet are
  const groundY = FLOOR;
  const charHeadY = groundY - 343; // Characters are 362px tall, positioned 19px lower to align with shadows
  const charCenterX = { ovi: 330, lavinia: 850, maria: 1370 }; // Character center positions

  // Table positioning (centered between Lavinia and Maria)
  // Table height is about 180px (half of character height 362px)
  const tableHeight = 180;
  const tableTopY = groundY - tableHeight; // Table top at y=600 (780-180)
  const tableBottomY = groundY; // Table legs reach ground level at y=780
  const tableCenterX = (charCenterX.lavinia + charCenterX.maria) / 2;
  const tableWidth = 240;
  const tableLeftX = tableCenterX - tableWidth / 2;
  const tableRightX = tableCenterX + tableWidth / 2;

  // Plant dimensions (from SVG rendering)
  const plantWidth = 110;
  const plantHeight = 130;
  // Calculate plant position centered on table, sitting on top surface
  const plantFinalX = tableLeftX + (tableWidth - plantWidth) / 2;
  const plantFinalY = tableTopY - plantHeight + 11; // 11px lower to sit flush on tabletop

  // Timeline events
  const getAnimationState = (time: number) => {
    return {
      laviniaPose: time < 2000 ? 0 : time < 4400 ? 1 : 0,
      oviPose: time < 2000 ? 0 : time < 3250 ? 0 : 1,
      mariaPose: time < 4300 ? 0 : time < 5500 ? 0 : 1,
      wallColor: time < 2000 ? "#f5e6d1" : time < 2625 ? interpolateColor("#f5e6d1", "#bad9ab", (time - 2000) / 625) : "#bad9ab",
      paintingOpacity: time < 3250 ? 0 : 1,
      paintingX: time < 3250 ? 400 : time < 3750 ? 400 + (650 - 400) * ((time - 3250) / 500) : 650,
      paintingY: time < 3250 ? 200 : time < 3750 ? 200 - 100 * ((time - 3250) / 500) : 100,
      plantOpacity: time < 5500 ? 0 : 1,
      plantX: time < 5500 ? 1150 : time < 6000 ? 1150 - (1150 - plantFinalX) * ((time - 5500) / 500) : plantFinalX,
      plantY: time < 5500 ? 230 : time < 6000 ? 230 + (plantFinalY - 230) * ((time - 5500) / 500) : plantFinalY,
      activeSpeaker: time < 2000 ? "lavinia" : time < 4300 ? "ovi" : time < 6500 ? "maria" : "lavinia",
    };
  };

  const interpolateColor = (from: string, to: string, t: number) => {
    const fromRGB = hexToRgb(from);
    const toRGB = hexToRgb(to);
    const r = Math.round(fromRGB.r + (toRGB.r - fromRGB.r) * t);
    const g = Math.round(fromRGB.g + (toRGB.g - fromRGB.g) * t);
    const b = Math.round(fromRGB.b + (toRGB.b - fromRGB.b) * t);
    return `rgb(${r},${g},${b})`;
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
    } : { r: 245, g: 230, b: 209 };
  };

  // Trigger animation when player enters the room (component becomes visible)
  // Not on mount/component initialization, but on actual player entry
  useEffect(() => {
    // If animation already completed this session, don't auto-trigger
    if (window.__laviartAnimationState === 'completed') {
      return;
    }

    // Detect if this component is now visible/active (player entered)
    // The component renders when the player is near (within ~2 chapter distances)
    // We trigger the animation once per session when first becoming visible
    if (!entryDetectedRef.current && window.__laviartAnimationState !== 'playing') {
      entryDetectedRef.current = true;
      window.__laviartAnimationState = 'playing';
      setIsAnimating(true);
    }
  }, []);

  // Animation loop
  useEffect(() => {
    if (!isAnimating) return;

    const startTime = startTimeRef.current || performance.now();
    startTimeRef.current = startTime;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      setAnimationTime(elapsed % ANIMATION_DURATION);

      if (elapsed < ANIMATION_DURATION) {
        animationFrameRef.current = requestAnimationFrame(tick);
      } else {
        // Animation finished: keep finished state visible
        setIsAnimating(false);
        setShowFinishedState(true);
        window.__laviartAnimationState = 'completed';
        startTimeRef.current = null;
      }
    };

    animationFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isAnimating]);

  // Use finished state after animation completes, otherwise use current animation time
  const displayTime = showFinishedState && !isAnimating ? ANIMATION_DURATION - 1 : animationTime;
  const state = getAnimationState(displayTime);

  // Only animate mouth during animation; keep mouth closed in finished state
  const mouthFrame = isAnimating ? Math.floor((animationTime / 83) % 12) : 0; // 12 FPS = 83ms per frame
  const mouthSequence = [0, 1, 2, 1, 0, 2, 1, 0, 1, 2, 0, 0];
  const currentMouth = mouthSequence[mouthFrame] || 0;

  // Get current sprite for each character
  const getCharacterSprite = (character: string, pose: number, mouth: number) => {
    if (character === "ovi") return `/family/Ovi${pose}${mouth}.png`;
    if (character === "lavinia") return `/family/Lavinia${pose}${mouth}.png`;
    if (character === "maria") return `/family/Maria${pose}${mouth}.png`;
    return "";
  };

  return (
    <g>
      <defs>
        <pattern id={`${id}-rug-pattern`} patternUnits="userSpaceOnUse" width="40" height="40">
          <circle cx="20" cy="20" r="8" fill="#c9a39c" opacity="0.5" />
          <circle cx="20" cy="20" r="5" fill="#d4a89c" opacity="0.3" />
          <circle cx="10" cy="30" r="2" fill="#b89a90" opacity="0.4" />
          <circle cx="30" cy="10" r="2" fill="#b89a90" opacity="0.4" />
        </pattern>
        <filter id={`${id}-shadow`}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
          <feOffset dy="2" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.15" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern id={`${id}-wood-grain`} patternUnits="userSpaceOnUse" width="60" height="8">
          <rect x="0" y="0" width="60" height="8" fill="#9d7f52" />
          <line x1="10" y1="0" x2="10" y2="8" stroke="#8b6f39" strokeWidth="0.5" opacity="0.3" />
          <line x1="25" y1="0" x2="25" y2="8" stroke="#8b6f39" strokeWidth="0.3" opacity="0.2" />
          <line x1="45" y1="0" x2="45" y2="8" stroke="#8b6f39" strokeWidth="0.5" opacity="0.3" />
        </pattern>
      </defs>

      {/* LAYER 1: Wall - transitions from beige to sage green */}
      <rect x={L} y="0" width={W} height={FLOOR} fill={state.wallColor} />

      {/* LAYER 2: Baseboard - cream colored line at floor */}
      <rect x={L} y={FLOOR - 12} width={W} height="12" fill="#f5e6d1" />

      {/* LAYER 3: Floor - thin strip extending beyond viewport */}
      <rect x={L} y={FLOOR} width={W} height="200" fill="#c79d7b" />

      {/* LAYER 4: Carpet - wide ellipse on the floor */}
      <ellipse cx="800" cy={FLOOR + 55} rx="680" ry="85" fill="#d9c4b8" />
      <ellipse cx="800" cy={FLOOR + 55} rx="665" ry="75" fill="#e8d7cc" />
      <ellipse cx="800" cy={FLOOR + 55} rx="665" ry="75" fill={`url(#${id}-rug-pattern)`} opacity="0.5" />
      <ellipse cx="800" cy={FLOOR + 55} rx="665" ry="75" fill="none" stroke="#b89a90" strokeWidth="6" opacity="0.3" />
      <ellipse cx="800" cy={FLOOR + 90} rx="680" ry="20" fill="#000" opacity="0.08" filter={`url(#${id}-shadow)`} />

      {/* LAYER 5: Character shadows */}
      <ellipse cx={charCenterX.ovi} cy={groundY + 8} rx="60" ry="12" fill="#000" opacity="0.1" />
      <ellipse cx={charCenterX.lavinia} cy={groundY + 8} rx="60" ry="12" fill="#000" opacity="0.1" />
      <ellipse cx={charCenterX.maria} cy={groundY + 8} rx="60" ry="12" fill="#000" opacity="0.1" />

      {/* LAYER 6: Table - walnut wood, properly grounded */}
      {/* Table surface */}
      <rect x={tableLeftX} y={tableTopY} width={tableWidth} height="22" fill="#9d7f52" rx="3" ry="2" filter={`url(#${id}-shadow)`} />
      <rect x={tableLeftX} y={tableTopY} width={tableWidth} height="22" fill={`url(#${id}-wood-grain)`} rx="3" ry="2" opacity="0.6" />
      {/* Left leg */}
      <rect x={tableLeftX + 20} y={tableTopY + 22} width="14" height={tableBottomY - (tableTopY + 22)} fill="#6b5a3a" rx="2" />
      {/* Right leg */}
      <rect x={tableRightX - 34} y={tableTopY + 22} width="14" height={tableBottomY - (tableTopY + 22)} fill="#6b5a3a" rx="2" />
      {/* Table shadow */}
      <ellipse cx={tableCenterX} cy={groundY + 5} rx={tableWidth / 2 + 10} ry="8" fill="#000" opacity="0.08" />

      {/* Characters with sprite animation */}
      {/* Ovi - left */}
      <image
        href={getCharacterSprite("ovi", state.oviPose, state.activeSpeaker === "ovi" ? currentMouth : 0)}
        x="230"
        y={FLOOR - 343}
        width="200"
        height="362"
      />

      {/* Lavinia - center */}
      <image
        href={getCharacterSprite("lavinia", state.laviniaPose, state.activeSpeaker === "lavinia" ? currentMouth : 0)}
        x="750"
        y={FLOOR - 343}
        width="200"
        height="362"
      />

      {/* Maria - right */}
      <image
        href={getCharacterSprite("maria", state.mariaPose, state.activeSpeaker === "maria" ? currentMouth : 0)}
        x="1270"
        y={FLOOR - 343}
        width="200"
        height="362"
      />

      {/* Painting - animates from hand to wall */}
      {state.paintingOpacity > 0 && (
        <image
          href="/family/Painting.png"
          x={state.paintingX}
          y={state.paintingY}
          width="150"
          height="120"
          opacity={state.paintingOpacity}
        />
      )}

      {/* Plant - animates from hand to table */}
      {state.plantOpacity > 0 && (
        <image
          href="/family/Plant.png"
          x={state.plantX}
          y={state.plantY}
          width="110"
          height="130"
          opacity={state.plantOpacity}
        />
      )}

      {/* LAYER 7: Speech bubbles - only during animation */}
      {isAnimating && state.activeSpeaker === "lavinia" && animationTime < 2000 && (
        <g>
          <rect x={charCenterX.lavinia - 150} y={charHeadY - 60} width="300" height="50" rx="8" fill="white" stroke="#c9a39c" strokeWidth="2" />
          <polygon points={`${charCenterX.lavinia},${charHeadY - 10} ${charCenterX.lavinia - 10},${charHeadY + 5} ${charCenterX.lavinia + 10},${charHeadY + 5}`} fill="white" stroke="#c9a39c" strokeWidth="2" />
          <text x={charCenterX.lavinia} y={charHeadY - 32} textAnchor="middle" fontSize="14" fontWeight="600" fill="#553b43">
            How about sage green?
          </text>
        </g>
      )}

      {isAnimating && state.activeSpeaker === "ovi" && animationTime >= 2000 && animationTime < 4300 && (
        <g>
          <rect x={charCenterX.ovi - 190} y={charHeadY - 70} width="380" height="60" rx="8" fill="white" stroke="#c9a39c" strokeWidth="2" />
          <polygon points={`${charCenterX.ovi},${charHeadY - 10} ${charCenterX.ovi - 10},${charHeadY + 8} ${charCenterX.ovi + 10},${charHeadY + 8}`} fill="white" stroke="#c9a39c" strokeWidth="2" />
          <text x={charCenterX.ovi} y={charHeadY - 42} textAnchor="middle" fontSize="13" fontWeight="600" fill="#553b43">
            It matches the hills
          </text>
          <text x={charCenterX.ovi} y={charHeadY - 24} textAnchor="middle" fontSize="13" fontWeight="600" fill="#553b43">
            in this painting.
          </text>
        </g>
      )}

      {isAnimating && state.activeSpeaker === "maria" && animationTime >= 4300 && animationTime < 6500 && (
        <g>
          <rect x={charCenterX.maria - 160} y={charHeadY - 60} width="320" height="50" rx="8" fill="white" stroke="#c9a39c" strokeWidth="2" />
          <polygon points={`${charCenterX.maria},${charHeadY - 10} ${charCenterX.maria - 10},${charHeadY + 5} ${charCenterX.maria + 10},${charHeadY + 5}`} fill="white" stroke="#c9a39c" strokeWidth="2" />
          <text x={charCenterX.maria} y={charHeadY - 32} textAnchor="middle" fontSize="14" fontWeight="600" fill="#553b43">
            I'll put the plant here.
          </text>
        </g>
      )}

      {isAnimating && state.activeSpeaker === "lavinia" && animationTime >= 6500 && (
        <g>
          <rect x={charCenterX.lavinia - 150} y={charHeadY - 60} width="300" height="50" rx="8" fill="white" stroke="#c9a39c" strokeWidth="2" />
          <polygon points={`${charCenterX.lavinia},${charHeadY - 10} ${charCenterX.lavinia - 10},${charHeadY + 5} ${charCenterX.lavinia + 10},${charHeadY + 5}`} fill="white" stroke="#c9a39c" strokeWidth="2" />
          <text x={charCenterX.lavinia} y={charHeadY - 32} textAnchor="middle" fontSize="14" fontWeight="600" fill="#553b43">
            Now it feels like home!
          </text>
        </g>
      )}

      {/* Replay button - shown when animation is complete */}
      {!isAnimating && showFinishedState && (
        <g
          onClick={() => {
            setAnimationTime(0);
            setShowFinishedState(false);
            setIsAnimating(true);
            startTimeRef.current = null;
          }}
          style={{ cursor: "pointer" }}
        >
          <title>Replay scene</title>
          <circle cx="800" cy="450" r="30" fill="#e4a8c0" opacity="0.3" />
        </g>
      )}
    </g>
  );
}
/* 17. DataAnnotation: training AI from a cozy home desk. */
function DataAnnotation({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2b2840" />
          <stop offset="1" stopColor="#433b5c" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-wall)`} />
      <Window x={160} y={160} w={300} h={280} sky="#1c2040" frame="#5a5070">
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={i} cx={(i * 61) % 300} cy={(i * 37) % 180} r="1.6" fill="#fff" className="wk-twinkle-slow" />
        ))}
        <circle cx="230" cy="60" r="24" fill="#f6efd0" />
        <rect y="200" width="300" height="80" fill="#14162c" />
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={10 + i * 30} y={210 + (i % 3) * 18} width="8" height="10" fill="#ffd27f" opacity="0.8" />
        ))}
      </Window>
      {/* Fairy lights */}
      <path d="M560 120 Q800 180 1040 120 T 1520 120" stroke="#6a6080" strokeWidth="2" fill="none" />
      <g className="wk-twinkle">
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={i} cx={580 + i * 60} cy={130 + Math.sin(i) * 18} r="6" fill={["#ffd27f", "#ff8fb8", "#8fc7ff"][i % 3]} />
        ))}
      </g>
      {/* Floating chat bubbles */}
      <g className="wk-float">
        <rect x="700" y="230" width="230" height="60" rx="20" fill="#f4eefc" />
        <text x="716" y="266" fontSize="18" fill="#3a3346">Is this answer helpful?</text>
        <rect x="1180" y="200" width="200" height="60" rx="20" fill="#7a3158" />
        <text x="1196" y="236" fontSize="18" fill="#fff">Rated ★★★★★</text>
        <rect x="1240" y="300" width="160" height="50" rx="18" fill="#3fa07f" />
        <text x="1258" y="332" fontSize="18" fill="#fff">✓ fact-checked</text>
      </g>
      {/* Desk + laptop with an AI chat */}
      <Glow id={`${id}-screen`} cx={1030} cy={470} r={300} color="#b9a6ff" opacity={0.4} />
      <rect x="760" y="600" width="600" height="22" rx="4" fill="#8a6a52" />
      <rect x="780" y="622" width="18" height="158" fill="#6e5440" />
      <rect x="1322" y="622" width="18" height="158" fill="#6e5440" />
      <path d="M890 600 L910 370 L1170 370 L1150 600 Z" fill="#3a3f4b" />
      <path d="M902 588 L920 382 L1160 382 L1140 588 Z" fill="#f7f5fb" />
      <g>
        <rect x="930" y="400" width="150" height="34" rx="12" fill="#e8e2f6" />
        <rect x="940" y="412" width="120" height="8" rx="4" fill="#b9add6" />
        <rect x="990" y="448" width="150" height="54" rx="12" fill="#7a3158" />
        <rect x="1000" y="460" width="120" height="8" rx="4" fill="#f4c6dc" />
        <rect x="1000" y="476" width="90" height="8" rx="4" fill="#f4c6dc" />
        <rect x="926" y="516" width="160" height="34" rx="12" fill="#e8e2f6" />
        <rect x="936" y="528" width="100" height="8" rx="4" fill="#b9add6" />
        <rect x="1100" y="560" width="36" height="16" rx="8" fill="#3fa07f" />
      </g>
      <path d="M860 600 L1190 600 L1200 612 L850 612 Z" fill="#9aa0ad" />
      <rect x="1230" y="560" width="34" height="40" rx="5" fill="#d8ccf2" />
      <path d="M1264 568 Q1280 576 1264 590" stroke="#d8ccf2" strokeWidth="4" fill="none" />
      <path d="M1210 520 L1230 540 L1300 470" stroke="#e6c27a" strokeWidth="6" fill="none" />
      <circle cx="1304" cy="466" r="14" fill="#ffe2a8" />
      <Floor id={id} top="#5a4a62" bottom="#3a3046" />
    </g>
  );
}

/* 17. Today: sunrise over the Rockies, and a signpost to what comes next. */
function Today({ id }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6b6c8" />
          <stop offset="0.5" stopColor="#ffd9b0" />
          <stop offset="1" stopColor="#fff1dc" />
        </linearGradient>
      </defs>
      <rect x={L} y="0" width={W} height={FLOOR} fill={`url(#${id}-sky)`} />
      <g className="wk-sun">
        <Glow id={`${id}-sunglow`} cx={1200} cy={460} r={360} color="#fff2c0" opacity={0.9} />
        <circle cx="1200" cy="460" r="90" fill="#ffe7a6" />
      </g>
      <path d={`M${L} 560 L200 380 L340 460 L520 300 L700 470 L900 360 L1080 500 L1300 420 L1500 520 L1720 400 L${L + W} 560 Z`} fill="#c9a2b8" opacity="0.7" />
      <path d={`M${L} 600 L260 480 L460 560 L700 460 L980 580 L1260 500 L1500 590 L${L + W} 520 L${L + W} 640 L${L} 640 Z`} fill="#a77f9a" opacity="0.75" />
      <path d={`M${L} 700 Q400 600 800 660 T ${L + W} 640 V ${FLOOR} H${L} Z`} fill="#d9b47a" />
      {/* Birds */}
      <g className="wk-drift" stroke="#7a5068" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M700 200 q12 -10 24 0 q12 -10 24 0" />
        <path d="M770 160 q10 -8 20 0 q10 -8 20 0" />
        <path d="M640 250 q9 -7 18 0 q9 -7 18 0" />
      </g>
      {/* Signpost */}
      <rect x="1110" y="500" width="16" height="280" fill="#7a5431" />
      <g className="wk-pulse-soft">
        <path d="M1126 520 L1380 520 L1410 552 L1380 584 L1126 584 Z" fill="#7a3158" />
        <text x="1260" y="562" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff">YOUR TEAM →</text>
      </g>
      <path d="M1110 610 L920 610 L896 636 L920 662 L1110 662 Z" fill="#c9a35a" />
      <text x="1006" y="645" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">← WHERE I CAME FROM</text>
      <Floor id={id} top="#cfae7e" bottom="#a88b60" />
      <path d={`M${L} ${FLOOR - 4} H${L + W}`} stroke="#e8d2a8" strokeWidth="6" strokeDasharray="60 40" />
    </g>
  );
}

export const scenes: Record<string, (props: SceneProps) => ReactNode> = {
  baby: Baby,
  games: Games,
  math: MathClass,
  london: London,
  "science-museum": ScienceMuseum,
  canada: LakeLouise,
  "high-school": HighSchool,
  mru: MRU,
  ucalgary: UCalgary,
  click: Click,
  covid: Covid,
  graduation: Graduation,
  atari: Atari,
  nobal: Nobal,
  marsworx: MarsWorx,
  laviart: Laviart,
  dataannotation: DataAnnotation,
  today: Today,
};

