export type HobbyPhoto = {
  file: string;
  /** Caption shown in the frame until a photo is added, and under the picture after. */
  label: string;
  alt: string;
};

export type HobbyGallery = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  photos: HobbyPhoto[];
};

/**
 * Drop a JPG, PNG, or WebP at public/images/hobbies/ using the `file` path
 * below. Until that file exists, the slot shows its label.
 */
export const photography: HobbyGallery = {
  id: "photography",
  eyebrow: "Looking slowly",
  title: "Photography",
  intro:
    "I shoot light and moments — the kind that feel slow and deliberate. Architecture, nature, the ordinary that becomes worth keeping when you frame it right. It's how I look.",
  photos: [
    { file: "photography/photo-1.webp", label: "Morning light", alt: "A photograph by Ana Bindiu" },
    { file: "photography/photo-2.jpg", label: "A quiet street", alt: "A photograph by Ana Bindiu" },
  ],
};

export const painting: HobbyGallery = {
  id: "painting",
  eyebrow: "Color on a surface",
  title: "Painting",
  intro:
    "I paint to think. Colors, studies, work that sits half-finished and waits. These are the pieces I want near me.",
  photos: [
    { file: "painting/painting-1.webp", label: "A study in color", alt: "A painting by Ana Bindiu" },
  ],
};

export const music = {
  title: "Music with My Sister",
  intro:
    "Some of my favorite hours are spent making music with my sister, Maria. In 2025 we released “subside” as Maria Bindiu & Ana Bindiu.",
  track: "subside",
  artists: "Maria Bindiu & Ana Bindiu",
  year: "2025",
  url: "https://open.spotify.com/track/2Qshm80abnq2kHtPkSgf2z",
  cta: 'Listen to "subside" on Spotify',
};

export const outdoors = {
  eyebrow: "Away from the screen",
  title: "Outdoors & Nature",
  intro:
    "I need to be outside. Hiking the mountains, trails that make me leave the laptop behind. That's how I come back clearer — pushing up a ridge, surrounded by wild, good air.",
  photos: [
    { file: "outdoors/outdoors-1.webp", label: "A trail", alt: "A photo from time outdoors" },
    { file: "outdoors/outdoors-2.webp", label: "Camp", alt: "A photo from time outdoors" },
    { file: "outdoors/outdoors-3.webp", label: "Open sky", alt: "A photo from time outdoors" },
  ] satisfies HobbyPhoto[],
};

export const mellowDetour = {
  eyebrow: "Quiet sound",
  title: "Mellow Detour",
  intro:
    "Mellow Detour is my ambience channel. Quiet sound for slow afternoons, late work, and the spaces in between.",
  /**
   * Paste the YouTube channel URL here when you have it.
   * Leave this unset until then — the page will not invent a link.
   */
  channelUrl: undefined as string | undefined,
};

const hobbyImages = import.meta.glob("../../public/images/hobbies/**/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>;

export function hobbyImage(file: string): string | null {
  const match = Object.entries(hobbyImages).find(([path]) => path.endsWith(`/${file}`));
  return match ? match[1] : null;
}

/** A real YouTube URL, or null when the channel link has not been set. */
export function youtubeHref(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.toLowerCase();
    const allowed =
      host === "youtube.com" ||
      host === "www.youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtu.be" ||
      host === "music.youtube.com";
    if (url.protocol !== "https:" || !allowed) return null;
    return url.toString();
  } catch {
    return null;
  }
}
