import { forwardRef, useImperativeHandle, useRef } from "react";
import type { AnaAge, AnaOutfit } from "../../data/story";

export const DETAILED_PIXEL_ANA_VIEWBOX = { x: 0, y: 0, w: 128, h: 160 };

export type DetailedPixelAnaHandle = {
  pose: (phase: number, amount: number, time: number) => void;
};

type Props = {
  age: AnaAge;
  outfit?: AnaOutfit;
  label: string;
};

export const DetailedPixelAnaCharacter = forwardRef<DetailedPixelAnaHandle, Props>(
  ({ age, outfit: _outfit, label }, ref) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useImperativeHandle(
      ref,
      () => ({
        pose: (phase: number, amount: number, _time: number) => {
          if (!svgRef.current) return;

          const legOffset = Math.sin(phase * Math.PI * 2) * 3;
          const bobOffset = Math.abs(Math.sin(phase * Math.PI * 2)) * 1.5;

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
        viewBox={`${DETAILED_PIXEL_ANA_VIEWBOX.x} ${DETAILED_PIXEL_ANA_VIEWBOX.y} ${DETAILED_PIXEL_ANA_VIEWBOX.w} ${DETAILED_PIXEL_ANA_VIEWBOX.h}`}
        className="h-full w-full"
        style={{ imageRendering: "pixelated" }}
        aria-label={label}
      >
        {/* Detailed Pixel Art Character */}

        <g data-part="body">
          {/* Head */}
          <rect x="40" y="12" width="48" height="40" fill="#f5cbb2" />

          {/* Hair - long dark brown */}
          {/* Back hair */}
          <rect x="36" y="8" width="4" height="52" fill="#6a3c22" />
          <rect x="88" y="8" width="4" height="52" fill="#6a3c22" />

          {/* Top hair */}
          <rect x="40" y="6" width="48" height="6" fill="#6a3c22" />

          {/* Hair shading sides */}
          <rect x="38" y="20" width="2" height="20" fill="#4a2816" />
          <rect x="88" y="20" width="2" height="20" fill="#4a2816" />

          {isAdult ? (
            <>
              {/* Long wavy hair for adult */}
              <rect x="32" y="30" width="2" height="32" fill="#6a3c22" />
              <rect x="94" y="30" width="2" height="32" fill="#6a3c22" />
              <rect x="30" y="45" width="2" height="20" fill="#8a5c3a" opacity="0.8" />
              <rect x="96" y="45" width="2" height="20" fill="#8a5c3a" opacity="0.8" />
            </>
          ) : null}

          {/* Eyes */}
          <rect x="49" y="22" width="4" height="4" fill="#ffffff" />
          <rect x="75" y="22" width="4" height="4" fill="#ffffff" />

          {/* Iris - blue */}
          <rect x="50" y="23" width="2" height="2" fill="#2563eb" />
          <rect x="76" y="23" width="2" height="2" fill="#2563eb" />

          {/* Pupils */}
          <rect x="50" y="23" width="1" height="1" fill="#000000" />
          <rect x="76" y="23" width="1" height="1" fill="#000000" />

          {/* Eye shine */}
          <rect x="51" y="22" width="1" height="1" fill="#ffffff" />
          <rect x="77" y="22" width="1" height="1" fill="#ffffff" />

          {/* Nose */}
          <rect x="62" y="34" width="2" height="2" fill="#d4a574" />

          {/* Mouth - smile */}
          <rect x="58" y="42" width="2" height="1" fill="#c85a6a" />
          <rect x="60" y="42" width="4" height="1" fill="#d97a8a" />
          <rect x="64" y="42" width="2" height="1" fill="#c85a6a" />
          <rect x="60" y="43" width="4" height="1" fill="#e59aaa" />

          {/* Cheeks - rosy blush */}
          <rect x="44" y="34" width="4" height="4" fill="#e89ba5" opacity="0.9" />
          <rect x="80" y="34" width="4" height="4" fill="#e89ba5" opacity="0.9" />

          {/* Neck */}
          <rect x="56" y="52" width="16" height="6" fill="#f5cbb2" />

          {/* Body - Denim Vest */}
          <rect x="34" y="58" width="60" height="34" fill="#2a4a8a" />

          {/* Vest center opening */}
          <rect x="62" y="62" width="4" height="22" fill="#ffffff" opacity="0.95" />

          {/* Vest buttons - gold */}
          <rect x="42" y="68" width="2" height="2" fill="#ffd700" />
          <rect x="84" y="68" width="2" height="2" fill="#ffd700" />

          {/* Arms - peach/skin color */}
          <g data-part="left-arm">
            <rect x="20" y="62" width="12" height="40" fill="#f5cbb2" />
          </g>
          <g data-part="right-arm">
            <rect x="96" y="62" width="12" height="40" fill="#f5cbb2" />
          </g>

          {/* Legs */}
          <g data-part="left-leg">
            <rect x="48" y="92" width="10" height="32" fill="#f5cbb2" />
            {/* Shoe */}
            <rect x="47" y="124" width="12" height="6" fill="#8b6f47" />
            <rect x="48" y="130" width="10" height="2" fill="#6b5345" />
          </g>

          <g data-part="right-leg">
            <rect x="70" y="92" width="10" height="32" fill="#f5cbb2" />
            {/* Shoe */}
            <rect x="69" y="124" width="12" height="6" fill="#8b6f47" />
            <rect x="70" y="130" width="10" height="2" fill="#6b5345" />
          </g>
        </g>
      </svg>
    );
  }
);

DetailedPixelAnaCharacter.displayName = "DetailedPixelAnaCharacter";
