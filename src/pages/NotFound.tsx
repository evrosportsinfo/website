import { Link } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { routes } from "@/content";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Reveal } from "@/components/Visual";

export default function NotFound() {
  usePageMeta("Page Not Found — EVRO", "The requested EVRO page could not be found.");

  return (
    <section className="bg-paper">
      <div className="container-x flex min-h-[70dvh] flex-col justify-center py-20">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-burgundy">404</p>
          <h1 className="display-xl mt-5 text-charcoal">This page is not part of the EVRO brief.</h1>
          <p className="lede mt-6">
            The link may have changed or the page may not exist. Continue to the homepage or start a custom manufacturing enquiry.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to={routes.home} className="btn-primary">
              <ArrowLeft size={18} aria-hidden="true" />
              Return Home
            </Link>
            <Link to={routes.contact} className="btn-secondary">
              Start Your Project
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
