import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, routes, site } from "@/content";
import { cn } from "@/lib/utils";

function LogoMark({ dark = false }: { dark?: boolean }) {
  return (
    <span className={cn("logo-mark", dark && "logo-mark-dark")}>
      <img src="/assets/evro-logo.png" alt="EVRO logo" width="44" height="44" />
      <span className="logo-word">EVRO</span>
    </span>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function Header() {
  const location = useLocation();
  const [menuState, setMenuState] = useState({
  open: false,
  pathname: location.pathname,
});

  const open = menuState.pathname === location.pathname && menuState.open;
  const [isAtTop, setIsAtTop] = useState(true);


  useEffect(() => {
  const handleScroll = () => {
    setIsAtTop(window.scrollY <= 5);
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
  setMenuState({ open: false, pathname: location.pathname });
}
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("menu-locked");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("menu-locked");
    };
 }, [open, location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header
  className={cn(
    "site-header",
    [ routes.home, routes.manufacturing ].includes(location.pathname) &&
  isAtTop &&
  !open &&
  "is-transparent"
  
  )}
>
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <Link to={routes.home} className="header-brand" aria-label="EVRO home">
            <LogoMark />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => cn("nav-link", isActive && "is-active")}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to={routes.contact} className="btn-primary hidden sm:inline-flex">
              Start Your Project
              <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="icon-button lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuState({ open: !open, pathname: location.pathname })}
            >
              {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={cn("mobile-menu", open && "is-open")} aria-hidden={!open}>
        <div className="flex h-[72px] items-center justify-between border-b border-white/10 px-4">
          <Link to={routes.home} className="header-brand text-white" aria-label="EVRO home" tabIndex={open ? 0 : -1}>
            <LogoMark dark />
          </Link>
          <button
            type="button"
            className="icon-button text-white"
            aria-label="Close navigation menu"
            onClick={() => setMenuState({ open: false, pathname: location.pathname })}
            tabIndex={open ? 0 : -1}
          >
            <X size={25} aria-hidden="true" />
          </button>
        </div>
        <nav className="container-x flex flex-1 flex-col justify-center py-8" aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <NavLink
              key={item.href}
              to={item.href}
              tabIndex={open ? 0 : -1}
              className={({ isActive }) => cn("mobile-nav-link", isActive && "is-active")}
              style={{ transitionDelay: `${index * 35}ms` }}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={28} strokeWidth={1.8} aria-hidden="true" />
            </NavLink>
          ))}
        </nav>
        <div className="container-x pb-[max(2rem,env(safe-area-inset-bottom))]">
          <Link to={routes.contact} className="btn-light w-full justify-between" tabIndex={open ? 0 : -1}>
            Start Your Project
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
          <p className="mt-5 text-sm text-white/55">Made-to-order custom apparel · {site.location}</p>
        </div>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-x grid gap-12 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:py-18">
        <div>
          <Link to={routes.home} className="header-brand text-white" aria-label="EVRO home">
            <LogoMark dark />
          </Link>
          <p className="mt-6 max-w-md text-base leading-7 text-white/66">{site.positioning}</p>
          <p className="mt-6 text-sm uppercase tracking-[0.22em] text-white/42">{site.location}</p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="footer-heading">Explore</h2>
          <ul className="mt-5 space-y-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className="footer-link" to={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-heading">Start a brief</h2>
          <p className="mt-5 text-sm leading-6 text-white/62">
            Bring a logo, artwork, design reference or a clear product requirement. EVRO will review the project as a made-to-order manufacturing brief.
          </p>
          <Link to={routes.contact} className="text-link mt-5 inline-flex items-center gap-2 text-white">
            Request a quotation
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <button type="button" className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/42 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} EVRO. All rights reserved.</p>
          <p>Manufactured against confirmed customer requirements.</p>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
