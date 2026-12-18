import { forwardRef, useImperativeHandle, useRef } from "react";
import type { AnaAge, AnaOutfit } from "../../data/story";

export const DIGITAL_PAINTING_VIEWBOX = { x: 0, y: 0, w: 100, h: 160 };

export type DigitalPaintingAnaHandle = {
  pose: (phase: number, amount: number, time: number) => void;
};

type Props = {
  age: AnaAge;
  outfit?: AnaOutfit;
  label: string;
};

export const DigitalPaintingAnaCharacter = forwardRef<DigitalPaintingAnaHandle, Props>(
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
        viewBox={`${DIGITAL_PAINTING_VIEWBOX.x} ${DIGITAL_PAINTING_VIEWBOX.y} ${DIGITAL_PAINTING_VIEWBOX.w} ${DIGITAL_PAINTING_VIEWBOX.h}`}
        className="h-full w-full"
        aria-label={label}
      >
        {/* Beautiful Digital Painting Style Character */}

        <defs>
          <style>
            {`
              .dp-dark-hair { fill: #3d2817; }
              .dp-hair-mid { fill: #5a3a25; }
              .dp-skin-light { fill: #f4cbb2; }
              .dp-skin-mid { fill: #e8b39f; }
              .dp-eye-white { fill: #ffffff; }
              .dp-iris { fill: #3b82f6; }
              .dp-mouth { fill: #d97a8a; }
              .dp-blush { fill: #e89ba5; }
              .dp-shirt { fill: #4a5a9f; }
              .dp-vest { fill: #d94444; }
              .dp-trim { fill: #ffcc44; }
              .dp-skirt { fill: #2a3a7a; }
              .dp-leg { fill: #f4cbb2; }
              .dp-shoe { fill: #c4895f; }
            `}
          </style>

          {/* Gradients */}
          <radialGradient id="hairGrad" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#6a4830" />
            <stop offset="100%" stopColor="#3a2017" />
          </radialGradient>

          <radialGradient id="skinGrad" cx="35%" cy="35%">
            <stop offset="0%" stopColor="#f9d5b8" />
            <stop offset="100%" stopColor="#e0a890" />
          </radialGradient>

          <radialGradient id="irisGrad">
            <stop offset="0%" stopColor="#5abaff" />
            <stop offset="70%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#0d4a99" />
          </radialGradient>

          <linearGradient id="skirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4a5aaa" />
            <stop offset="100%" stopColor="#1a2a5a" />
          </linearGradient>
        </defs>

        <g data-part="body">
          {/* Hair - long and flowing */}
          {isAdult ? (
            <>
              {/* Back hair volume */}
              <ellipse cx="50" cy="22" rx="22" ry="20" fill="url(#hairGrad)" />

              {/* Left hair flow */}
              <path d="M 32 30 Q 25 50 28 80 Q 30 100 32 120" stroke="#3d2817" strokeWidth="8" fill="none" strokeLinecap="round" />
              {/* Left hair highlight */}
              <path d="M 32 30 Q 25 50 28 80 Q 30 100 32 120" stroke="#8a5c3a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />

              {/* Right hair flow */}
              <path d="M 68 30 Q 75 50 72 80 Q 70 100 68 120" stroke="#3d2817" strokeWidth="8" fill="none" strokeLinecap="round" />
              {/* Right hair highlight */}
              <path d="M 68 30 Q 75 50 72 80 Q 70 100 68 120" stroke="#8a5c3a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
            </>
          ) : (
            <>
              <ellipse cx="50" cy="20" rx="20" ry="18" fill="url(#hairGrad)" />
              <path d="M 35 32 Q 30 45 32 65" stroke="#3d2817" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d="M 65 32 Q 70 45 68 65" stroke="#3d2817" strokeWidth="6" fill="none" strokeLinecap="round" />
            </>
          )}

          {/* Head */}
          <circle cx="50" cy="32" r="18" fill="url(#skinGrad)" />

          {/* Eyes white */}
          <ellipse cx="41" cy="29" rx="5" ry="6.5" className="dp-eye-white" />
          <ellipse cx="59" cy="29" rx="5" ry="6.5" className="dp-eye-white" />

          {/* Iris */}
          <circle cx="41" cy="31" r="4" fill="url(#irisGrad)" />
          <circle cx="59" cy="31" r="4" fill="url(#irisGrad)" />

          {/* Pupils */}
          <circle cx="41" cy="31" r="2" fill="#000000" />
          <circle cx="59" cy="31" r="2" fill="#000000" />

          {/* Eye shine */}
          <circle cx="42.5" cy="28.5" r="1.2" fill="#ffffff" />
          <circle cx="60.5" cy="28.5" r="1.2" fill="#ffffff" />

          {/* Eyebrows */}
          <path d="M 36 23 Q 41 21 46 23" stroke="#3d2817" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M 54 23 Q 59 21 64 23" stroke="#3d2817" strokeWidth="1" fill="none" strokeLinecap="round" />

          {/* Cheeks */}
          <ellipse cx="32" cy="35" rx="6" ry="4" className="dp-blush" opacity="0.6" />
          <ellipse cx="68" cy="35" rx="6" ry="4" className="dp-blush" opacity="0.6" />

          {/* Nose */}
          <line x1="50" y1="32" x2="50" y2="41" stroke="#d4a574" strokeWidth="0.8" strokeLinecap="round" />

          {/* Mouth */}
          <path d="M 44 46 Q 50 49 56 46" stroke="#c85a6a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M 44 46 Q 50 48 56 46" fill="#d97a8a" opacity="0.4" />

          {/* Neck */}
          <rect x="45" y="50" width="10" height="8" className="dp-skin-light" />

          {/* Blue shirt/sleeve */}
          <ellipse cx="50" cy="62" rx="28" ry="18" className="dp-shirt" />

          {/* Red vest */}
          <ellipse cx="50" cy="65" rx="22" ry="16" className="dp-vest" />

          {/* Yellow trim left */}
          <rect x="29" y="60" width="4" height="20" className="dp-trim" />
          {/* Yellow trim right */}
          <rect x="67" y="60" width="4" height="20" className="dp-trim" />

          {/* Vest center opening */}
          <rect x="49" y="62" width="2" height="14" fill="#f5f5f5" />

          {/* Arms */}
          <g data-part="left-arm">
            <rect x="20" y="62" width="8" height="30" rx="3" className="dp-skin-light" />
          </g>
          <g data-part="right-arm">
            <rect x="72" y="62" width="8" height="30" rx="3" className="dp-skin-light" />
          </g>

          {/* Bracelets */}
          <circle cx="24" cy="70" r="4.5" fill="none" stroke="#2a2a2a" strokeWidth="1" />
          <circle cx="76" cy="70" r="4.5" fill="none" stroke="#2a2a2a" strokeWidth="1" />

          {/* Skirt */}
          <ellipse cx="50" cy="95" rx="26" ry="35" fill="url(#skirtGrad)" />

          {/* Gold pattern on skirt */}
          <circle cx="40" cy="80" r="1.5" className="dp-trim" />
          <circle cx="60" cy="80" r="1.5" className="dp-trim" />
          <circle cx="35" cy="95" r="1.5" className="dp-trim" />
          <circle cx="65" cy="95" r="1.5" className="dp-trim" />
          <circle cx="40" cy="110" r="1.5" className="dp-trim" />
          <circle cx="60" cy="110" r="1.5" className="dp-trim" />
          <circle cx="30" cy="105" r="1" className="dp-trim" />
          <circle cx="70" cy="105" r="1" className="dp-trim" />

          {/* Legs */}
          <g data-part="left-leg">
            <rect x="43" y="128" width="5" height="28" className="dp-leg" />
            {/* Shoe */}
            <ellipse cx="45.5" cy="158" rx="4" ry="3" className="dp-shoe" />
          </g>

          <g data-part="right-leg">
            <rect x="52" y="128" width="5" height="28" className="dp-leg" />
            {/* Shoe */}
            <ellipse cx="54.5" cy="158" rx="4" ry="3" className="dp-shoe" />
          </g>
        </g>
      </svg>
    );
  }
);

DigitalPaintingAnaCharacter.displayName = "DigitalPaintingAnaCharacter";
