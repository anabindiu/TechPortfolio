import { forwardRef, useImperativeHandle, useRef } from "react";
import type { AnaAge, AnaOutfit } from "../../data/story";

export const VG_ILLUSTRATION_VIEWBOX = { x: 0, y: 0, w: 100, h: 140 };

export type VGIllustrationAnaHandle = {
  pose: (phase: number, amount: number, time: number) => void;
};

type Props = {
  age: AnaAge;
  outfit?: AnaOutfit;
  label: string;
};

export const VGIllustrationAnaCharacter = forwardRef<VGIllustrationAnaHandle, Props>(
  ({ age, outfit: _outfit, label }, ref) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useImperativeHandle(
      ref,
      () => ({
        pose: (phase: number, amount: number, _time: number) => {
          if (!svgRef.current) return;

          const legOffset = Math.sin(phase * Math.PI * 2) * 2;
          const bobOffset = Math.abs(Math.sin(phase * Math.PI * 2)) * 1;

          const leftLeg = svgRef.current.querySelector('[data-part="left-leg"]');
          const rightLeg = svgRef.current.querySelector('[data-part="right-leg"]');
          const body = svgRef.current.querySelector('[data-part="body"]');

          if (leftLeg) (leftLeg as SVGElement).style.transform = `translateY(${legOffset}px)`;
          if (rightLeg) (rightLeg as SVGElement).style.transform = `translateY(${-legOffset}px)`;
          if (body) (body as SVGElement).style.transform = `translateY(${-bobOffset * amount}px)`;
        },
      }),
      []
    );

    const isAdult = age === "adult";

    return (
      <svg
        ref={svgRef}
        viewBox={`${VG_ILLUSTRATION_VIEWBOX.x} ${VG_ILLUSTRATION_VIEWBOX.y} ${VG_ILLUSTRATION_VIEWBOX.w} ${VG_ILLUSTRATION_VIEWBOX.h}`}
        className="h-full w-full"
        aria-label={label}
      >
        {/* VG Illustration Style Ana Character */}

        <defs>
          <style>
            {`
              .vg-hair { fill: #6a3c22; stroke: #4a2816; stroke-width: 0.5; }
              .vg-skin { fill: #f5cbb2; stroke: #d4a574; stroke-width: 0.5; }
              .vg-eye-white { fill: #ffffff; stroke: #333333; stroke-width: 0.4; }
              .vg-iris { fill: #3b82f6; stroke: #1e40af; stroke-width: 0.3; }
              .vg-mouth { fill: #d97a8a; stroke: #c85a6a; stroke-width: 0.3; }
              .vg-blush { fill: #e89ba5; opacity: 0.7; }
              .vg-outfit { fill: #2a4a8a; stroke: #1a2a5a; stroke-width: 0.5; }
              .vg-arm { fill: #f5cbb2; stroke: #d4a574; stroke-width: 0.4; }
              .vg-shoe { fill: #8b6f47; stroke: #6b5345; stroke-width: 0.4; }
            `}
          </style>
        </defs>

        <g data-part="body">
          {/* Head */}
          <circle cx="50" cy="30" r="15" className="vg-skin" />

          {/* Hair - Long and flowing */}
          {isAdult ? (
            <>
              {/* Back hair */}
              <path d="M 35 25 Q 30 35 32 50 Q 33 55 35 60" className="vg-hair" fill="none" stroke="#6a3c22" strokeWidth="3" strokeLinecap="round" />
              <path d="M 65 25 Q 70 35 68 50 Q 67 55 65 60" className="vg-hair" fill="none" stroke="#6a3c22" strokeWidth="3" strokeLinecap="round" />
              {/* Top hair */}
              <ellipse cx="50" cy="16" rx="18" ry="12" className="vg-hair" />
              {/* Hair highlights */}
              <path d="M 40 18 Q 45 14 50 15 Q 55 14 60 18" className="vg-hair" fill="none" stroke="#8a5c3a" strokeWidth="1.5" opacity="0.6" />
            </>
          ) : (
            <>
              {/* Shorter hair for younger ages */}
              <ellipse cx="50" cy="18" rx="16" ry="11" className="vg-hair" />
              <path d="M 36 28 Q 32 35 34 45" className="vg-hair" fill="none" stroke="#6a3c22" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 64 28 Q 68 35 66 45" className="vg-hair" fill="none" stroke="#6a3c22" strokeWidth="2.5" strokeLinecap="round" />
            </>
          )}

          {/* Eyes */}
          <ellipse cx="43" cy="28" rx="4" ry="5" className="vg-eye-white" />
          <ellipse cx="57" cy="28" rx="4" ry="5" className="vg-eye-white" />

          {/* Iris */}
          <circle cx="43" cy="30" r="2.5" className="vg-iris" />
          <circle cx="57" cy="30" r="2.5" className="vg-iris" />

          {/* Pupils */}
          <circle cx="43" cy="30" r="1.2" fill="#000000" />
          <circle cx="57" cy="30" r="1.2" fill="#000000" />

          {/* Eye shine */}
          <circle cx="44.5" cy="28.5" r="0.8" fill="#ffffff" />
          <circle cx="58.5" cy="28.5" r="0.8" fill="#ffffff" />

          {/* Nose */}
          <line x1="50" y1="30" x2="50" y2="35" stroke="#d4a574" strokeWidth="0.6" strokeLinecap="round" />

          {/* Mouth - gentle smile */}
          <path d="M 46 38 Q 50 40 54 38" className="vg-mouth" fill="none" stroke="#c85a6a" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 46 38 Q 50 39 54 38" fill="#d97a8a" opacity="0.5" />

          {/* Cheeks */}
          <circle cx="38" cy="33" r="3.5" className="vg-blush" />
          <circle cx="62" cy="33" r="3.5" className="vg-blush" />

          {/* Neck */}
          <rect x="45" y="43" width="10" height="6" className="vg-skin" />

          {/* Denim Vest Body */}
          <rect x="32" y="49" width="36" height="28" rx="2" className="vg-outfit" />

          {/* Vest center opening */}
          <rect x="49" y="52" width="2" height="20" fill="#f5f5f5" />

          {/* Vest buttons - gold */}
          <circle cx="38" cy="58" r="1.2" fill="#ffd700" stroke="#d4af37" strokeWidth="0.4" />
          <circle cx="62" cy="58" r="1.2" fill="#ffd700" stroke="#d4af37" strokeWidth="0.4" />

          {/* Arms */}
          <g data-part="left-arm">
            <rect x="20" y="52" width="10" height="20" rx="4" className="vg-arm" />
          </g>
          <g data-part="right-arm">
            <rect x="70" y="52" width="10" height="20" rx="4" className="vg-arm" />
          </g>

          {/* Legs */}
          <g data-part="left-leg">
            <rect x="40" y="77" width="7" height="22" rx="3" className="vg-skin" />
            {/* Shoe */}
            <ellipse cx="43.5" cy="102" rx="4" ry="3.5" className="vg-shoe" />
          </g>

          <g data-part="right-leg">
            <rect x="53" y="77" width="7" height="22" rx="3" className="vg-skin" />
            {/* Shoe */}
            <ellipse cx="56.5" cy="102" rx="4" ry="3.5" className="vg-shoe" />
          </g>
        </g>
      </svg>
    );
  }
);

VGIllustrationAnaCharacter.displayName = "VGIllustrationAnaCharacter";
