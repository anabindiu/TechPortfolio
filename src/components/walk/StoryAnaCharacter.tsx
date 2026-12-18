import { forwardRef, useImperativeHandle, useRef } from "react";
import type { AnaAge, AnaOutfit } from "../../data/story";

export const STORY_ANA_VIEWBOX = { x: 0, y: 0, w: 100, h: 160 };

export type StoryAnaHandle = {
  pose: (phase: number, amount: number, time: number) => void;
};

type Props = {
  age: AnaAge;
  outfit?: AnaOutfit;
  label: string;
};

export const StoryAnaCharacter = forwardRef<StoryAnaHandle, Props>(
  ({ age, outfit: _outfit, label }, ref) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useImperativeHandle(
      ref,
      () => ({
        pose: (phase: number, amount: number, _time: number) => {
          if (!svgRef.current) return;

          // Leg walking animation
          const legSwing = Math.sin(phase * Math.PI * 2) * 5;
          const legBend = Math.abs(Math.sin(phase * Math.PI * 2)) * 2;
          const bobOffset = Math.abs(Math.sin(phase * Math.PI * 2)) * 1.5;

          const leftLeg = svgRef.current.querySelector('[data-part="left-leg"]');
          const rightLeg = svgRef.current.querySelector('[data-part="right-leg"]');
          const body = svgRef.current.querySelector('[data-part="body"]');

          if (leftLeg) (leftLeg as SVGElement).style.transform = `translateY(${legSwing}px) scaleY(${1 - legBend * 0.08})`;
          if (rightLeg) (rightLeg as SVGElement).style.transform = `translateY(${-legSwing}px) scaleY(${1 - legBend * 0.08})`;
          if (body) (body as SVGElement).style.transform = `translateY(${-bobOffset * amount}px)`;
        },
      }),
      []
    );

    const isGraduation = _outfit === "gown";

    return (
      <svg
        ref={svgRef}
        viewBox={`${STORY_ANA_VIEWBOX.x} ${STORY_ANA_VIEWBOX.y} ${STORY_ANA_VIEWBOX.w} ${STORY_ANA_VIEWBOX.h}`}
        className="h-full w-full"
        aria-label={label}
      >
        <defs>
          <style>
            {`
              .skin { fill: #f4cbb2; }
              .skin-dark { fill: #d9a582; }
              .hair { fill: #5a3a25; }
              .hair-light { fill: #8a5c3a; }
              .eye-white { fill: #ffffff; }
              .eye-dark { fill: #2c1810; }
              .mouth { fill: #d97a8a; }
            `}
          </style>
        </defs>

        <g data-part="body">
          {age === "baby" ? (
            <>
              {/* Baby version */}
              {/* Hair with clip */}
              <ellipse cx="50" cy="22" rx="16" ry="18" className="hair" />
              <circle cx="62" cy="15" r="4" fill="#f4a9c0" /> {/* Hair clip */}

              {/* Head */}
              <circle cx="50" cy="28" r="16" className="skin" />

              {/* Eyes */}
              <circle cx="44" cy="26" r="2.5" className="eye-white" />
              <circle cx="56" cy="26" r="2.5" className="eye-white" />
              <circle cx="44" cy="26" r="1.2" className="eye-dark" />
              <circle cx="56" cy="26" r="1.2" className="eye-dark" />

              {/* Mouth - baby smile */}
              <path d="M 48 32 Q 50 34 52 32" stroke="#c85a6a" strokeWidth="1" fill="none" strokeLinecap="round" />

              {/* Body - pink onesie */}
              <ellipse cx="50" cy="55" rx="18" ry="22" fill="#f4a9c0" />

              {/* Arms */}
              <g data-part="left-arm">
                <ellipse cx="30" cy="50" rx="6" ry="12" className="skin" />
              </g>
              <g data-part="right-arm">
                <ellipse cx="70" cy="50" rx="6" ry="12" className="skin" />
              </g>

              {/* Legs - baby legs */}
              <g data-part="left-leg">
                <rect x="42" y="75" width="6" height="18" rx="3" className="skin" />
              </g>
              <g data-part="right-leg">
                <rect x="52" y="75" width="6" height="18" rx="3" className="skin" />
              </g>
            </>
          ) : age === "child" ? (
            <>
              {/* Child version */}
              {/* Hair with pigtails */}
              <ellipse cx="50" cy="20" rx="15" ry="17" className="hair" />
              <circle cx="35" cy="22" r="5" className="hair" /> {/* Left pigtail */}
              <circle cx="65" cy="22" r="5" className="hair" /> {/* Right pigtail */}

              {/* Head */}
              <circle cx="50" cy="28" r="15" className="skin" />

              {/* Eyes */}
              <circle cx="45" cy="26" r="2.5" className="eye-white" />
              <circle cx="55" cy="26" r="2.5" className="eye-white" />
              <circle cx="45" cy="26" r="1.3" className="eye-dark" />
              <circle cx="55" cy="26" r="1.3" className="eye-dark" />

              {/* Mouth */}
              <path d="M 48 32 Q 50 34 52 32" stroke="#c85a6a" strokeWidth="1" fill="none" strokeLinecap="round" />

              {/* Purple dress */}
              <path d="M 35 45 L 32 65 L 68 65 L 65 45 Q 50 48 35 45" fill="#b89fc9" />

              {/* White shirt under dress */}
              <rect x="40" y="43" width="20" height="6" fill="#ffffff" />

              {/* Arms */}
              <g data-part="left-arm">
                <ellipse cx="28" cy="50" rx="5" ry="14" className="skin" />
              </g>
              <g data-part="right-arm">
                <ellipse cx="72" cy="50" rx="5" ry="14" className="skin" />
              </g>

              {/* Legs */}
              <g data-part="left-leg">
                <rect x="41" y="65" width="5" height="22" rx="2.5" fill="#c9a8d8" />
                <ellipse cx="43.5" cy="90" rx="3.5" ry="4" fill="#b399c9" />
              </g>
              <g data-part="right-leg">
                <rect x="54" y="65" width="5" height="22" rx="2.5" fill="#c9a8d8" />
                <ellipse cx="56.5" cy="90" rx="3.5" ry="4" fill="#b399c9" />
              </g>
            </>
          ) : age === "teen" ? (
            <>
              {/* Teen version */}
              {/* Long hair */}
              <ellipse cx="50" cy="22" rx="17" ry="20" className="hair" />
              <path d="M 35 32 Q 32 50 35 70" stroke="#5a3a25" strokeWidth="8" fill="none" strokeLinecap="round" />
              <path d="M 65 32 Q 68 50 65 70" stroke="#5a3a25" strokeWidth="8" fill="none" strokeLinecap="round" />

              {/* Head */}
              <circle cx="50" cy="30" r="16" className="skin" />

              {/* Eyes */}
              <circle cx="44" cy="28" r="2.5" className="eye-white" />
              <circle cx="56" cy="28" r="2.5" className="eye-white" />
              <circle cx="44" cy="28" r="1.2" className="eye-dark" />
              <circle cx="56" cy="28" r="1.2" className="eye-dark" />

              {/* Mouth */}
              <path d="M 48 34 Q 50 36 52 34" stroke="#c85a6a" strokeWidth="1" fill="none" strokeLinecap="round" />

              {/* Pink jacket */}
              <path d="M 32 48 L 30 75 L 70 75 L 68 48 Q 50 50 32 48" fill="#e89ba5" />

              {/* Blue jeans */}
              <rect x="38" y="75" width="10" height="28" fill="#4a5a9f" />
              <rect x="52" y="75" width="10" height="28" fill="#4a5a9f" />

              {/* White shirt under jacket */}
              <rect x="45" y="48" width="10" height="6" fill="#ffffff" />

              {/* Backpack */}
              <rect x="62" y="55" width="12" height="18" rx="2" fill="#b89fc9" />
              <line x1="68" y1="58" x2="68" y2="70" stroke="#9980b8" strokeWidth="1" />

              {/* Arms */}
              <g data-part="left-arm">
                <rect x="22" y="52" width="7" height="30" rx="3.5" className="skin" />
              </g>
              <g data-part="right-arm">
                <rect x="71" y="52" width="7" height="30" rx="3.5" className="skin" />
              </g>

              {/* Legs - visible in jeans */}
              <g data-part="left-leg">
                <rect x="38" y="75" width="10" height="28" fill="#4a5a9f" />
                <ellipse cx="43" cy="105" rx="5" ry="5" fill="#d4a574" />
              </g>
              <g data-part="right-leg">
                <rect x="52" y="75" width="10" height="28" fill="#4a5a9f" />
                <ellipse cx="57" cy="105" rx="5" ry="5" fill="#d4a574" />
              </g>
            </>
          ) : (
            <>
              {/* Adult/Young Adult version */}
              {/* Long flowing hair */}
              <ellipse cx="50" cy="23" rx="18" ry="21" className="hair" />
              <path d="M 34 35 Q 30 55 32 80" stroke="#5a3a25" strokeWidth="9" fill="none" strokeLinecap="round" />
              <path d="M 66 35 Q 70 55 68 80" stroke="#5a3a25" strokeWidth="9" fill="none" strokeLinecap="round" />

              {/* Head */}
              <circle cx="50" cy="32" r="17" className="skin" />

              {/* Eyes */}
              <circle cx="44" cy="30" r="2.5" className="eye-white" />
              <circle cx="56" cy="30" r="2.5" className="eye-white" />
              <circle cx="44" cy="30" r="1.3" className="eye-dark" />
              <circle cx="56" cy="30" r="1.3" className="eye-dark" />

              {/* Mouth */}
              <path d="M 48 36 Q 50 38 52 36" stroke="#c85a6a" strokeWidth="1" fill="none" strokeLinecap="round" />

              {isGraduation ? (
                <>
                  {/* Graduation robe */}
                  <path d="M 28 50 L 25 85 L 75 85 L 72 50 Q 50 52 28 50" fill="#4a3728" />

                  {/* Graduation cap */}
                  <rect x="38" y="12" width="24" height="3" fill="#2a2a2a" />
                  <polygon points="50,12 38,15 62,15" fill="#2a2a2a" />
                  <line x1="50" y1="15" x2="45" y2="20" stroke="#c4a052" strokeWidth="2" strokeLinecap="round" />

                  {/* Arms visible */}
                  <g data-part="left-arm">
                    <rect x="20" y="55" width="7" height="32" rx="3.5" className="skin" />
                  </g>
                  <g data-part="right-arm">
                    <rect x="73" y="55" width="7" height="32" rx="3.5" className="skin" />
                  </g>
                </>
              ) : (
                <>
                  {/* Pink/Coral jacket for adult */}
                  <path d="M 30 50 L 28 80 L 72 80 L 70 50 Q 50 52 30 50" fill="#e89ba5" />

                  {/* Blue pants */}
                  <rect x="38" y="80" width="10" height="32" fill="#3d4d6b" />
                  <rect x="52" y="80" width="10" height="32" fill="#3d4d6b" />

                  {/* White top under jacket */}
                  <rect x="44" y="50" width="12" height="6" fill="#ffffff" />

                  {/* Backpack */}
                  <rect x="61" y="58" width="13" height="20" rx="2" fill="#b89fc9" />
                  <line x1="67.5" y1="62" x2="67.5" y2="75" stroke="#9980b8" strokeWidth="1" />

                  {/* Arms */}
                  <g data-part="left-arm">
                    <rect x="20" y="55" width="8" height="32" rx="4" className="skin" />
                  </g>
                  <g data-part="right-arm">
                    <rect x="72" y="55" width="8" height="32" rx="4" className="skin" />
                  </g>
                </>
              )}

              {/* Legs */}
              <g data-part="left-leg">
                <rect x="38" y="80" width="10" height="32" fill={isGraduation ? "#3d4d6b" : "#3d4d6b"} />
                <ellipse cx="43" cy="115" rx="5.5" ry="6" fill="#8b6f47" />
              </g>
              <g data-part="right-leg">
                <rect x="52" y="80" width="10" height="32" fill={isGraduation ? "#3d4d6b" : "#3d4d6b"} />
                <ellipse cx="57" cy="115" rx="5.5" ry="6" fill="#8b6f47" />
              </g>
            </>
          )}
        </g>
      </svg>
    );
  }
);

StoryAnaCharacter.displayName = "StoryAnaCharacter";
