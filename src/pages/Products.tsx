import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { customisationOptions, images, products, routes } from "@/content";
import { usePageMeta } from "@/hooks/usePageMeta";
import { OptimizedImage, Reveal, SectionIntro } from "@/components/Visual";

function ProductsHero() {
  return (
    <section className="page-hero bg-paper" aria-labelledby="products-title">
      <div className="container-x grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="pb-14 pt-28 md:pb-20 md:pt-36">
          <Reveal>
            <p className="eyebrow text-burgundy">Customisation & Products</p>
            <h1 id="products-title" className="display-xl mt-5 text-charcoal">
              Your Vision. Your Identity. Your Custom Apparel.
            </h1>
            <p className="lede mt-7 max-w-2xl">
              EVRO develops made-to-order sportswear, teamwear, performance clothing and wider apparel programmes around each customer's identity, product requirements and approved specifications.
            </p>
          </Reveal>
        </div>
        <Reveal delay={100} className="page-hero-image">
          <OptimizedImage image={images.teamwear} className="h-full w-full object-cover" />
        </Reveal>
      </div>
    </section>
  );
}

function ProductRange() {
  return (
    <section className="section-pad bg-white" aria-labelledby="range-title">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow text-burgundy">Product possibilities</p>
          <h2 id="range-title" className="display-lg mt-5 text-charcoal">General Apparel Types, Shaped by Your Brief.</h2>
          <p className="lede mt-6">
            These are starting points rather than fixed stock designs. Product construction, materials, colours and finishing are discussed against the requirements of each project.
          </p>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <Reveal key={product.title} delay={index * 45} className={index % 2 === 1 ? "lg:translate-y-12" : ""}>
              <article className="product-detail">
                <div className="product-image-frame">
                  <OptimizedImage image={product.image} className="h-full w-full object-cover transition-transform duration-500" />
                </div>
                <div className="pt-6">
                  <h3 className="font-display text-3xl font-semibold uppercase leading-none text-charcoal">{product.title}</h3>
                  <p className="mt-4 text-base leading-7 text-stone">{product.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomisationDetails() {
  return (
    <section className="section-pad bg-charcoal text-white" aria-labelledby="custom-detail-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionIntro kicker="Customisation possibilities" title="Specify the Details That Matter." tone="dark">
            <p>
              You can bring existing artwork or start with a direction. EVRO reviews the requested customisation against product feasibility before the specification is approved for production.
            </p>
          </SectionIntro>
          <Reveal delay={80} className="mt-9">
            <Link to={routes.contact} className="btn-light">
              Submit an Unusual Brief
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="customisation-list customisation-list-bordered">
          {customisationOptions.map((option, index) => (
            <Reveal key={option.title} delay={index * 30}>
              <div className="customisation-item">
                <h3>{option.title}</h3>
                <p>{option.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MadeToOrder() {
  return (
    <section className="section-pad bg-paper" aria-labelledby="made-to-order-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal className="image-panel">
          <OptimizedImage image={images.institutional} className="h-full w-full object-cover" />
        </Reveal>
        <div>
          <SectionIntro kicker="Made-to-order, not off-the-shelf" title="Your Requirement Defines the Product.">
            <p>
              EVRO does not present these categories as generic retail inventory. Each project is manufactured against the customer requirements, agreed design or specification and confirmed order details.
            </p>
          </SectionIntro>
          <Reveal delay={80}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to={routes.manufacturing} className="btn-secondary">
                See How Production Works
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to={routes.contact} className="text-link text-charcoal">
                Discuss a project
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Products() {
  usePageMeta(
    "Customisation & Products — EVRO",
    "Explore EVRO's made-to-order custom sportswear, teamwear, performance apparel, tracksuits, outerwear and wider custom apparel possibilities.",
  );

  return (
    <>
      <ProductsHero />
      <ProductRange />
      <CustomisationDetails />
      <MadeToOrder />
      <section className="bg-paper">
        <div className="container-x py-16 md:py-24">
          <Reveal className="cta-panel">
            <p className="eyebrow text-white/58">Ready to specify?</p>
            <h2 className="display-lg mt-4 text-white">Have a Product Idea or Reference Design?</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/74">
              Send the garment requirement, customisation details and any artwork you want EVRO to review. The project can be as straightforward or as specialised as your brief requires.
            </p>
            <Link to={routes.contact} className="btn-light mt-8">
              Start Your Project
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
