import { profile, LINKEDIN_URL, linkedInHref } from "../data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { Reveal } from "./Reveal";

const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-current px-6 py-3 text-base font-semibold transition hover:-translate-y-0.5 hover:shadow-md";

export function ContactPage() {
  const linkedIn = linkedInHref(LINKEDIN_URL);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#f6f7fb] to-white px-6 py-20 sm:px-8 sm:py-24">
        <Reveal className="mx-auto max-w-3xl">
          <h1 className="font-serif text-5xl font-medium text-[#1b2836] sm:text-6xl">
            Let's Work Together
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#3f3848]">
            I'm always interested in learning about new opportunities and collaborating on projects that challenge me. Whether it's about software development, QA automation, AI training, or just having a conversation about technology, I'd love to hear from you.
          </p>
        </Reveal>
      </section>

      {/* Contact Options */}
      <section className="px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal className="mb-16">
            <h2 className="font-serif text-3xl font-medium text-[#1b2836] sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3f3848]">
              You can reach me through any of these channels:
            </p>
          </Reveal>

          {/* Contact Methods Grid */}
          <Reveal className="grid gap-8 sm:grid-cols-3 mb-16">
            {/* Email */}
            <div className="rounded-xl border border-[#e5e1e6] bg-[#fdfbfd] p-6">
              <MailIcon className="h-6 w-6 text-[#5336c7]" />
              <h3 className="mt-4 font-semibold text-[#1b2836]">Email</h3>
              <p className="mt-2 text-sm text-[#3f3848]">
                For project inquiries and work opportunities
              </p>
              <a
                href={`mailto:${profile.email}?subject=Project%20Opportunity`}
                className="mt-4 inline-block text-sm font-semibold text-[#5336c7] hover:underline"
              >
                {profile.email} →
              </a>
            </div>

            {/* GitHub */}
            <div className="rounded-xl border border-[#e5e1e6] bg-[#fdfbfd] p-6">
              <GitHubIcon className="h-6 w-6 text-[#1b2836]" />
              <h3 className="mt-4 font-semibold text-[#1b2836]">GitHub</h3>
              <p className="mt-2 text-sm text-[#3f3848]">
                Check out my projects and contributions
              </p>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-block text-sm font-semibold text-[#1b2836] hover:underline"
              >
                View Profile →
              </a>
            </div>

            {/* LinkedIn */}
            <div className="rounded-xl border border-[#e5e1e6] bg-[#fdfbfd] p-6">
              <LinkedInIcon className="h-6 w-6 text-[#1f5f99]" />
              <h3 className="mt-4 font-semibold text-[#1b2836]">LinkedIn</h3>
              <p className="mt-2 text-sm text-[#3f3848]">
                Connect professionally
              </p>
              {linkedIn ? (
                <a
                  href={linkedIn}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-4 inline-block text-sm font-semibold text-[#1f5f99] hover:underline"
                >
                  View Profile →
                </a>
              ) : (
                <p className="mt-4 text-sm text-[#999]">Coming soon</p>
              )}
            </div>
          </Reveal>

          {/* CTA Buttons */}
          <Reveal className="mb-20 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${profile.email}?subject=Project%20Opportunity`}
              className={`${buttonClass} border-[#d9ccfb] bg-[#5336c7] text-white hover:bg-[#432aa0]`}
            >
              <MailIcon className="h-5 w-5" />
              Send Email
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className={`${buttonClass} border-[#1b2836] text-[#1b2836] hover:bg-[#f6f7fb]`}
            >
              <GitHubIcon className="h-5 w-5" />
              View GitHub
            </a>
            {linkedIn && (
              <a
                href={linkedIn}
                target="_blank"
                rel="noreferrer noopener"
                className={`${buttonClass} border-[#1f5f99] text-[#1f5f99] hover:bg-[#f0f7ff]`}
              >
                <LinkedInIcon className="h-5 w-5" />
                Connect on LinkedIn
              </a>
            )}
          </Reveal>
        </div>
      </section>

      {/* Resume Section */}
      <section className="bg-[#f6f7fb] px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal className="mb-12">
            <h2 className="font-serif text-3xl font-medium text-[#1b2836] sm:text-4xl">
              Resume
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3f3848]">
              Download my resume to learn more about my experience, skills, and education.
            </p>
          </Reveal>

          <Reveal className="rounded-xl border-2 border-dashed border-[#d9ccfb] bg-white p-8 text-center">
            <p className="text-sm font-medium text-[#3f3848]">📄 Resume_AnaBindiu.pdf</p>
            <p className="mt-2 text-sm text-[#7a7a7a]">
              Full-stack developer, QA automation specialist, and AI trainer
            </p>
            <a
              href="/Resume_AnaBindiu.pdf"
              download
              className={`mt-6 ${buttonClass} border-[#5336c7] bg-[#5336c7] text-white hover:bg-[#432aa0]`}
            >
              Download Resume (PDF)
            </a>
          </Reveal>
        </div>
      </section>

      {/* Email Contact Form */}
      <section className="bg-[#f6f7fb] px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <Reveal className="mb-12">
            <h2 className="font-serif text-3xl font-medium text-[#1b2836] sm:text-4xl">
              Send me a Message
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3f3848]">
              Have a project or opportunity in mind? Fill out the form below and I'll get back to you as soon as possible.
            </p>
          </Reveal>

          <Reveal>
            <form
              action={`https://formsubmit.co/${profile.email}`}
              method="POST"
              className="space-y-5 rounded-xl border border-[#e5e1e6] bg-white p-8"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value={`${window.location.origin}/contact?success=true`} />

              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#1b2836]">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="John Doe"
                  className="mt-2 w-full rounded-lg border border-[#d9ccfb] bg-white px-4 py-3 text-[#1b2836] placeholder-[#999] focus:border-[#5336c7] focus:outline-none focus:ring-2 focus:ring-[#5336c7] focus:ring-opacity-20"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#1b2836]">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-lg border border-[#d9ccfb] bg-white px-4 py-3 text-[#1b2836] placeholder-[#999] focus:border-[#5336c7] focus:outline-none focus:ring-2 focus:ring-[#5336c7] focus:ring-opacity-20"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-[#1b2836]">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="Project opportunity, question, etc."
                  className="mt-2 w-full rounded-lg border border-[#d9ccfb] bg-white px-4 py-3 text-[#1b2836] placeholder-[#999] focus:border-[#5336c7] focus:outline-none focus:ring-2 focus:ring-[#5336c7] focus:ring-opacity-20"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#1b2836]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about your project, opportunity, or question..."
                  className="mt-2 w-full rounded-lg border border-[#d9ccfb] bg-white px-4 py-3 text-[#1b2836] placeholder-[#999] focus:border-[#5336c7] focus:outline-none focus:ring-2 focus:ring-[#5336c7] focus:ring-opacity-20"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#5336c7] px-6 py-3 font-semibold text-white transition hover:bg-[#432aa0]"
              >
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Additional Info */}
      <section className="px-6 py-16 sm:px-8 sm:py-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h3 className="font-semibold text-[#1b2836]">Looking for something specific?</h3>
          <p className="mt-3 text-base leading-relaxed text-[#3f3848]">
            Check out my{" "}
            <a href="/projects" className="font-semibold text-[#5336c7] hover:underline">
              projects
            </a>
            {" "}and{" "}
            <a href="/articles" className="font-semibold text-[#5336c7] hover:underline">
              articles
            </a>
            {" "}to see my work in action.
          </p>
        </Reveal>
      </section>
    </div>
  );
}
