import { forwardRef, useImperativeHandle, useRef } from "react";
import type { AnaAge, AnaOutfit } from "../../data/story";

export const ANIMATED_ANA_VIEWBOX = { x: 0, y: 0, w: 100, h: 160 };

export type AnimatedAnaCharacterHandle = {
  pose: (phase: number, amount: number, time: number) => void;
};

type Props = {
  age: AnaAge;
  outfit?: AnaOutfit;
  label: string;
  chapterIndex?: number;
};

const CHARACTER_FRAMES: Record<AnaAge, string> = {
  baby: "Baby",
  child: "Child",
  teen: "Teen",
  adult: "Adult",
};

const UNIVERSITY_OUTFITS = ["school", "travel"];

export const AnimatedAnaCharacter = forwardRef<AnimatedAnaCharacterHandle, Props>(
  ({ age, outfit, label, chapterIndex = 0 }, ref) => {
    const imgRef = useRef<HTMLImageElement>(null);
    const phaseRef = useRef(0);

    // Determine character folder based on chapter range
    // Chapters 8-11: Young-Adult, Chapter 12: Graduation, Chapters 13-17: Adult
    const getCharacterFolder = (idx: number): string => {
      if (idx >= 7 && idx <= 10) return "Young-Adult"; // Chapters 8-11 (0-indexed)
      if (idx === 11) return "Graduation"; // Chapter 12 (0-indexed)
      if (idx >= 12) return "Adult"; // Chapters 13-17 (0-indexed)

      // For other chapters, use age-based selection
      if (outfit === "gown") return "Graduation";
      if (age === "adult" && outfit && UNIVERSITY_OUTFITS.includes(outfit)) {
        return "Young-Adult";
      }
      return CHARACTER_FRAMES[age];
    };

    useImperativeHandle(
      ref,
      () => ({
        pose: (phase: number, _amount: number, _time: number) => {
          phaseRef.current = phase;

          if (!imgRef.current) return;

          // Map phase (0-1) to frame index (0-11)
          const frameIndex = Math.floor(phase * 12) % 12;
          const frameNum = String(frameIndex).padStart(2, "0");

          // Determine which character folder to use
          const characterFolder = getCharacterFolder(chapterIndex);

          // Build the image path
          const imagePath = `/characters/animations/${characterFolder}/Ana-${characterFolder}-${frameNum}.png`;
          imgRef.current.src = imagePath;
        },
      }),
      [chapterIndex]
    );

    const characterFolder = getCharacterFolder(chapterIndex);
    const initialImage = `/characters/animations/${characterFolder}/Ana-${characterFolder}-00.png`;

    return (
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ willChange: "transform" }}
        aria-label={label}
      >
        {/* Animated Character - cycles through walking frames */}
        <img
          ref={imgRef}
          src={initialImage}
          alt={label}
          className="w-full h-full object-contain drop-shadow-lg"
          style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
        />
      </div>
    );
  }
);

AnimatedAnaCharacter.displayName = "AnimatedAnaCharacter";
