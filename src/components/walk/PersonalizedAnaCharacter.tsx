import { forwardRef, useImperativeHandle, useRef } from "react";
import type { AnaAge, AnaOutfit } from "../../data/story";

export const PERSONALIZED_ANA_VIEWBOX = { x: 0, y: 0, w: 100, h: 160 };

export type PersonalizedAnaHandle = {
  pose: (phase: number, amount: number, time: number) => void;
};

type Props = {
  age: AnaAge;
  outfit?: AnaOutfit;
  label: string;
};

export const PersonalizedAnaCharacter = forwardRef<PersonalizedAnaHandle, Props>(
  ({ age, outfit: _outfit, label }, ref) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useImperativeHandle(
      ref,
      () => ({
        pose: (phase: number, amount: number, _time: number) => {
          if (!svgRef.current) return;

          // More dramatic leg movement
          const legSwing = Math.sin(phase * Math.PI * 2) * 4;
          const legBend = Math.abs(Math.sin(phase * Math.PI * 2)) * 2;
          const bobOffset = Math.abs(Math.sin(phase * Math.PI * 2)) * 1.5;

          const leftLeg = svgRef.current.querySelector('[data-part="left-leg"]');
          const rightLeg = svgRef.current.querySelector('[data-part="right-leg"]');
          const body = svgRef.current.querySelector('[data-part="body"]');

          if (leftLeg) (leftLeg as SVGElement).style.transform = `translateY(${legSwing}px) scaleY(${1 - legBend * 0.1})`;
          if (rightLeg) (rightLeg as SVGElement).style.transform = `translateY(${-legSwing}px) scaleY(${1 - legBend * 0.1})`;
          if (body) (body as SVGElement).style.transform = `translateY(${-bobOffset * amount}px) scaleX(-1)`;
        },
      }),
      []
    );

    // Helper function to get outfit colors based on age and outfit type
    const getOutfitColors = () => {
      if (age === "baby") return { top: "#f4a9c0", topShade: "#e58fab", bottom: "#f4a9c0" };
      if (age === "child") return { top: "#4a5a9f", topShade: "#3a4a8f", bottom: "#3d4d6b" };
      if (age === "teen") return { top: "#d94444", topShade: "#c93434", bottom: "#2a3a7a" };
      return { top: "#d94444", topShade: "#c93434", bottom: "#2a3a7a" }; // adult default
    };

    const outfitColors = getOutfitColors();

    return (
      <svg
        ref={svgRef}
        viewBox={`${PERSONALIZED_ANA_VIEWBOX.x} ${PERSONALIZED_ANA_VIEWBOX.y} ${PERSONALIZED_ANA_VIEWBOX.w} ${PERSONALIZED_ANA_VIEWBOX.h}`}
        className="h-full w-full"
        style={{ transformOrigin: "50% 50%" }}
        aria-label={label}
      >
        {/* Personalized Digital Painting Character - Facing Right */}

        <defs>
          <radialGradient id="skinGrad" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#f9d5b8" />
            <stop offset="100%" stopColor="#e0a890" />
          </radialGradient>

          <radialGradient id="irisGrad">
            <stop offset="0%" stopColor="#5abaff" />
            <stop offset="70%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#0d4a99" />
          </radialGradient>

          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4a2817" />
            <stop offset="50%" stopColor="#6a3a27" />
            <stop offset="100%" stopColor="#3a2017" />
          </linearGradient>
        </defs>

        <g data-part="body">
          {/* Hair - Long dark brown, flowing to right */}
          <ellipse cx="45" cy="22" rx="22" ry="20" fill="url(#hairGrad)" />

          {/* Hair flowing right side */}
          <path d="M 60 28 Q 72 45 70 80 Q 68 110 65 130" stroke="#3d2017" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M 60 28 Q 72 45 70 80 Q 68 110 65 130" stroke="#8a5c3a" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.4" />

          {/* Hair left side back */}
          <path d="M 32 30 Q 25 50 28 85" stroke="#3d2017" strokeWidth="7" fill="none" strokeLinecap="round" />

          {/* Head */}
          <circle cx="50" cy="32" r="18" fill="url(#skinGrad)" />

          {/* Eyes - looking right */}
          <ellipse cx="58" cy="29" rx="5.5" ry="6.5" fill="#ffffff" />
          <ellipse cx="42" cy="29" rx="4" ry="5.5" fill="#ffffff" opacity="0.7" />

          {/* Iris - bright blue */}
          <circle cx="59" cy="31" r="4.5" fill="url(#irisGrad)" />
          <circle cx="43" cy="30" r="3" fill="#3b82f6" opacity="0.6" />

          {/* Pupils */}
          <circle cx="59" cy="31" r="2.2" fill="#000000" />
          <circle cx="43" cy="30" r="1.5" fill="#000000" />

          {/* Eye shine */}
          <circle cx="60.5" cy="28" r="1.5" fill="#ffffff" />
          <circle cx="44.5" cy="27.5" r="0.8" fill="#ffffff" opacity="0.6" />

          {/* Eyebrows */}
          <path d="M 56 24 Q 60 22 64 24" stroke="#3d2017" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M 40 24 Q 44 22 48 24" stroke="#3d2017" strokeWidth="1" fill="none" strokeLinecap="round" />

          {/* Cheeks - rosy */}
          <ellipse cx="68" cy="35" rx="6" ry="4" fill="#e89ba5" opacity="0.6" />
          <ellipse cx="32" cy="35" rx="5" ry="3.5" fill="#e89ba5" opacity="0.4" />

          {/* Nose */}
          <line x1="54" y1="32" x2="54" y2="40" stroke="#d4a574" strokeWidth="0.9" strokeLinecap="round" />

          {/* Mouth - gentle smile */}
          <path d="M 50 46 Q 54 48 58 46" stroke="#c85a6a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M 50 46 Q 54 47 58 46" fill="#d97a8a" opacity="0.3" />

          {/* Neck */}
          <rect x="46" y="50" width="10" height="8" fill="#f4cbb2" />

          {/* Body/Top outfit */}
          <ellipse cx="50" cy="65" rx="22" ry="16" fill={outfitColors.top} />

          {/* Shirt/vest details */}
          <rect x="29" y="60" width="4" height="22" fill="#ffcc44" />
          <rect x="67" y="60" width="4" height="22" fill="#ffcc44" />

          {/* Arms */}
          <g data-part="left-arm">
            <rect x="20" y="62" width="8" height="32" rx="3" fill="#f4cbb2" />
          </g>
          <g data-part="right-arm">
            <rect x="72" y="62" width="8" height="32" rx="3" fill="#f4cbb2" />
          </g>

          {/* Bracelets */}
          <circle cx="24" cy="70" r="4" fill="none" stroke="#2a2a2a" strokeWidth="0.9" />
          <circle cx="76" cy="70" r="4" fill="none" stroke="#2a2a2a" strokeWidth="0.9" />

          {/* Skirt/Bottom */}
          <ellipse cx="50" cy="95" rx="26" ry="35" fill={outfitColors.bottom} />

          {/* Skirt pattern - gold details */}
          <circle cx="40" cy="80" r="1.5" fill="#ffcc44" />
          <circle cx="60" cy="80" r="1.5" fill="#ffcc44" />
          <circle cx="35" cy="98" r="1.3" fill="#ffcc44" />
          <circle cx="65" cy="98" r="1.3" fill="#ffcc44" />
          <circle cx="42" cy="115" r="1.2" fill="#ffcc44" />
          <circle cx="58" cy="115" r="1.2" fill="#ffcc44" />
          <circle cx="30" cy="108" r="1" fill="#ffcc44" />
          <circle cx="70" cy="108" r="1" fill="#ffcc44" />

          {/* Legs - more visible movement */}
          <g data-part="left-leg">
            <rect x="43" y="128" width="6" height="30" rx="2" fill="#f4cbb2" />
            {/* Shoe */}
            <ellipse cx="46" cy="161" rx="4.5" ry="3.5" fill="#c4895f" />
            <ellipse cx="46" cy="162" rx="3" ry="2" fill="#8b6f47" />
          </g>

          <g data-part="right-leg">
            <rect x="51" y="128" width="6" height="30" rx="2" fill="#f4cbb2" />
            {/* Shoe */}
            <ellipse cx="54" cy="161" rx="4.5" ry="3.5" fill="#c4895f" />
            <ellipse cx="54" cy="162" rx="3" ry="2" fill="#8b6f47" />
          </g>
        </g>
      </svg>
    );
  }
);

PersonalizedAnaCharacter.displayName = "PersonalizedAnaCharacter";
