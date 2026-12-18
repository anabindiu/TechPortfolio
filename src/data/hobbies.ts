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
  eyebrow: "Through my lens",
  title: "Photography",
  intro:
    "I've always loved documenting my life. There's something so special about being able to look back at a photograph and remember exactly how you felt in that moment. I'm particularly drawn to architecture, nature, humans and the little details we often overlook in our everyday lives.",
  photos: [
    { file: "photography/photo-1.webp", label: "Morning light", alt: "A photograph by Ana Bindiu" },
    { file: "photography/photo-2.jpg", label: "A quiet street", alt: "A photograph by Ana Bindiu" },
  ],
};

export const painting: HobbyGallery = {
  id: "painting",
  eyebrow: "My creative side",
  title: "Painting",
  intro:
    "I've always been a very creative person, and painting is one of the ways I get to express that side of myself. I especially love painting somewhere surrounded by nature, preferably in a little cabin in the mountains with music playing in the background.",
  photos: [
    { file: "painting/painting-1.webp", label: "A study in color", alt: "A painting by Ana Bindiu" },
  ],
};

export const music = {
  eyebrow: "Something we share",
  title: "Music with My Sister",
  intro: "One of the things I'm most grateful for is sharing my love for music with my sister, Maria. In 2025, we released a song together called subside. It's a little piece of us that I'm very happy to share with you.",
  track: "subside",
  artists: "Maria Bindiu & Ana Bindiu",
  year: "2025",
  url: "https://open.spotify.com/track/2Qshm80abnq2kHtPkSgf2z",
  cta: "Listen to \"subside\" on Spotify",
};

export const outdoors = {
  eyebrow: "My happy place",
  title: "Outdoors & Nature",
  intro:
    "Living in Alberta has definitely made me appreciate how beautiful the world around us is. I love hiking, discovering new places and spending weekends in the mountains. There's something about being surrounded by nature that puts everything into perspective for me.",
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
