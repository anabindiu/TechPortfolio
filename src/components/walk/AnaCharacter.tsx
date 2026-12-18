import { forwardRef, useImperativeHandle, useRef } from "react";
import type { AnaAge, AnaOutfit } from "../../data/story";

export const ANA_CHARACTER_VIEWBOX = { x: 0, y: 0, w: 100, h: 160 };

export type AnaCharacterHandle = {
  pose: (phase: number, amount: number, time: number) => void;
};

type Props = {
  age: AnaAge;
  outfit?: AnaOutfit;
  label: string;
};

const CHARACTER_IMAGES: Record<AnaAge, string> = {
  baby: "/characters/18.png",
  child: "/characters/19.png",
  teen: "/characters/20.png",
  adult: "/characters/23.png",
};

const UNIVERSITY_OUTFITS = ["school", "travel"];

export const AnaCharacter = forwardRef<AnaCharacterHandle, Props>(
  ({ age, outfit, label }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(
      ref,
      () => ({
        pose: (phase: number, amount: number, _time: number) => {
          if (!containerRef.current) return;

          // Walking animation - body bobs up and down
          const bobOffset = Math.abs(Math.sin(phase * Math.PI * 2)) * 2;
          containerRef.current.style.transform = `translateY(${-bobOffset * amount}px)`;
        },
      }),
      []
    );

    // Use university character image (24) for early adult school/travel outfits
    const isUniversity = age === "adult" && outfit && UNIVERSITY_OUTFITS.includes(outfit);
    const imageUrl = isUniversity ? "/characters/24.png" : CHARACTER_IMAGES[age];

    return (
      <div
        ref={containerRef}
        className="relative w-full h-full flex items-center justify-center"
        style={{ willChange: "transform" }}
        aria-label={label}
      >
        {/* Character Image - Your exact illustrations */}
        <img
          src={imageUrl}
          alt={label}
          className="w-full h-full object-contain drop-shadow-lg"
          style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
        />
      </div>
    );
  }
);

AnaCharacter.displayName = "AnaCharacter";
