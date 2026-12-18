# Ana Bindiu — Tech Portfolio

A single-page portfolio for recruiters and hiring managers. It focuses on software development, QA and test automation, and AI / tech leadership, in the same warm editorial style as Ana's personal site: serif headings, soft blush and ice backgrounds, and rounded white cards. Body text uses deeper rose, plum, and slate tones so pastel sections stay easy to read.

## Run locally

Requires **Node.js 20+**.

```bash
npm install
npm run dev
```

Vite prints a local URL, usually [http://localhost:5173](http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

## Add your photos

Photographic stand-ins ship with the site — an alpine valley, an autumn yard, and a library nook — so the layout looks finished before personal photos are added. They are not photos of Ana. Replace these files and **keep the same names**:

| File | Where it appears |
| --- | --- |
| `public/images/hero.jpg` | Full-width banner behind the homepage headline |
| `public/images/portrait-main.jpg` | Larger rounded frame in the About section |
| `public/images/portrait-secondary.jpg` | Smaller frame overlapping the main portrait |

A wide landscape (around 1920×1080) works best for the hero. Vertical photos (around 4×5) work best for the portraits. Replacing the file is enough — no code change is required for a JPG with the same name.

If you would rather use a PNG or a different filename, update the path in `src/data/site.ts` (`hero.image`, `portraits.main.src`, or `portraits.secondary.src`).

When a portrait file is missing or fails to load, the frame falls back to a built-in illustration instead of a broken image.

The Meet Ana switcher uses five illustrated character portraits in `public/images/personas/`. Those files are part of the story section (software engineer, QA, AI trainer, researcher, and a “leveling up” card). Replacing the hero or About photos does not change them.

## Meet Ana

Just under the hero, a toggle switches two modes.

**Explore** is the story switcher. Visitors move through five personas with the arrow buttons, the role pills, or the left and right arrow keys while that section is focused. Each persona has its own short story, tags, and a link down to Projects, Articles, Experience, or Contact.

**Play** is a five-round quest. Dress Ana in the outfit that fits the mission and press **Send Ana In!** (or Enter). A correct outfit earns 20 XP and unlocks that badge. A wrong outfit gets a hint and keeps the score. After all five rounds, the section shows a 100 XP celebration with Play again and a link to Contact.

The stories live in `personas`, and the missions live in `missions`, both in `src/data/site.ts`.

After you add real portraits, update the alt text in `src/data/site.ts` (`portraits.main.alt` and `portraits.secondary.alt`) so it describes the actual photos.

## Add your LinkedIn URL

Email (`anabindiu11@gmail.com`) and GitHub (`https://github.com/anabindiu`) are already linked.

LinkedIn is intentionally unset. The site does not guess a profile address.

1. Open `src/data/site.ts`.
2. Set `LINKEDIN_URL` to the full profile URL, for example `https://www.linkedin.com/in/your-slug`.
3. Save and refresh. The LinkedIn button becomes a real link.

Until that value is an `https://www.linkedin.com/...` or `https://linkedin.com/...` profile URL, the button stays visible and does not navigate anywhere.

## Substack and articles

The Articles section links to Ana's publication:

`https://anabindiu.substack.com`

That address is `SUBSTACK_URL` in `src/data/site.ts`. The **Read on Substack** button opens it in a new tab. Change `SUBSTACK_URL` only if the publication address changes. It must be an `https://` `substack.com` or `*.substack.com` URL. If it is cleared, the button stays visible, explains that the link is unset, and scrolls to the essays on the page.

Published essays live in `src/data/articles.ts`. The first one is already there:

- Title: I work with artificial intelligence, and it makes me appreciate being human
- URL: `https://anabindiu.substack.com/p/i-work-with-artificial-intelligence`
- Cover: `public/images/articles/ai-and-being-human.png`

To add another real post, copy that object and fill in the title, excerpt, date, read time, topics, pull quote, and the full Substack URL. Set `cover` only when you have a real image. The card links to that URL in a new tab.

The grid also keeps a dashed card, “More articles to come as I expand my research.” At the bottom, visitors can suggest a next topic. **Send note** posts to `ARTICLE_NOTE_ENDPOINT` in `src/data/site.ts`, which delivers the note to Ana’s email.

## Walk-in story

Just under Meet Ana, a side-scrolling world walks through ten chapters. It only moves while a visitor holds the right or left arrow, or the on-screen buttons. Real photos can replace a chapter drawing. Drop a file into `public/images/story/` using the name in `src/data/story.ts`, for example `public/images/story/01-animation.jpg`.

## Projects page

`/projects` lists Wanderquest, We The Pixies, HerAI, Knee MRI Abnormality Detection, and the Interactive Wedding Invitation. MARSworx and Laviart Interiors stay on the homepage Experience timeline. The copy and links live in `src/data/projects.ts` as a `links` array of `{ label, url }`. Leave `links` empty until you have a real address. The modal then says the link is coming soon and does not invent one.

Each project modal has three image slots. Drop a JPG, PNG, or WebP into `public/images/projects/` using these names and the slot fills in on the next build. Wanderquest and We The Pixies already have images.

| File | Slot |
| --- | --- |
| `public/images/projects/wanderquest-1.jpg` | WanderQuest challenges |
| `public/images/projects/wanderquest-2.jpg` | WanderQuest challenge detail |
| `public/images/projects/wanderquest-3.jpg` | WanderQuest leaderboard |
| `public/images/projects/wethepixies-1.jpg` | We The Pixies homepage |
| `public/images/projects/wethepixies-2.jpg` | Legacy and latest posts |
| `public/images/projects/wethepixies-3.jpg` | Site artwork |
| `public/images/projects/herai-1.jpg` | HerAI homepage |
| `public/images/projects/herai-2.jpg` | HerAI mission |
| `public/images/projects/herai-3.jpg` | HerAI sign-up |
| `public/images/projects/knee-mri-1.jpg` | Training notebook card |
| `public/images/projects/knee-mri-2.jpg` | Label review card |
| `public/images/projects/knee-mri-3.jpg` | No clinical claim |
| `public/images/projects/wedding-1.jpg` | Invitation seal |
| `public/images/projects/wedding-2.jpg` | Reception and venue |
| `public/images/projects/wedding-3.jpg` | Dress code and RSVP |

The wedding invitation’s live site is `https://flaviumariawedding.com/`, from the project README. Knee MRI images are editorial cards for the two public Kaggle notebooks. Kaggle did not serve the notebook pages to an automated browser, so those cards name the notebooks and do not invent scans or scores.

PNG and WebP work with the same base name, for example `wanderquest-1.png`.

## Hobbies page

`/hobbies` is for photography, painting, music with Maria, time outdoors, and the Mellow Detour channel. The copy and the photo slots live in `src/data/hobbies.ts`.

Drop a JPG, PNG, or WebP into `public/images/hobbies/` using these paths. Until the file exists, the frame keeps its caption.

| File | Slot |
| --- | --- |
| `public/images/hobbies/photography/photo-1.jpg` | Morning light |
| `public/images/hobbies/photography/photo-2.jpg` | A quiet street |
| `public/images/hobbies/photography/photo-3.jpg` | Close to home |
| `public/images/hobbies/photography/photo-4.jpg` | On the way |
| `public/images/hobbies/photography/photo-5.jpg` | Soft color |
| `public/images/hobbies/photography/photo-6.jpg` | Looking up |
| `public/images/hobbies/painting/painting-1.jpg` | A study in color |
| `public/images/hobbies/painting/painting-2.jpg` | A small canvas |
| `public/images/hobbies/painting/painting-3.jpg` | Brushwork |
| `public/images/hobbies/painting/painting-4.jpg` | Something unfinished |
| `public/images/hobbies/outdoors/outdoors-1.jpg` | A trail |
| `public/images/hobbies/outdoors/outdoors-2.jpg` | Camp |
| `public/images/hobbies/outdoors/outdoors-3.jpg` | Open sky |

The Spotify button for “subside” is already set. For Mellow Detour, set `channelUrl` in `src/data/hobbies.ts` to the real `https://` YouTube channel address. Until then the page shows “YouTube link coming soon” and does not link anywhere.

## Edit the copy

Roles, skills, the short bio, and the Meet Ana persona stories live in `src/data/site.ts`. Articles live in `src/data/articles.ts`. Projects live in `src/data/projects.ts`. Hobbies live in `src/data/hobbies.ts`.
