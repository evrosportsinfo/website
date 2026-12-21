import { Link } from "react-router";
import {
  ArrowUpRight,
  MapPin,
  Instagram,
  Mail,
  MessageCircle,
} from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { routes, site } from "@/content";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Reveal } from "@/components/Visual";

function ContactHero() {
  return (
    <section className="bg-paper" aria-labelledby="contact-title">
      <div className="container-x max-w-none pb-14 pt-28 md:pb-20 md:pt-36">
        <Reveal className="max-w-4xl">
          <p className="eyebrow text-burgundy">Contact EVRO</p>
          <h1 id="contact-title" className="display-xl mt-5 text-charcoal">
            Start Your Project.
          </h1>
          <p className="lede mt-7 max-w-2xl">
            Tell EVRO what you need manufactured. Share your details and project message, and we'll get in touch to discuss your requirements.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ContactPanel() {
  return (
    <aside className="contact-panel" aria-label="EVRO contact information">
      <Reveal>
        <p className="eyebrow text-white/56">Project desk</p>
        <h2 className="display-md mt-4 text-white">One brief. One manufacturing conversation.</h2>
        <p className="mt-5 text-base leading-7 text-white/72">
          Share your project details through the form and send your enquiry directly to EVRO via WhatsApp.
        </p>
      </Reveal>

      <Reveal delay={70}>
        <div className="contact-fact">
          <MapPin size={22} aria-hidden="true" />
          <div>
            <h3>Location</h3>
            <p>{site.location}</p>
          </div>
        </div>
      </Reveal>

<Reveal delay={100}>
  <div className="contact-fact">
    <Instagram size={22} aria-hidden="true" />
    <div>
      <h3>Instagram</h3>
      <a
        href="https://www.instagram.com/evrosports.info/"
        target="_blank"
        rel="noreferrer"
      >
        @evrosports.info
      </a>
    </div>
  </div>
</Reveal>

<Reveal delay={130}>
  <div className="contact-fact">
    <Mail size={22} aria-hidden="true" />
    <div>
      <h3>Email</h3>
      <a href="mailto:evrosports.info@gmail.com">
        evrosports.info@gmail.com
      </a>
    </div>
  </div>
</Reveal>

<Reveal delay={160}>
  <div className="contact-fact">
    <MessageCircle size={22} aria-hidden="true" />
    <div>
      <h3>WhatsApp</h3>
      <a href="https://wa.me/923338555361" target="_blank" rel="noreferrer">
        +92 333 8555361
      </a>
    </div>
  </div>
</Reveal>

      <Reveal delay={160}>
        <Link to={routes.manufacturing} className="text-link mt-8 inline-flex items-center gap-2 text-white">
          Review the manufacturing process
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </Reveal>
    </aside>
  );
}

export default function Contact() {
  usePageMeta(
    "Contact EVRO — Custom Sportswear Manufacturing",
    "Share your contact details and project message to discuss custom sportswear and apparel manufacturing with EVRO.",
  );

  return (
    <>
      <ContactHero />
      <section className="bg-white">
        <div className="container-x grid items-start gap-10 pb-16 pt-10 md:pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal className="form-panel">
            <h2 className="display-md text-charcoal">Tell Us What You Need to Make.</h2>
            <p className="mt-4 text-base leading-7 text-stone">
              Fields marked with an asterisk are required. Your message becomes the starting point for a project-specific manufacturing review.
            </p>
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </Reveal>
          <ContactPanel />
        </div>
      </section>
    </>
  );
}
