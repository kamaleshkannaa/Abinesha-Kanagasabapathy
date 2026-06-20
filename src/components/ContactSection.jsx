import { Mail, Phone, Linkedin } from "lucide-react";
import { personal } from "../data/resumeData";
import { SectionEyebrow } from "./AboutSection";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-content border-t border-line dark:border-line-dark px-5 py-16"
    >
      <SectionEyebrow index="05" label="Contact" />
      <h2 id="contact-heading" className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
        Let's talk testing
      </h2>
      <p className="mt-3 max-w-2xl text-sm text-ink/70 dark:text-ink-dark/70">
        Open to senior automation and QA leadership roles. Reach out directly or send a note
        below.
      </p>

      <div className="mt-8 grid gap-10 sm:grid-cols-2">
        <ul className="space-y-3 text-sm">
          <li>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 hover:text-brand-500 dark:hover:text-brand-300"
            >
              <Mail size={16} aria-hidden="true" />
              {personal.email}
            </a>
          </li>
          {personal.phones.map((phone) => (
            <li key={phone} className="inline-flex items-center gap-2">
              <Phone size={16} aria-hidden="true" />
              {phone}
            </li>
          ))}
          <li>
            <a
              href={personal.linkedin}
              className="inline-flex items-center gap-2 hover:text-brand-500 dark:hover:text-brand-300"
            >
              <Linkedin size={16} aria-hidden="true" />
              LinkedIn profile
            </a>
          </li>
        </ul>

        <ContactForm />
      </div>
    </section>
  );
}
