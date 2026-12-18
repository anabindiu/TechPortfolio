import { contact } from "../data/site";
import { Reveal } from "./Reveal";

export function Contact() {

  return (
    <section id="contact" className="scroll-mt-28 bg-[#f6f7fb] px-6 py-16 sm:px-8 sm:py-20">
      <Reveal className="mx-auto max-w-3xl rounded-[28px] border border-white bg-white px-6 py-12 text-center shadow-lift sm:px-12 sm:py-14">
        <h2 className="font-serif text-4xl font-medium text-[#be185d] sm:text-5xl">{contact.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#3f3848] sm:text-lg">
          {contact.body}
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#be185d] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:bg-[#a01446]"
          >
            Get in Touch
          </a>
        </div>
      </Reveal>
    </section>
  );
}
