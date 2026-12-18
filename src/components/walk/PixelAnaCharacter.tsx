import { forwardRef, useImperativeHandle, useRef } from "react";
import type { AnaAge, AnaOutfit } from "../../data/story";

export const PIXEL_ANA_VIEWBOX = { x: 0, y: 0, w: 64, h: 96 };

export type PixelAnaHandle = {
  pose: (phase: number, amount: number, time: number) => void;
};

type Props = {
  age: AnaAge;
  outfit?: AnaOutfit;
  label: string;
};

export const PixelAnaCharacter = forwardRef<PixelAnaHandle, Props>(
  ({ age, outfit: _outfit, label }, ref) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useImperativeHandle(
      ref,
      () => ({
        pose: (phase: number, amount: number, _time: number) => {
          if (!svgRef.current) return;

          // Simple walking animation using phase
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

    return (
      <svg
        ref={svgRef}
        viewBox={`${PIXEL_ANA_VIEWBOX.x} ${PIXEL_ANA_VIEWBOX.y} ${PIXEL_ANA_VIEWBOX.w} ${PIXEL_ANA_VIEWBOX.h}`}
        className="h-full w-full"
        style={{ imageRendering: "pixelated" }}
        aria-label={label}
      >
        {/* Stardew Valley inspired pixel art character */}
        <defs>
          <style>{`
            @media (prefers-color-scheme: dark) {
              .pixel-bg { background: #000; }
            }
          `}</style>
        </defs>

        {/* Baby Version (0-3 years) */}
        {age === "baby" && (
          <g data-part="body">
            {/* Head */}
            <rect x="22" y="8" width="20" height="20" fill="#f5cbb2" />
            {/* Hair - long dark brown wavy */}
            <rect x="20" y="6" width="4" height="22" fill="#6a3c22" />
            <rect x="40" y="6" width="4" height="22" fill="#6a3c22" />
            <rect x="24" y="4" width="16" height="4" fill="#6a3c22" />
            {/* Eyes */}
            <rect x="27" y="14" width="2" height="2" fill="#000" />
            <rect x="37" y="14" width="2" height="2" fill="#000" />
            {/* Smile */}
            <rect x="31" y="18" width="2" height="1" fill="#e5b096" />
            <rect x="32" y="19" width="2" height="1" fill="#e5b096" />
            {/* Body - onesie pink */}
            <rect x="20" y="28" width="24" height="16" fill="#f4a9c0" />
            {/* Arms */}
            <rect x="16" y="30" width="4" height="12" fill="#f5cbb2" />
            <rect x="44" y="30" width="4" height="12" fill="#f5cbb2" />
            {/* Legs */}
            <g data-part="left-leg">
              <rect x="24" y="44" width="4" height="12" fill="#f4a9c0" />
              <rect x="24" y="56" width="4" height="4" fill="#8b7355" />
            </g>
            <g data-part="right-leg">
              <rect x="36" y="44" width="4" height="12" fill="#f4a9c0" />
              <rect x="36" y="56" width="4" height="4" fill="#8b7355" />
            </g>
          </g>
        )}

        {/* Child Version (4-11 years) */}
        {age === "child" && (
          <g data-part="body">
            {/* Head */}
            <rect x="20" y="6" width="24" height="24" fill="#f5cbb2" />
            {/* Hair - long dark brown */}
            <rect x="18" y="4" width="4" height="28" fill="#6a3c22" />
            <rect x="42" y="4" width="4" height="28" fill="#6a3c22" />
            <rect x="22" y="2" width="20" height="4" fill="#6a3c22" />
            {/* Face frame strands */}
            <rect x="18" y="12" width="2" height="12" fill="#6a3c22" />
            <rect x="44" y="12" width="2" height="12" fill="#6a3c22" />
            {/* Eyes */}
            <rect x="27" y="16" width="2" height="2" fill="#000" />
            <rect x="37" y="16" width="2" height="2" fill="#000" />
            {/* Cheeks */}
            <rect x="24" y="22" width="2" height="1" fill="#e5a5a5" />
            <rect x="38" y="22" width="2" height="1" fill="#e5a5a5" />
            {/* Smile */}
            <rect x="31" y="24" width="2" height="1" fill="#e5b096" />
            {/* Top - denim vest style */}
            <rect x="18" y="30" width="28" height="14" fill="#4a5f8f" />
            {/* Arms */}
            <rect x="14" y="32" width="4" height="14" fill="#f5cbb2" />
            <rect x="46" y="32" width="4" height="14" fill="#f5cbb2" />
            {/* Pants */}
            <rect x="20" y="44" width="24" height="12" fill="#3d4d6b" />
            {/* Shoes */}
            <g data-part="left-leg">
              <rect x="22" y="56" width="6" height="6" fill="#8b7355" />
              <rect x="22" y="62" width="6" height="2" fill="#6b5345" />
            </g>
            <g data-part="right-leg">
              <rect x="36" y="56" width="6" height="6" fill="#8b7355" />
              <rect x="36" y="62" width="6" height="2" fill="#6b5345" />
            </g>
          </g>
        )}

        {/* Teen Version (12-17 years) */}
        {age === "teen" && (
          <g data-part="body">
            {/* Head */}
            <rect x="18" y="4" width="28" height="26" fill="#f5cbb2" />
            {/* Hair - long wavy dark brown */}
            <rect x="16" y="2" width="4" height="32" fill="#6a3c22" />
            <rect x="44" y="2" width="4" height="32" fill="#6a3c22" />
            <rect x="20" y="0" width="24" height="4" fill="#6a3c22" />
            {/* Face frame strands */}
            <rect x="16" y="12" width="2" height="14" fill="#6a3c22" />
            <rect x="46" y="12" width="2" height="14" fill="#6a3c22" />
            {/* Eyes */}
            <rect x="27" y="14" width="2" height="2" fill="#000" />
            <rect x="37" y="14" width="2" height="2" fill="#000" />
            {/* Cheeks rosy */}
            <rect x="24" y="22" width="2" height="2" fill="#d99ab6" />
            <rect x="38" y="22" width="2" height="2" fill="#d99ab6" />
            {/* Smile */}
            <rect x="31" y="26" width="2" height="1" fill="#e5b096" />
            {/* Top */}
            <rect x="16" y="30" width="32" height="16" fill="#f5a5c0" />
            {/* Arms */}
            <rect x="12" y="32" width="4" height="16" fill="#f5cbb2" />
            <rect x="48" y="32" width="4" height="16" fill="#f5cbb2" />
            {/* Pants */}
            <rect x="18" y="46" width="28" height="12" fill="#3d4d6b" />
            {/* Shoes */}
            <g data-part="left-leg">
              <rect x="20" y="58" width="8" height="6" fill="#8b7355" />
              <rect x="20" y="64" width="8" height="2" fill="#6b5345" />
            </g>
            <g data-part="right-leg">
              <rect x="36" y="58" width="8" height="6" fill="#8b7355" />
              <rect x="36" y="64" width="8" height="2" fill="#6b5345" />
            </g>
          </g>
        )}

        {/* Adult Version (18+) */}
        {age === "adult" && (
          <g data-part="body">
            {/* Head */}
            <rect x="16" y="2" width="32" height="28" fill="#f5cbb2" />
            {/* Hair - long wavy dark brown, very long */}
            <rect x="14" y="0" width="4" height="36" fill="#6a3c22" />
            <rect x="46" y="0" width="4" height="36" fill="#6a3c22" />
            <rect x="18" y="-2" width="28" height="4" fill="#6a3c22" />
            {/* Hair layers/waves */}
            <rect x="14" y="12" width="2" height="16" fill="#6a3c22" opacity="0.8" />
            <rect x="48" y="12" width="2" height="16" fill="#6a3c22" opacity="0.8" />
            {/* Eyes */}
            <rect x="26" y="12" width="2" height="2" fill="#000" />
            <rect x="36" y="12" width="2" height="2" fill="#000" />
            {/* Cheeks rosy */}
            <rect x="22" y="20" width="2" height="2" fill="#d99ab6" />
            <rect x="40" y="20" width="2" height="2" fill="#d99ab6" />
            {/* Smile */}
            <rect x="30" y="24" width="4" height="1" fill="#e5b096" />
            {/* Denim vest */}
            <rect x="14" y="30" width="36" height="4" fill="#4a5f8f" />
            <rect x="14" y="34" width="36" height="14" fill="#ffffff" opacity="0.9" />
            {/* Vest details */}
            <rect x="16" y="36" width="2" height="2" fill="#d4af37" />
            <rect x="46" y="36" width="2" height="2" fill="#d4af37" />
            {/* Arms */}
            <rect x="10" y="32" width="4" height="18" fill="#f5cbb2" />
            <rect x="50" y="32" width="4" height="18" fill="#f5cbb2" />
            {/* Pants */}
            <rect x="16" y="48" width="32" height="12" fill="#3d4d6b" />
            {/* Shoes */}
            <g data-part="left-leg">
              <rect x="18" y="60" width="8" height="6" fill="#8b7355" />
              <rect x="18" y="66" width="8" height="2" fill="#6b5345" />
            </g>
            <g data-part="right-leg">
              <rect x="38" y="60" width="8" height="6" fill="#8b7355" />
              <rect x="38" y="66" width="8" height="2" fill="#6b5345" />
            </g>
          </g>
        )}
      </svg>
    );
  }
);

PixelAnaCharacter.displayName = "PixelAnaCharacter";
