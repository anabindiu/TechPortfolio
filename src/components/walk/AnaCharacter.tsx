import { forwardRef, useImperativeHandle, useRef } from "react";
import type { AnaAge, AnaOutfit } from "../../data/story";

/*
 * Ana, drawn from her photos: very long wavy chestnut hair with face-framing
 * strands, fair warm skin, rosy cheeks and a big smile. The figure is a small
 * jointed puppet (hips, knees, ankles, shoulders, elbows) posed every frame by
 * WalkInWorld, so the walk cycle follows the distance travelled and the feet
 * stay planted instead of sliding.
 *
 * Units: the figure faces right, feet on y = 240, hip at (61, 128).
 */

export const ANA_VIEWBOX = { x: -24, y: -30, w: 168, h: 270 };
/** Distance, in figure units, covered by one full gait cycle (two steps). */
export const ANA_STRIDE = 176;

const LEG = { thigh: 52, shin: 50 };
const HIP = { x: 61, y: 128 };
const SHOULDER = { x: 59, y: 72 };
const NECK = { x: 62, y: 60 };

const SKIN = "#f5cbb2";
const SKIN_SHADE = "#e5b096";
const SKIN_BACK = "#e9b89d";
const HAIR = "#6a3c22";
const HAIR_DARK = "#4b2816";
const HAIR_LIGHT = "#94603b";

type Palette = {
  top: string;
  topShade: string;
  upperArm: string;
  foreArm: string;
  thigh: string;
  shin: string;
  shoe: string;
  shoeSole: string;
  skirt?: { color: string; shade: string; hem: number; flare: number };
};

const palettes: Record<AnaOutfit, Palette> = {
  onesie: {
    top: "#f4a9c0",
    topShade: "#e58fab",
    upperArm: "#f4a9c0",
    foreArm: "#f4a9c0",
    thigh: "#f4a9c0",
    shin: "#f4a9c0",
    shoe: "#fff3f6",
    shoeSole: "#e8c9d3",
  },
  school: {
    top: "#ffffff",
    topShade: "#e6e2ea",
    upperArm: "#ffffff",
    foreArm: SKIN,
    thigh: SKIN,
    shin: "#fbfbfb",
    shoe: "#7a2333",
    shoeSole: "#3b1219",
    skirt: { color: "#2c3a63", shade: "#222d4f", hem: 170, flare: 7 },
  },
  travel: {
    top: "#e86f6a",
    topShade: "#cc5652",
    upperArm: "#e86f6a",
    foreArm: "#e86f6a",
    thigh: "#43597d",
    shin: "#43597d",
    shoe: "#f4f2ef",
    shoeSole: "#c9c3bd",
  },
  teen: {
    top: "#8b5b7e",
    topShade: "#734868",
    upperArm: "#8b5b7e",
    foreArm: "#8b5b7e",
    thigh: "#33405e",
    shin: "#33405e",
    shoe: "#f4f2ef",
    shoeSole: "#c9c3bd",
  },
  labcoat: {
    top: "#3f8c8a",
    topShade: "#33716f",
    upperArm: "#fbfbfd",
    foreArm: "#fbfbfd",
    thigh: "#33405e",
    shin: "#33405e",
    shoe: "#f4f2ef",
    shoeSole: "#c9c3bd",
    skirt: { color: "#fbfbfd", shade: "#e3e4ea", hem: 182, flare: 6 },
  },
  denim: {
    top: "#fbf8f4",
    topShade: "#e8e1d8",
    upperArm: SKIN,
    foreArm: SKIN,
    thigh: "#2d3346",
    shin: "#2d3346",
    shoe: "#f7f5f2",
    shoeSole: "#cfc8c0",
  },
  cozy: {
    top: "#8b5b7e",
    topShade: "#734868",
    upperArm: "#8b5b7e",
    foreArm: "#8b5b7e",
    thigh: "#8f8b94",
    shin: "#8f8b94",
    shoe: "#f0e6dc",
    shoeSole: "#c9bcae",
  },
  gown: {
    top: "#1f1c24",
    topShade: "#151318",
    upperArm: "#1f1c24",
    foreArm: "#1f1c24",
    thigh: "#2d3346",
    shin: SKIN,
    shoe: "#1d1b20",
    shoeSole: "#000",
    skirt: { color: "#1f1c24", shade: "#151318", hem: 214, flare: 10 },
  },
  sundress: {
    top: "#fdfbf7",
    topShade: "#ece6dc",
    upperArm: SKIN,
    foreArm: SKIN,
    thigh: SKIN,
    shin: SKIN,
    shoe: "#8a5a3a",
    shoeSole: "#5c3a24",
    skirt: { color: "#fdfbf7", shade: "#ebe4d8", hem: 196, flare: 12 },
  },
};

