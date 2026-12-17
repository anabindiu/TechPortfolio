import { useState, type ReactNode } from "react";

type PhotoFrameProps = {
  src: string;
  alt: string;
  className: string;
  fallback: ReactNode;
};

/**
 * Loads a photo from `src` (a file in public/images/).
 * If that file is missing or fails, a designed fallback fills the frame
 * so the layout never shows a broken image.
 */
export function PhotoFrame({ src, alt, className, fallback }: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`overflow-hidden bg-[#f3e4ea] ${className}`}>
      {failed ? (
        fallback
      ) : (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
