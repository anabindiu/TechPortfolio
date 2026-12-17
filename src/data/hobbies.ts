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
    "I love photography. I like the unhurried look: light, color, and the ordinary moment that turns out to be the one worth keeping.",
  photos: [
    { file: "photography/photo-1.jpg", label: "Morning light", alt: "A photograph by Ana Bindiu" },
    { file: "photography/photo-2.jpg", label: "A quiet street", alt: "A photograph by Ana Bindiu" },
    { file: "photography/photo-3.jpg", label: "Close to home", alt: "A photograph by Ana Bindiu" },
    { file: "photography/photo-4.jpg", label: "On the way", alt: "A photograph by Ana Bindiu" },
    { file: "photography/photo-5.jpg", label: "Soft color", alt: "A photograph by Ana Bindiu" },
    { file: "photography/photo-6.jpg", label: "Looking up", alt: "A photograph by Ana Bindiu" },
  ],
};

export const painting: HobbyGallery = {
  id: "painting",
  eyebrow: "Color on a surface",
  title: "Painting",
  intro:
    "I love painting. These frames are for the canvases I want to keep nearby — studies, small pieces, and work still in progress.",
  photos: [
    { file: "painting/painting-1.jpg", label: "A study in color", alt: "A painting by Ana Bindiu" },
    { file: "painting/painting-2.jpg", label: "A small canvas", alt: "A painting by Ana Bindiu" },
    { file: "painting/painting-3.jpg", label: "Brushwork", alt: "A painting by Ana Bindiu" },
    { file: "painting/painting-4.jpg", label: "Something unfinished", alt: "A painting by Ana Bindiu" },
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
    "I like being outside. Camping, trails, and short hikes are how I leave the desk for a while and come back clearer.",
  photos: [
    { file: "outdoors/outdoors-1.jpg", label: "A trail", alt: "A photo from time outdoors" },
    { file: "outdoors/outdoors-2.jpg", label: "Camp", alt: "A photo from time outdoors" },
    { file: "outdoors/outdoors-3.jpg", label: "Open sky", alt: "A photo from time outdoors" },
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
