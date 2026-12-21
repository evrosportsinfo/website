import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type BrandImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export function OptimizedImage({
  image,
  className,
  loading = "lazy",
  eager = false,
}: {
  image: BrandImage;
  className?: string;
  loading?: "eager" | "lazy";
  eager?: boolean;
}) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? "eager" : loading}
      decoding="async"
      className={className}
    />
  );
}

export function Reveal({
  children,
  className,
  style,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("reveal", className)} style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}>
      {children}
    </div>
  );
}

export function SectionIntro({
  kicker,
  title,
  children,
  tone = "light",
  className,
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
  tone?: "light" | "dark" | "burgundy";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p className={cn("eyebrow", tone === "light" && "text-burgundy", tone !== "light" && "text-white/62")}>{kicker}</p>
      <h2 className={cn("display-lg mt-5", tone === "burgundy" ? "text-white" : "text-charcoal", tone === "dark" && "text-white")}>
        {title}
      </h2>
      {children ? <div className={cn("lede mt-6", tone === "light" ? "text-stone" : "text-white/74")}>{children}</div> : null}
    </Reveal>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items, ...items];
  return (
    <div className="marquee" aria-label={items.join(" · ")}>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-row" aria-hidden={copy === 1} key={copy}>
            {row.map((item, index) => (
              <span key={`${item}-${index}`}>
                {item} <span className="marquee-dot">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
