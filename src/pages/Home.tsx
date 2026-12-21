import { Link } from "react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { audiences, customisationOptions, images, processSteps, products, routes, site } from "@/content";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Marquee, OptimizedImage, Reveal, SectionIntro } from "@/components/Visual";

function Hero() {
  return (
    <section className="hero-section" aria-labelledby="home-hero-title">
      <OptimizedImage image={images.hero} className="hero-image" eager />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container-x hero-content">
        <Reveal className="max-w-5xl">
          <p className="eyebrow text-white/72">Made-to-order apparel manufacturing · {site.location}</p>
          <h1 id="home-hero-title" className="display-hero mt-6 text-white">
            Custom Sportswear for Every Game.
          </h1>
          <p className="hero-copy mt-7 max-w-2xl">
            Your vision, identity and specifications—developed into made-to-order teamwear, performance clothing and wider custom apparel by one manufacturing partner.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to={routes.contact} className="btn-light">
              Start Your Project
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
            <Link to={routes.products} className="btn-outline-light">
              Explore Customisation
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <div className="hero-bottom">
          <a href="#model" className="hero-anchor">
            <ArrowDown size={17} aria-hidden="true" />
            Understand the EVRO model
          </a>
          <div className="hero-meta" aria-label="EVRO manufacturing principles">
            <span>Made to order</span>
            <span>Customised identity</span>
            <span>One production partner</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModelSection() {
  return (
    <section id="model" className="section-pad bg-paper" aria-labelledby="model-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <SectionIntro kicker="The EVRO model" title="One Manufacturing Partner. Endless Possibilities." className="lg:sticky lg:top-28 lg:self-start">
          <p>
            EVRO is built for customers who want their own apparel developed around a specific identity—not a shop selling generic inventory from a fixed catalogue.
          </p>
        </SectionIntro>

        <div className="space-y-10">
          <Reveal>
            <p className="text-xl leading-8 text-charcoal md:text-2xl md:leading-9">
              Bring a logo, artwork, colour direction, reference design or a practical product brief. EVRO coordinates the requirements, customisation, quotation, approval, production, finishing and dispatch as one connected made-to-order process.
            </p>
          </Reveal>
          <Reveal delay={60}>
            <div className="principle-list">
              {[
                ["No fixed retail catalogue", "Products are developed against confirmed customer requirements."],
                ["Customisation at the centre", "Colours, artwork, identity details, fit and specifications define the brief."],
                ["One coordinated workflow", "Enquiry, quotation, approval and production are handled through one partner."],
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
          <Reveal delay={90}>
            <div className="audience-strip" aria-label="Customers EVRO works with">
              {audiences.map((audience) => (
                <span key={audience}>{audience}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CustomisationSection() {
  return (
    <section className="section-pad bg-charcoal text-white" aria-labelledby="customisation-title">
      <div className="container-x grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionIntro kicker="Your identity becomes the brief" title="Customised Around the Way You Want to Be Seen." tone="dark">
            <p>
              EVRO translates your existing identity or new creative direction into apparel specifications that can be reviewed, quoted and approved before production.
            </p>
          </SectionIntro>
          <Reveal delay={80} className="mt-9">
            <Link to={routes.products} className="btn-light">
              See Product Possibilities
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="customisation-grid">
          <Reveal className="customisation-image">
            <OptimizedImage image={images.quality} className="h-full w-full object-cover" />
          </Reveal>
          <div className="customisation-list">
            {customisationOptions.map((option, index) => (
              <Reveal key={option.title} delay={index * 35}>
                <div className="customisation-item">
                  <h3>{option.title}</h3>
                  <p>{option.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductPreview() {
  return (
    <section className="section-pad bg-paper" aria-labelledby="range-title">
      <div className="container-x">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionIntro kicker="Apparel possibilities" title="A Broad Range, Organised Around Your Brief.">
            <p>Product types are shaped by your requirements rather than limited to a named sport or fixed stock design.</p>
          </SectionIntro>
          <Reveal delay={60}>
            <Link to={routes.products} className="text-link text-charcoal">
              View all possibilities
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product, index) => (
            <Reveal key={product.title} delay={index * 45} className={index % 2 === 1 ? "lg:translate-y-12" : ""}>
              <Link to={routes.products} className="product-card" aria-label={`Learn about ${product.title}`}>
                <span className="product-image-frame">
                  <OptimizedImage image={product.image} className="h-full w-full object-cover transition-transform duration-500" />
                </span>
                <span className="product-card-copy">
                  <span>{product.title}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="section-pad bg-burgundy text-white" aria-labelledby="process-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionIntro kicker="How it works" title="A Clear Journey from Enquiry to Dispatch." tone="burgundy">
            <p>
              The process is deliberately straightforward: define the requirement, agree the customisation, approve the specification and produce against the confirmed order.
            </p>
          </SectionIntro>
          <ol className="process-grid">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 35}>
                <li className="process-item">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ManufacturingSection() {
  return (
    <section className="section-pad overflow-hidden bg-ink text-white" aria-labelledby="manufacturing-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionIntro kicker="Sialkot manufacturing" title="Made-to-Order Production with One Point of Coordination." tone="dark">
            <p>
              Based in Sialkot, Pakistan, EVRO works as a custom apparel manufacturing and export partner. Its role is to align your apparel brief, customisation decisions and production requirements through one coordinated workflow.
            </p>
          </SectionIntro>
          <Reveal delay={80} className="mt-9">
            <Link to={routes.manufacturing} className="btn-light">
              Explore Manufacturing
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

<div className="manufacturing-collage">
  <Reveal className="collage-main">
    <OptimizedImage
      image={images.sewing}
      className="h-full w-full object-cover"
    />
  </Reveal>
</div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-paper">
      <div className="container-x py-16 md:py-24">
        <Reveal className="cta-panel">
          <p className="eyebrow text-white/58">Start with a brief</p>
          <h2 className="display-xl mt-4 text-white">Bring Your Vision. We'll Shape the Production Path.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/74">
            Share the garment types, identity materials, customisation details and practical requirements you already have. EVRO will review the project as a made-to-order manufacturing brief.
          </p>
          <Link to={routes.contact} className="btn-light mt-9">
            Request a Quotation
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta(site.title, site.description);

  return (
    <>
      <Hero />
      <ModelSection />
      <CustomisationSection />
      <ProductPreview />
      <Marquee items={["Your Vision", "Your Identity", "Your Custom Apparel", "Made to Order"]} />
      <ProcessSection />
      <ManufacturingSection />
      <FinalCta />
    </>
  );
}