const headScale: Record<AnaAge, number> = { baby: 1.45, child: 1.18, teen: 1.04, adult: 1 };
/** Body below the neck is squashed and widened for younger Ana, anchored at the feet. */
export const bodyScale: Record<AnaAge, { x: number; y: number }> = {
  baby: { x: 1.3, y: 0.56 },
  child: { x: 1.08, y: 0.8 },
  teen: { x: 1.02, y: 0.96 },
  adult: { x: 1, y: 1 },
};
const FEET_Y = 240;

export type AnaHandle = {
  /** phase: gait cycle position, amount: 0 standing … 1 full stride, time: seconds. */
  pose: (phase: number, amount: number, time: number) => void;
};

type Props = { age: AnaAge; outfit: AnaOutfit; label: string };

const rad = (deg: number) => (deg * Math.PI) / 180;

export const AnaCharacter = forwardRef<AnaHandle, Props>(function AnaCharacter({ age, outfit, label }, ref) {
  const body = useRef<SVGGElement>(null);
  const torso = useRef<SVGGElement>(null);
  const head = useRef<SVGGElement>(null);
  const hairBack = useRef<SVGGElement>(null);
  const strand = useRef<SVGGElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const skirt = useRef<SVGPathElement>(null);
  const skirtShade = useRef<SVGPathElement>(null);
  const legs = {
    back: { hip: useRef<SVGGElement>(null), knee: useRef<SVGGElement>(null), ankle: useRef<SVGGElement>(null) },
    front: { hip: useRef<SVGGElement>(null), knee: useRef<SVGGElement>(null), ankle: useRef<SVGGElement>(null) },
  };
  const arms = {
    back: { shoulder: useRef<SVGGElement>(null), elbow: useRef<SVGGElement>(null) },
    front: { shoulder: useRef<SVGGElement>(null), elbow: useRef<SVGGElement>(null) },
  };
  const blink = useRef({ next: 2.5, until: 0 });
  const p = palettes[outfit];
  const hs = headScale[age];
  const bs = bodyScale[age];
  const neckY = FEET_Y - (FEET_Y - NECK.y) * bs.y;
  const headLift = neckY - NECK.y;
  const bodyTf = `translate(${NECK.x} ${FEET_Y}) scale(${bs.x} ${bs.y}) translate(${-NECK.x} ${-FEET_Y})`;
  const baby = age === "baby";

  useImperativeHandle(ref, () => ({
    pose(phase, amount, time) {
      const a = Math.max(0, Math.min(1, amount));
      const w = phase * Math.PI * 2;
      const stride = (baby ? 20 : 24) * a;

      const legPose = (offset: number) => {
        const hipAngle = stride * Math.sin(w + offset);
        const swing = Math.max(0, Math.sin(w + offset + Math.PI * 0.6));
        const knee = (4 + 50 * Math.pow(swing, 1.6)) * a + 2 * (1 - a);
        const toe = -10 * Math.max(0, Math.sin(w + offset - Math.PI * 0.35)) * a;
        return { hipAngle, knee, foot: hipAngle - knee + toe };
      };
      const front = legPose(0);
      const back = legPose(Math.PI);

      const set = (el: SVGGElement | null, tx: number, ty: number, deg: number) => {
        el?.setAttribute("transform", `translate(${tx} ${ty}) rotate(${deg.toFixed(2)})`);
      };
      set(legs.front.hip.current, 0, 0, -front.hipAngle);
      set(legs.front.knee.current, 0, LEG.thigh, front.knee);
      set(legs.front.ankle.current, 0, LEG.shin, front.foot);
      set(legs.back.hip.current, 0, 0, -back.hipAngle);
      set(legs.back.knee.current, 0, LEG.thigh, back.knee);
      set(legs.back.ankle.current, 0, LEG.shin, back.foot);

      const armSwing = (baby ? 14 : 20) * a;
      const frontArm = -armSwing * Math.sin(w);
      const backArm = armSwing * Math.sin(w);
      set(arms.front.shoulder.current, SHOULDER.x + 1, SHOULDER.y, -frontArm);
      set(arms.front.elbow.current, 0, 34, -(10 + 16 * Math.max(0, Math.sin(w + Math.PI)) * a + 4 * (1 - a)));
      set(arms.back.shoulder.current, SHOULDER.x - 3, SHOULDER.y + 1, -backArm);
      set(arms.back.elbow.current, 0, 34, -(10 + 16 * Math.max(0, Math.sin(w)) * a + 4 * (1 - a)));

      // Compass-gait hip drop, softened by knee flexion, plus idle breathing.
      const stanceAngle = Math.max(Math.abs(front.hipAngle), Math.abs(back.hipAngle));
      const drop = (LEG.thigh + LEG.shin + 8) * (1 - Math.cos(rad(stanceAngle))) * 0.8 * bs.y;
      const breathe = Math.sin(time * 2.2) * 0.6 * (1 - a);
      body.current?.setAttribute("transform", `translate(0 ${drop.toFixed(2)})`);
      torso.current?.setAttribute(
        "transform",
        `rotate(${(3 * a).toFixed(2)} ${HIP.x} ${HIP.y}) translate(0 ${breathe.toFixed(2)})`,
      );
      const nod = Math.sin(w * 2) * 1.2 * a + Math.sin(time * 0.9) * 1.5 * (1 - a);
      head.current?.setAttribute(
        "transform",
        `translate(${NECK.x} ${NECK.y + headLift}) rotate(${nod.toFixed(2)}) scale(${hs}) translate(${-NECK.x} ${-NECK.y})`,
      );
      const sway = -4 * a + Math.sin(w * 2 - 0.8) * 2.2 * a + Math.sin(time * 1.3) * 1.2 * (1 - a);
      hairBack.current?.setAttribute("transform", `rotate(${sway.toFixed(2)} 60 14)`);
      strand.current?.setAttribute("transform", `rotate(${(sway * 0.6).toFixed(2)} 70 24)`);

      // Blink every few seconds.
      const b = blink.current;
      if (time > b.next) {
        b.until = time + 0.13;
        b.next = time + 2.4 + Math.random() * 3;
      }
      const closed = time < b.until;
      eyes.current?.setAttribute("transform", closed ? "translate(0 35) scale(1 0.12) translate(0 -35)" : "");

      // Skirts and coats flare around whichever leg is out in front.
      if (p.skirt && skirt.current) {
        const { hem, flare } = p.skirt;
        const reach = hem - HIP.y;
        const fx = HIP.x + reach * Math.sin(rad(front.hipAngle));
        const bx = HIP.x + reach * Math.sin(rad(back.hipAngle));
        const right = Math.max(78 + flare, Math.max(fx, bx) + 10);
        const left = Math.min(44 - flare, Math.min(fx, bx) - 10);
        const swish = Math.sin(w * 2) * 2 * a;
        const d = `M47 116 L76 116 Q${80 + flare * 0.3} ${HIP.y + reach * 0.45} ${right} ${hem + swish} Q${(left + right) / 2} ${hem + 5 - swish} ${left} ${hem - swish} Q${44 - flare * 0.3} ${HIP.y + reach * 0.45} 47 116 Z`;
        skirt.current.setAttribute("d", d);
        skirtShade.current?.setAttribute(
          "d",
          `M47 116 L56 116 Q54 ${HIP.y + reach * 0.5} ${left + (right - left) * 0.3} ${hem + 2} Q${left + 4} ${hem + 1} ${left} ${hem - swish} Q${44 - flare * 0.3} ${HIP.y + reach * 0.45} 47 116 Z`,
        );
      }
    },
  }));

  const leg = (side: "back" | "front") => {
    const r = legs[side];
    const dim = side === "back";
    return (
      <g transform={`translate(${HIP.x} ${HIP.y})`}>
        <g ref={r.hip}>
          <path d="M-11 -8 Q0 -12 11 -6 L8.5 52 L-7.5 52 Z" fill={p.thigh} filter={dim ? "url(#ana-dim)" : undefined} />
          <g ref={r.knee} transform={`translate(0 ${LEG.thigh})`}>
            <path d="M-7.5 -1 L8.5 -1 Q8 20 5.5 50 L-5 50 Q-7 22 -7.5 -1 Z" fill={p.shin} filter={dim ? "url(#ana-dim)" : undefined} />
            {outfit === "school" ? <path d="M-6.5 -1 L7.5 -1 L7 8 L-6.3 8 Z" fill={SKIN} /> : null}
            <g ref={r.ankle} transform={`translate(0 ${LEG.shin})`}>
              {outfit === "sundress" ? (
                <>
                  <path d="M-5 -2 Q2 -4 6 -2 Q14 1 15 6 L-5 6 Z" fill={dim ? SKIN_BACK : SKIN} />
                  <path d="M-6 6 L16 6 Q17 9 15 10 L-6 10 Z" fill={p.shoe} />
                  <path d="M-3 -1 L9 4 M4 -2 L4 6" stroke={p.shoe} strokeWidth="1.6" />
                </>
              ) : (
                <>
                  <path
                    d="M-6 -3 L6 -4 Q15 -1 17 5 L17 8 L-6 8 Z"
                    fill={p.shoe}
                    filter={dim ? "url(#ana-dim)" : undefined}
                  />
                  <path d="M-6 6.5 L17 6.5 L17 9 L-6 9 Z" fill={p.shoeSole} />
                </>
              )}
            </g>
          </g>
        </g>
      </g>
    );
  };

  const arm = (side: "back" | "front") => {
    const r = arms[side];
    const dim = side === "back";
    const sleeveFlare = outfit === "gown";
    return (
      <g ref={r.shoulder} transform={`translate(${SHOULDER.x} ${SHOULDER.y})`}>
        <path
          d={sleeveFlare ? "M-7 -5 Q0 -9 7 -5 L9 36 L-8 36 Z" : "M-6.5 -5 Q0 -9 6.5 -5 L5.2 35 L-5.2 35 Z"}
          fill={p.upperArm}
          filter={dim ? "url(#ana-dim)" : undefined}
        />
        <g ref={r.elbow} transform="translate(0 34)">
          <path
            d={sleeveFlare ? "M-8 0 L9 0 L10 26 L-9 26 Z" : "M-5.2 -1 L5.2 -1 L4 29 L-4 29 Z"}
            fill={p.foreArm}
            filter={dim ? "url(#ana-dim)" : undefined}
          />
          {p.foreArm !== SKIN && !sleeveFlare ? <path d="M-4.2 25 L4.2 25 L4 29 L-4 29 Z" fill={p.topShade} /> : null}
          <ellipse cx="0.5" cy={sleeveFlare ? 29 : 32.5} rx="4.4" ry="5" fill={dim ? SKIN_BACK : SKIN} />
        </g>
      </g>
    );
  };

  const hairLength = baby ? 0 : age === "child" ? 104 : 140;

  return (
    <svg
      viewBox={`${ANA_VIEWBOX.x} ${ANA_VIEWBOX.y} ${ANA_VIEWBOX.w} ${ANA_VIEWBOX.h}`}
      className="h-full w-auto overflow-visible"
      role="img"
      aria-label={label}
    >
      <defs>
        <filter id="ana-dim">
          <feColorMatrix type="matrix" values="0.82 0 0 0 0  0 0.82 0 0 0  0 0 0.84 0 0  0 0 0 1 0" />
        </filter>
        <linearGradient id="ana-hair" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={HAIR} />
          <stop offset="0.7" stopColor={HAIR} />
          <stop offset="1" stopColor={HAIR_LIGHT} />
        </linearGradient>
        <linearGradient id="ana-denim" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#7d9fc7" />
          <stop offset="1" stopColor="#5d7fab" />
        </linearGradient>
        <radialGradient id="ana-cheek">
          <stop offset="0" stopColor="#f08a94" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f08a94" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="62" cy="241" rx={baby ? 24 : 30} ry="4.5" fill="#1e1424" opacity="0.18" />

      <g ref={body}>
        {/* Long wavy hair falls behind everything. */}
        <g transform={`translate(0 ${headLift})`}>
        <g ref={hairBack}>
          {hairLength > 0 ? (
            <path
              d={`M46 20 C52 4 78 2 84 18 C88 30 84 44 80 56 C78 ${70} 80 ${84} 76 ${hairLength - 40} C72 ${hairLength - 22} 70 ${hairLength - 10} 60 ${hairLength} C54 ${hairLength + 5} 44 ${hairLength + 2} 38 ${hairLength - 6} C42 ${hairLength - 16} 34 ${hairLength - 28} 36 ${hairLength - 44} C38 ${hairLength - 58} 32 ${70} 36 56 C38 44 42 30 46 20 Z`}
              fill="url(#ana-hair)"
              transform={`translate(${NECK.x} ${NECK.y}) scale(${Math.min(hs, 1.08)}) translate(${-NECK.x} ${-NECK.y})`}
            />
          ) : null}
          {hairLength > 0 ? (
            <g
              stroke={HAIR_DARK}
              strokeWidth="1.3"
              fill="none"
              opacity="0.55"
              strokeLinecap="round"
              transform={`translate(${NECK.x} ${NECK.y}) scale(${Math.min(hs, 1.08)}) translate(${-NECK.x} ${-NECK.y})`}
            >
              <path d={`M48 40 C44 60 50 76 44 ${hairLength - 30} C42 ${hairLength - 18} 46 ${hairLength - 10} 44 ${hairLength - 4}`} />
              <path d={`M60 46 C56 66 62 82 56 ${hairLength - 24} C54 ${hairLength - 12} 58 ${hairLength - 4} 56 ${hairLength + 2}`} />
              <path d={`M70 52 C68 70 72 86 68 ${hairLength - 20}`} stroke={HAIR_LIGHT} />
            </g>
          ) : null}
        </g>

        </g>

        <g transform={bodyTf}>
        {leg("back")}
        {arm("back")}

        <g ref={torso}>
          {outfit === "school" || outfit === "teen" ? (
            <g>
              <rect x="30" y="76" width="20" height="40" rx="7" fill={outfit === "school" ? "#c8435a" : "#3f6e8c"} />
              <rect x="32" y="80" width="14" height="14" rx="4" fill={outfit === "school" ? "#a8344a" : "#32596f"} />
            </g>
          ) : null}
          {/* Neck */}
          <path d="M57 54 L67 54 L68 70 L56 70 Z" fill={SKIN_SHADE} />
          {/* Torso */}
          <path d="M45 70 Q61 62 77 68 Q82 84 79 98 Q76 110 77 120 L46 120 Q43 106 44 94 Q43 80 45 70 Z" fill={p.top} />
          <path d="M47 70 Q52 67 56 66 Q52 90 54 120 L48 120 Q46 106 46.5 94 Q45 80 47 70 Z" fill={p.topShade} />
          {outfit === "sundress" || outfit === "denim" ? (
            <path d="M56 70 Q62 74 71 70" stroke={SKIN} strokeWidth="5" fill="none" />
          ) : null}
          {outfit === "sundress" ? (
            <path d="M50 68 L52 74 M72 68 L71 74" stroke="#fdfbf7" strokeWidth="2" />
          ) : null}
          {outfit === "denim" ? (
            <g>
              {/* Denim vest from the coding-desk photo, worn open over a white top. */}
              <path d="M46.5 69 Q52 65 58 66 L66 92 L70 121 L48 121 Q45.5 104 46 92 Q45 80 46.5 69 Z" fill="url(#ana-denim)" />
              <path d="M58 66 L66 92 L70 121" stroke="#4a6894" strokeWidth="1.2" fill="none" />
              <path d="M57.5 68 L65 92 L68.5 120" stroke="#e9c27a" strokeWidth="0.7" strokeDasharray="1.6 1.4" fill="none" />
              <rect x="50" y="82" width="9" height="8" rx="1.5" fill="none" stroke="#e9c27a" strokeWidth="0.7" strokeDasharray="1.4 1.2" />
              <circle cx="64" cy="98" r="1.2" fill="#c9a35a" />
              <path d="M70 76 Q74 79 76 76" stroke="#efe9e1" strokeWidth="1" fill="none" />
            </g>
          ) : null}
          {outfit === "cozy" || outfit === "teen" ? (
            <path d="M54 66 Q62 76 72 68" stroke={p.topShade} strokeWidth="2.2" fill="none" />
          ) : null}
          {outfit === "cozy" ? <path d="M57 68 Q62 74 69 68 L66 66 Q62 70 59 66 Z" fill="#fbf8f4" /> : null}
          {outfit === "travel" ? (
            <path d="M62 66 L66 120 M60 80 L64 80 M60 96 L65 96" stroke={p.topShade} strokeWidth="1.4" fill="none" />
          ) : null}
          {outfit === "gown" ? (
            <path d="M56 64 Q60 90 62 124 L68 124 Q66 92 64 64 Z" fill="#c8102e" />
          ) : null}
          {outfit === "gown" ? <path d="M58 64 Q61 90 63 124" stroke="#f1be48" strokeWidth="1.4" fill="none" /> : null}

          {/* Hips / pants top */}
          {!p.skirt ? <path d="M46 116 L77 116 L80 138 L43 138 Z" fill={p.thigh} /> : null}
          {outfit === "denim" || outfit === "travel" || outfit === "teen" ? (
            <path d="M47 117 L76 117" stroke="#1c2130" strokeWidth="2" />
          ) : null}
        </g>

        {leg("front")}

        {p.skirt ? (
          <g>
            <path ref={skirt} d="M47 116 L76 116 L80 170 L42 170 Z" fill={p.skirt.color} />
            <path ref={skirtShade} d="" fill={p.skirt.shade} />
          </g>
        ) : null}
        {outfit === "labcoat" ? (
          <path d="M46 70 Q53 66 58 66 L62 120 L58 176 L44 176 Q42 120 46 70 Z" fill="#fbfbfd" />
        ) : null}
        {outfit === "labcoat" ? <path d="M58 66 L62 120 L58 176" stroke="#d5d7e0" strokeWidth="1" fill="none" /> : null}

        </g>

        {/* Far-side strand falls in front of the shoulder, swaying as she walks */}
        {!baby ? (
          <g transform={`translate(0 ${headLift})`}>
          <g ref={strand}>
            <path
              d={`M70 24 Q79 36 78 52 Q77 66 80 ${age === "child" ? 80 : 92} Q83 ${age === "child" ? 90 : 104} 77 ${age === "child" ? 96 : 114} Q78 ${age === "child" ? 84 : 98} 74 80 Q71 64 73 50 Q73 36 66 28 Z`}
              fill={HAIR}
              transform={`translate(${NECK.x} ${NECK.y}) scale(${Math.min(hs, 1.08)}) translate(${-NECK.x} ${-NECK.y})`}
            />
          </g>
          </g>
        ) : null}

        <g ref={head}>
          {/* Face, three-quarter view facing right */}
          <path
            d="M50 30 Q50 13 65 12 Q80 12 81 28 Q82 36 81 41 Q79 51 71 55.5 Q64 58 58 54 Q50 48 50 38 Z"
            fill={SKIN}
          />
          <path d="M50 30 Q50 20 56 16 Q52 30 54 44 Q55 50 58 54 Q50 48 50 38 Z" fill={SKIN_SHADE} opacity="0.55" />
          {/* Rosy cheeks */}
          <ellipse cx="63" cy="44" rx="6" ry="4" fill="url(#ana-cheek)" />
          <ellipse cx="78.5" cy="42.5" rx="3" ry="3" fill="url(#ana-cheek)" />
          {/* Brows */}
          <path d="M60 27.5 Q65 25.5 69.5 27.5" stroke={HAIR_DARK} strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M74 27 Q77 26 79.5 27.4" stroke={HAIR_DARK} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          {/* Eyes, smiling and warm brown */}
          <g ref={eyes}>
            <path d="M60.5 34.5 Q65 30.5 69.5 34.5 Q65 37.5 60.5 34.5 Z" fill="#fff" />
            <circle cx="65.4" cy="34" r="2.5" fill="#5a3520" />
            <circle cx="65.4" cy="34" r="1.2" fill="#22130b" />
            <circle cx="66.3" cy="33" r="0.7" fill="#fff" />
            <path d="M60 34.6 Q65 29.6 70 34" stroke="#2a1810" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M74.5 34.2 Q77.5 31.4 80 33.8 Q77.5 36 74.5 34.2 Z" fill="#fff" />
            <circle cx="77.6" cy="33.8" r="1.9" fill="#5a3520" />
            <circle cx="78.1" cy="33.1" r="0.5" fill="#fff" />
            <path d="M74.2 34.2 Q77.5 30.6 80.4 33.4" stroke="#2a1810" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          </g>
          {/* Nose */}
          <path d="M79.5 35 Q83 41 80 43.5 Q78.6 44 77.6 43.4" stroke={SKIN_SHADE} strokeWidth="1.3" fill="none" strokeLinecap="round" />
          {/* Big smile */}
          <path d="M67.5 47 Q73.5 53.5 79.5 46.5 Q73.5 49 67.5 47 Z" fill="#b5495b" />
          <path d="M68.5 47.3 Q73.5 49.6 78.5 46.9 L78 48.2 Q73.5 50.6 69 48.3 Z" fill="#fff" />

          {/* Hair on top: middle part, face-framing strands */}
          {baby ? (
            <g fill={HAIR}>
              <path d="M49 30 Q48 12 64 10 Q80 10 82 24 Q76 17 68 18 Q70 14 66 14 Q62 20 54 22 Q50 26 49 30 Z" />
              <path d="M66 11 Q70 4 74 8 Q70 8 68 12 Z" />
              <circle cx="51" cy="20" r="3.5" fill="#f4a9c0" />
            </g>
          ) : (
            <g>
              <path
                d="M47 34 Q45 12 63 8 Q80 6 83 21 Q79 17.5 73 17 Q69 16 66 16 Q60 20 55 26 Q51 30 50 40 Z"
                fill={HAIR}
              />
              <path d="M66 16 Q63 9 58 9" stroke={HAIR_DARK} strokeWidth="1" fill="none" />
              <path d="M62 10 Q54 14 50 26" stroke={HAIR_LIGHT} strokeWidth="1.2" fill="none" opacity="0.7" />
              {/* Near-side curtain falling behind the ear and over the shoulder */}
              <path
                d={`M47 30 Q44 46 48 58 Q50 70 46 ${age === "child" ? 84 : 96} Q54 ${age === "child" ? 78 : 86} 54 68 Q55 56 52 44 Q51 36 52 30 Z`}
                fill={HAIR}
              />
              <path d="M49 40 Q48 56 50 70" stroke={HAIR_DARK} strokeWidth="1" fill="none" opacity="0.6" />
            </g>
          )}
          {outfit === "gown" ? (
            <g>
              <path d="M44 10 L66 2 L90 10 L66 18 Z" fill="#1f1c24" />
              <path d="M52 12 Q66 22 80 12 L80 17 Q66 24 52 17 Z" fill="#151318" />
              <path d="M66 10 Q84 12 86 26" stroke="#f1be48" strokeWidth="1.4" fill="none" />
              <circle cx="86" cy="28" r="2" fill="#f1be48" />
            </g>
          ) : null}
        </g>

        <g transform={bodyTf}>{arm("front")}</g>
      </g>
    </svg>
  );
});
