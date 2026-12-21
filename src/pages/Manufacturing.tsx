import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { images, processSteps, routes, site } from "@/content";
import { usePageMeta } from "@/hooks/usePageMeta";
import { OptimizedImage, Reveal, SectionIntro } from "@/components/Visual";

function ManufacturingHero() {
  return (
    <section className="manufacturing-hero" aria-labelledby="manufacturing-title">
      <OptimizedImage image={images.sewing} className="hero-image" eager />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container-x relative flex min-h-[72dvh] flex-col justify-end py-16 md:py-24">
        <Reveal className="max-w-4xl">
          <p className="eyebrow text-white/72">Manufacturing · {site.location}</p>
          <h1 id="manufacturing-title" className="display-xl mt-5 text-white">
            Made to Order. Built Around Your Brief.
          </h1>
          <p className="hero-copy mt-7 max-w-2xl">
            EVRO coordinates customised apparel production from requirements and customisation through approval, production, finishing and dispatch.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ManufacturingPosition() {
  return (
    <section className="section-pad bg-paper" aria-labelledby="position-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <SectionIntro kicker="The manufacturing role" title="One Partner for the Complete Custom Apparel Requirement." className="lg:sticky lg:top-28 lg:self-start">
          <p>
            A custom apparel project can involve product decisions, identity artwork, garment specifications, production coordination, finishing and dispatch. EVRO brings those steps into one made-to-order workflow.
          </p>
        </SectionIntro>

        <div className="space-y-8">
          <Reveal>
            <p className="text-xl leading-8 text-charcoal md:text-2xl md:leading-9">
              Based in Sialkot, Pakistan, EVRO works with teams, clubs, academies, institutions, organisations, businesses and apparel brands that need customised sportswear and clothing manufactured around their own requirements.
            </p>
          </Reveal>
          <Reveal delay={60}>
            <div className="principle-list">
              {[
                ["Requirement-led production", "The product is defined by the confirmed brief rather than selected from generic ready-made inventory."],
                ["Customisation coordination", "Colours, artwork, logos, names, numbers, fit and other details become part of the approved specification."],
                ["Finishing and dispatch", "Confirmed orders move through production and finishing before the agreed dispatch arrangements."],
              ].map(([title, text], index) => (
                <div className="principle" key={title}>
                  <span className="principle-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className="section-pad bg-white" aria-labelledby="workflow-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionIntro kicker="Production workflow" title="Understand Each Stage Before You Approve." className="lg:sticky lg:top-28 lg:self-start">
          <p>
            Use this workflow to prepare your enquiry. The more precise your product, customisation and quantity information is, the more clearly EVRO can review the project.
          </p>
        </SectionIntro>

        <div className="accordion-list">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 30}>
              <details className="accordion-item">
                <summary>
                  <span className="accordion-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="accordion-title">{step.title}</span>
                </summary>
                <div className="accordion-content">
                  <p>{step.text}</p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function QualityAndFinishing() {
  return (
    <section className="section-pad bg-charcoal text-white" aria-labelledby="quality-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionIntro kicker="Quality considerations" title="Clear Specifications Before Production Begins." tone="dark">
            <p>
              A made-to-order garment is only as clear as the brief behind it. Design direction, materials, trims, construction, placement and finishing expectations are defined and approved before production is released.
            </p>
          </SectionIntro>
          <Reveal delay={80}>
            <ul className="check-list mt-9">
              <li>Confirm colours, artwork and placement requirements.</li>
              <li>Discuss fabric, trim, fit, sizing and construction specifications.</li>
              <li>Approve the agreed design and order details before manufacturing.</li>
              <li>Coordinate finishing and dispatch through the same project brief.</li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={90} className="image-panel image-panel-offset">
          <OptimizedImage image={images.quality} className="h-full w-full object-cover" />
        </Reveal>
      </div>
    </section>
  );
}

export default function Manufacturing() {
  usePageMeta(
    "Manufacturing — EVRO",
    "Learn how EVRO coordinates made-to-order custom sportswear and apparel manufacturing from requirements and customisation through approval, production, finishing and dispatch.",
  );

  return (
    <>
      <ManufacturingHero />
      <ManufacturingPosition />
      <Workflow />
      <QualityAndFinishing />
      <section className="bg-paper">
        <div className="container-x py-16 md:py-24">
          <Reveal className="cta-panel">
            <p className="eyebrow text-white/58">Prepare your manufacturing brief</p>
            <h2 className="display-lg mt-4 text-white">Have a Product Requirement Ready to Review?</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/74">
              Share the garment types, customisation requirements, quantity range, artwork and any technical references you already have. EVRO will review the brief as a made-to-order manufacturing project.
            </p>
            <Link to={routes.contact} className="btn-light mt-8">
              Request a Quotation
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
