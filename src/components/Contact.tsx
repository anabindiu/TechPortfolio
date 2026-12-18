import { LINKEDIN_URL, contact, linkedInHref, profile } from "../data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { Reveal } from "./Reveal";

const buttonClass =
  "inline-flex min-h-11 min-w-[9.25rem] items-center justify-center gap-2 rounded-xl border bg-white px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md";

export function Contact() {
  const linkedIn = linkedInHref(LINKEDIN_URL);

  return (
    <section id="contact" className="scroll-mt-28 bg-[#f6f7fb] px-6 py-16 sm:px-8 sm:py-20">
      <Reveal className="mx-auto max-w-3xl rounded-[28px] border border-white bg-white px-6 py-12 text-center shadow-lift sm:px-12 sm:py-14">
        <h2 className="font-serif text-4xl font-medium text-[#be185d] sm:text-5xl">{contact.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#3f3848] sm:text-lg">
          {contact.body}
        </p>

        <ul className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
          <li>
            <a
              href="/contact"
              className="inline-flex min-h-11 min-w-[9.25rem] items-center justify-center gap-2 rounded-xl bg-[#be185d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:bg-[#a01446]"
            >
              Get in Touch
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              className={`${buttonClass} border-[#d9ccfb] text-[#5336c7]`}
            >
              <MailIcon className="h-4 w-4" />
              Email
            </a>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className={`${buttonClass} border-[#f3c0d6] text-[#a12d64]`}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </li>
          <li>
            {linkedIn ? (
              <a
                href={linkedIn}
                target="_blank"
                rel="noreferrer noopener"
                className={`${buttonClass} border-[#c5dff6] text-[#1f5f99]`}
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
            ) : (
              <button
                type="button"
                className="inline-flex min-h-11 min-w-[9.25rem] cursor-default items-center justify-center gap-2 rounded-xl border border-[#c5dff6] bg-white px-5 py-2.5 text-sm font-semibold text-[#1f5f99] shadow-sm"
                aria-disabled="true"
                aria-label="LinkedIn, profile link not added yet. Add it in the site config."
                title="Add your LinkedIn URL in src/data/site.ts"
                onClick={(event) => event.preventDefault()}
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </button>
            )}
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
