import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeIndianRupee,
  Building2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Rotate3d,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
  X,
} from "lucide-react";
import { lazy, Suspense, useEffect, useState, type CSSProperties } from "react";

import { IntroOverlay } from "@/components/IntroOverlay";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { ConnectingRail, ScrollScrub } from "@/components/ScrollFlow";
import { moreProducts, products, type ProductId } from "@/lib/products";
import { cn } from "@/lib/utils";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));
const ProductViewer = lazy(() => import("@/components/three/ProductViewer"));

const PHONE_DISPLAY = "+91 86867 21414";
const PHONE_HREF = "tel:+918686721414";
const WHATSAPP_BASE = "https://wa.me/918686721414?text=";
const EMAIL = "khushboosteel7214@gmail.com";
const EMAIL_HREF = "mailto:khushboosteel7214@gmail.com";
const TIMINGS_WEEK = "Mon – Sat: 9:00 AM – 6:00 PM";
const TIMINGS_SUNDAY = "Sunday Closed";
const ADDRESS = "Narol, Ahmedabad";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Khushboo Steel Narol Ahmedabad");

function getWhatsAppUrl(item?: string) {
  const text = item
    ? `Hello Khushboo Steel, I would like today's rate for: ${item}`
    : "Hello Khushboo Steel, I would like a price quote for: ";
  return WHATSAPP_BASE + encodeURIComponent(text);
}

const SITE_URL = "https://khushboosteel.in";
const SITE_TITLE = "Khushboo Steel | Construction Steel, Retail & Wholesale in Narol, Ahmedabad";
const DESCRIPTION =
  "TMT bars, angles, channels, pipes, round and square bars, wires and nails. Quality steel at fair prices, for retail and wholesale buyers in Narol, Ahmedabad.";

const LOCAL_BUSINESS_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Khushboo Steel",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.png`,
  image: `${SITE_URL}/favicon.png`,
  description: DESCRIPTION,
  telephone: "+918686721414",
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Narol, Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: "Ahmedabad",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  sameAs: [MAPS_URL],
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:site_name", content: "Khushboo Steel" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/favicon.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${SITE_URL}/favicon.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [{ type: "application/ld+json", children: LOCAL_BUSINESS_JSON_LD }],
  }),
  component: Index,
});

const primaryButton =
  "btn-shimmer bg-gold text-primary-foreground shadow-gold inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide uppercase transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";
const ghostButton =
  "border-border bg-card/50 text-foreground hover:border-primary/70 hover:text-primary hover:bg-card/80 inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-sm font-bold tracking-wide uppercase backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";

const navLinks = [
  { href: "#products", label: "Products" },
  { href: "#buying", label: "Retail & Wholesale" },
  { href: "#why", label: "Why us" },
  { href: "#contact", label: "Contact" },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-primary mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.35em] uppercase">
      <span className="eyebrow-line bg-gold h-px w-10" />
      {children}
    </p>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300",
        scrolled ? "border-primary/20 bg-background/85 shadow-deep" : "border-border/60 bg-background/55",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#top" aria-label="Khushboo Steel home" onClick={() => setMenuOpen(false)}>
          <Logo />
        </a>

        <nav className="text-muted-foreground hidden items-center gap-8 text-sm font-semibold md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-primary relative py-1 transition-colors duration-300 after:bg-gold after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className={cn(primaryButton, "shrink-0 px-5 py-2.5 text-xs")}
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Get a quote</span>
            <span className="sm:hidden">Quote</span>
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="border-border bg-card/60 text-foreground hover:border-primary/60 hover:text-primary inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <nav className="border-border bg-background/95 animate-in fade-in slide-in-from-top-2 border-t px-5 py-4 backdrop-blur-xl duration-200 md:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-foreground hover:text-primary hover:bg-card flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors"
                >
                  {link.label}
                  <ArrowRight className="text-primary h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {/* Golden scroll progress bar */}
      <div
        aria-hidden="true"
        className="bg-gold pointer-events-none absolute bottom-0 left-0 h-[2px] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </header>
  );
}

function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 700));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const heroProgress = Math.min(1, scrollY / 620);
  const heroOpacity = Math.max(0.15, 1 - heroProgress * 0.85);
  const heroShift = scrollY * 0.14;
  const heroBlur = heroProgress * 4.5;
  const heroScale = 1 - heroProgress * 0.03;

  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden pt-24">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="bg-primary/25 glow-pulse absolute top-1/4 right-[8%] h-[32rem] w-[32rem] rounded-full blur-[140px]"
        style={{ transform: `translate3d(0, ${scrollY * 0.2}px, 0)` }}
        aria-hidden="true"
      />
      <div
        className="bg-primary/10 absolute bottom-0 left-0 h-96 w-96 rounded-full blur-[120px]"
        style={{ transform: `translate3d(0, ${-scrollY * 0.14}px, 0)` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 transition-[transform,opacity] duration-150 ease-out will-change-transform"
        style={{
          opacity: heroOpacity,
          transform: `scale(${heroScale.toFixed(4)})`,
        }}
      >
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </ClientOnly>
      </div>
      <div
        className="from-background via-background/80 absolute inset-0 bg-linear-to-r to-transparent md:via-background/50"
        aria-hidden="true"
      />
      <div
        className="from-background absolute inset-x-0 bottom-0 h-44 bg-linear-to-t to-transparent"
        aria-hidden="true"
      />

      <div
        className="relative mx-auto w-full max-w-7xl px-5 py-20 transition-[transform,opacity,filter] duration-150 ease-out will-change-transform sm:px-8"
        style={{
          transform: `translate3d(0, ${heroShift}px, 0) scale(${heroScale.toFixed(4)})`,
          filter: heroBlur > 0.1 ? `blur(${heroBlur.toFixed(2)}px)` : undefined,
          opacity: heroOpacity,
        }}
      >
        <div className="max-w-2xl">
          <p
            className="hero-rise border-primary/30 bg-card/70 text-foreground/90 mb-7 inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold tracking-widest uppercase backdrop-blur-md"
            style={{ "--i": 0 } as CSSProperties}
          >
            <span className="bg-primary h-2 w-2 animate-pulse rounded-full" />
            Retail &amp; wholesale steel supplier
          </p>
          <h1
            className="hero-rise font-display text-6xl leading-[0.92] font-extrabold tracking-tight uppercase sm:text-8xl lg:text-9xl"
            style={{ "--i": 1 } as CSSProperties}
          >
            <span className="text-steel block">Steel that</span>
            <span className="text-gold block">builds strong.</span>
          </h1>
          <p
            className="hero-rise text-muted-foreground mt-7 max-w-xl text-lg leading-relaxed"
            style={{ "--i": 2 } as CSSProperties}
          >
            TMT bars, angles, channels, pipes, round bars, square bars, wires, nails and much more.
            Premium quality at honest market prices, whether you need one piece or a full truckload.
          </p>
          <div
            className="hero-rise mt-10 flex flex-wrap gap-4"
            style={{ "--i": 3 } as CSSProperties}
          >
            <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className={primaryButton}>
              <MessageCircle className="h-4 w-4" />
              Get today&apos;s price
            </a>
            <a href="#products" className={ghostButton}>
              See materials in 3D
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <ul
            className="hero-rise text-muted-foreground mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold"
            style={{ "--i": 4 } as CSSProperties}
          >
            <li className="flex items-center gap-2">
              <ShieldCheck className="text-primary h-4 w-4" /> Trusted quality
            </li>
            <li className="flex items-center gap-2">
              <BadgeIndianRupee className="text-primary h-4 w-4" /> Fair prices
            </li>
            <li className="flex items-center gap-2">
              <Truck className="text-primary h-4 w-4" /> Any quantity
            </li>
          </ul>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#products"
        aria-label="Scroll to products"
        className="float-cue text-muted-foreground hover:text-primary absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-bold tracking-[0.28em] uppercase transition-colors sm:flex"
      >
        <span>Explore</span>
        <ChevronDown className="text-primary h-4 w-4" />
      </a>
    </section>
  );
}

const marqueeItems = [
  "TMT Bars (8mm – 32mm)",
  "MS Angles & Channels",
  "Round & Square Pipes",
  "Bright & Black Round Bars",
  "Square Bars",
  "Binding & GI Wire",
  "Wire Nails",
  "MS Plates & Sheets",
  "Retail & Wholesale Supply",
  "Narol, Ahmedabad",
];

function MarqueeBar() {
  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper border-primary/20 bg-card/65 relative overflow-hidden border-y py-3.5 backdrop-blur-md"
    >
      <div className="marquee-track flex items-center gap-8">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-8">
            <span className="text-steel/90 text-xs font-bold tracking-[0.26em] uppercase">
              {item}
            </span>
            <Sparkles className="text-primary h-3.5 w-3.5 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ViewerFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <div className="border-primary/30 border-t-primary h-10 w-10 animate-spin rounded-full border-2" />
      <p className="text-muted-foreground text-xs font-semibold tracking-widest uppercase">
        Loading 3D model…
      </p>
    </div>
  );
}

function Products() {
  const [activeId, setActiveId] = useState<ProductId>("tmt");
  const active = products.find((p) => p.id === activeId) ?? products[0];

  return (
    <section id="products" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>What we stock</Eyebrow>
          <h2 className="font-display text-5xl leading-none font-extrabold uppercase sm:text-7xl">
            Pick a material. <span className="text-gold">Spin it around.</span>
          </h2>
          <p className="text-muted-foreground mt-5 text-lg">
            Choose any material below and drag the 3D model to inspect it from every angle.
          </p>
        </Reveal>

        <Reveal className="mt-12" delay={100}>
          <div
            role="tablist"
            aria-label="Materials"
            className="flex gap-2.5 overflow-x-auto pb-3 lg:flex-wrap lg:overflow-visible"
          >
            {products.map((p) => {
              const selected = p.id === activeId;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(p.id)}
                  className={cn(
                    "font-display shrink-0 cursor-pointer rounded-full border px-6 py-2.5 text-lg font-bold tracking-wide uppercase transition-all duration-300 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden",
                    selected
                      ? "bg-gold text-primary-foreground shadow-gold scale-[1.03] border-transparent"
                      : "border-border bg-card/60 text-muted-foreground hover:border-primary/60 hover:text-primary hover:-translate-y-0.5",
                  )}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="mt-6" delay={120} variant="zoom">
          <div className="border-primary/20 bg-card shadow-deep grid overflow-hidden rounded-3xl border lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <div className="bg-grid relative h-[22rem] sm:h-[30rem] lg:h-[36rem]">
              <ClientOnly fallback={<ViewerFallback />}>
                <Suspense fallback={<ViewerFallback />}>
                  <ProductViewer id={activeId} />
                </Suspense>
              </ClientOnly>
              <p className="border-primary/25 bg-background/75 text-muted-foreground pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
                <Rotate3d className="text-primary h-4 w-4" /> Drag to rotate
              </p>
            </div>

            {active ? (
              <div
                key={active.id}
                role="tabpanel"
                className="border-border animate-in fade-in slide-in-from-right-6 flex flex-col justify-center border-t p-8 duration-500 sm:p-12 lg:border-t-0 lg:border-l"
              >
                <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase">
                  {active.tagline}
                </p>
                <h3 className="font-display text-steel mt-3 text-6xl leading-none font-extrabold uppercase sm:text-7xl">
                  {active.name}
                </h3>
                <p className="text-muted-foreground mt-6 text-base leading-relaxed">
                  {active.description}
                </p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border-primary/20 bg-secondary text-secondary-foreground rounded-full border px-3.5 py-1.5 text-xs font-semibold"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <dl className="border-border/80 bg-background/50 mt-6 grid gap-2.5 rounded-2xl border p-4 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground font-semibold uppercase tracking-wider">
                      Sizes
                    </dt>
                    <dd className="text-foreground text-right font-bold">{active.specs.sizes}</dd>
                  </div>
                  <div className="border-border/50 flex justify-between gap-4 border-t pt-2">
                    <dt className="text-muted-foreground font-semibold uppercase tracking-wider">
                      Grade
                    </dt>
                    <dd className="text-foreground text-right font-bold">{active.specs.grade}</dd>
                  </div>
                  <div className="border-border/50 flex justify-between gap-4 border-t pt-2">
                    <dt className="text-muted-foreground font-semibold uppercase tracking-wider">
                      Supply
                    </dt>
                    <dd className="text-foreground text-right font-bold">{active.specs.supply}</dd>
                  </div>
                </dl>
                <a
                  href={getWhatsAppUrl(active.name)}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(primaryButton, "mt-8 self-start")}
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask price for {active.name}
                </a>
              </div>
            ) : null}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <p className="text-muted-foreground mb-5 text-sm font-semibold tracking-widest uppercase">
            And much more in the yard — click any item for today&apos;s rate
          </p>
          <ul className="flex flex-wrap gap-3">
            {moreProducts.map((name, idx) => (
              <li key={name}>
                <a
                  href={getWhatsAppUrl(name)}
                  target="_blank"
                  rel="noreferrer"
                  style={{ transitionDelay: `${idx * 60}ms` }}
                  className="stagger-chip font-display border-border bg-card/65 hover:border-primary/70 hover:text-primary hover:bg-card group inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-xl font-semibold tracking-wide uppercase hover:-translate-y-0.5"
                >
                  <span>{name}</span>
                  <ArrowUpRight className="text-primary/60 group-hover:text-primary h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

const buying = [
  {
    icon: Store,
    label: "Retail",
    title: "Building your own home?",
    text: "Buy exactly what your site needs, even a single bar or a few kilos of nails. We help you work out the quantity so you do not overspend.",
    points: ["Small quantities welcome", "Cut to the length you need", "Help choosing the right size"],
  },
  {
    icon: Building2,
    label: "Wholesale",
    title: "Running projects or a shop?",
    text: "Bulk supply for contractors, builders, fabricators and dealers, with better rates as your order grows.",
    points: ["Bulk rates by the tonne", "Full range from one supplier", "Steady supply for ongoing sites"],
  },
];

function handleCardSpotlight(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function Buying() {
  return (
    <section
      id="buying"
      className="bg-card/35 border-primary/15 relative scroll-mt-20 border-y py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>Retail &amp; wholesale</Eyebrow>
          <h2 className="font-display text-5xl leading-none font-extrabold uppercase sm:text-7xl">
            One bar or <span className="text-gold">one truckload.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {buying.map((b, i) => (
            <Reveal key={b.label} delay={i * 140} variant={i === 0 ? "left" : "right"}>
              <article
                onMouseMove={handleCardSpotlight}
                className="tilt-card group border-border bg-card relative h-full overflow-hidden rounded-3xl border p-9 sm:p-11"
              >
                <span
                  className="font-display text-primary/5 pointer-events-none absolute -top-6 -right-2 text-[9rem] leading-none font-extrabold uppercase transition-transform duration-500 group-hover:scale-105"
                  aria-hidden="true"
                >
                  {b.label}
                </span>
                <div className="bg-gold text-primary-foreground shadow-gold inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110">
                  <b.icon className="h-7 w-7" />
                </div>
                <p className="text-primary mt-7 text-xs font-bold tracking-[0.3em] uppercase">
                  {b.label}
                </p>
                <h3 className="font-display mt-2 text-4xl leading-none font-extrabold uppercase">
                  {b.title}
                </h3>
                <p className="text-muted-foreground mt-4 leading-relaxed">{b.text}</p>
                <ul className="mt-6 space-y-2.5 text-sm font-semibold">
                  {b.points.map((point) => (
                    <li key={point} className="flex items-center gap-3">
                      <span className="bg-gold h-1.5 w-1.5 shrink-0 rounded-full" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const reasons = [
  {
    icon: ShieldCheck,
    title: "Quality you can check",
    text: "Straight, clean material from trusted mills. Come and inspect it before you pay.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Honest prices",
    text: "Rates that follow the market every day, with clear weights and no hidden charges.",
  },
  {
    icon: Truck,
    title: "Everything in one place",
    text: "From TMT to nails, load your whole order in a single trip instead of visiting five shops.",
  },
];

function Why() {
  return (
    <section id="why" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>Why Khushboo Steel</Eyebrow>
          <h2 className="font-display text-5xl leading-none font-extrabold uppercase sm:text-7xl">
            Good steel. <span className="text-gold">Good price.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 120}>
              <article
                onMouseMove={handleCardSpotlight}
                className="tilt-card group border-border bg-card h-full rounded-3xl border p-8"
              >
                <div className="border-primary/25 bg-primary/10 inline-flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110">
                  <r.icon className="text-primary h-6 w-6" />
                </div>
                <h3 className="font-display mt-6 text-3xl leading-none font-bold uppercase">
                  {r.title}
                </h3>
                <p className="text-muted-foreground mt-3 leading-relaxed">{r.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Can I buy small retail quantities or just a few pieces?",
    a: "Yes. We serve both home builders and bulk contractors. You can buy a single TMT bar, a few angles, or a few kilos of binding wire and nails.",
  },
  {
    q: "Do you provide GST billing and quality assurance?",
    a: "Yes, proper GST tax invoices are provided on all retail and wholesale orders, and you are welcome to inspect material quality and weights at our Narol yard.",
  },
  {
    q: "Do you cut bars, angles, or pipes to custom lengths?",
    a: "Yes, we offer cut-to-length service for TMT bars, round/square bars, angles, and pipes so you reduce wastage on your site.",
  },
  {
    q: "What are your yard timings and how do I get today's rate?",
    a: "We are open Monday to Saturday from 9:00 AM to 6:00 PM (closed on Sunday). Message us on WhatsApp or call +91 86867 21414 anytime during business hours for today's rate.",
  },
];

function Faq() {
  return (
    <section className="relative scroll-mt-20 pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>General questions</Eyebrow>
          <h2 className="font-display text-4xl leading-none font-extrabold uppercase sm:text-6xl">
            Frequently asked <span className="text-gold">questions.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {faqs.map((item, i) => (
            <Reveal key={item.q} delay={i * 80}>
              <article className="border-border bg-card/75 h-full rounded-3xl border p-7">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-foreground">
                  {item.q}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{item.a}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal className="mx-auto max-w-7xl" variant="zoom">
        <div className="border-primary/25 bg-card shadow-deep relative overflow-hidden rounded-[2rem] border p-9 sm:p-16">
          <div className="bg-grid absolute inset-0" aria-hidden="true" />
          <div
            className="bg-primary/25 glow-pulse absolute -top-24 -right-24 h-96 w-96 rounded-full blur-[120px]"
            aria-hidden="true"
          />
          <div className="relative grid items-end gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div>
              <Eyebrow>Get a quote</Eyebrow>
              <h2 className="font-display text-5xl leading-[0.95] font-extrabold uppercase sm:text-7xl">
                Tell us what you need. <span className="text-gold">We send the rate.</span>
              </h2>
              <p className="text-muted-foreground mt-6 max-w-xl text-lg">
                Send your list of materials and quantities on WhatsApp or email, and get today&apos;s
                price back quickly.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className={primaryButton}
                >
                  <MessageCircle className="h-4 w-4" />
                  Message on WhatsApp
                </a>
                <a href={PHONE_HREF} className={ghostButton}>
                  <Phone className="h-4 w-4" />
                  Call the yard
                </a>
              </div>
            </div>
            <ul className="space-y-3.5">
              <li>
                <a
                  href={PHONE_HREF}
                  className="border-border bg-background/60 hover:border-primary/50 flex items-center gap-4 rounded-2xl border p-4.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Phone className="text-primary h-5 w-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-[11px] font-semibold tracking-widest uppercase">
                      Phone &amp; WhatsApp
                    </p>
                    <p className="font-display text-xl font-bold tracking-wide sm:text-2xl">
                      {PHONE_DISPLAY}
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={EMAIL_HREF}
                  className="border-border bg-background/60 hover:border-primary/50 flex items-center gap-4 rounded-2xl border p-4.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Mail className="text-primary h-5 w-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-[11px] font-semibold tracking-widest uppercase">
                      Email
                    </p>
                    <p className="font-display truncate text-lg font-bold tracking-wide sm:text-xl">
                      {EMAIL}
                    </p>
                  </div>
                </a>
              </li>
              <li className="border-border bg-background/60 flex items-center gap-4 rounded-2xl border p-4.5 backdrop-blur-md">
                <Clock className="text-primary h-5 w-5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-muted-foreground text-[11px] font-semibold tracking-widest uppercase">
                    Yard Timings
                  </p>
                  <p className="font-display text-base font-bold tracking-wide sm:text-lg">
                    {TIMINGS_WEEK}
                  </p>
                  <p className="text-primary text-xs font-semibold tracking-wider uppercase">
                    {TIMINGS_SUNDAY}
                  </p>
                </div>
              </li>
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="border-border bg-background/60 hover:border-primary/50 flex items-center gap-4 rounded-2xl border p-4.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <MapPin className="text-primary h-5 w-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-[11px] font-semibold tracking-widest uppercase">
                      Visit the yard
                    </p>
                    <p className="font-display text-xl font-bold tracking-wide sm:text-2xl">
                      {ADDRESS}
                    </p>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={cn(
        "bg-gold text-primary-foreground shadow-gold fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:scale-105 sm:right-8 sm:bottom-8",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </a>
  );
}

function Index() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    name: "Khushboo Steel",
    description: DESCRIPTION,
    telephone: "+91-8686721414",
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Narol, Ahmedabad",
      addressRegion: "GJ",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
  };

  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <IntroOverlay />
      <Header />
      <ConnectingRail />
      <main>
        <Hero />
        <MarqueeBar />
        <ScrollScrub>
          <Products />
        </ScrollScrub>
        <ScrollScrub className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="gold-divider bg-gold/45 h-px w-full" aria-hidden="true" />
        </ScrollScrub>
        <ScrollScrub>
          <Buying />
        </ScrollScrub>
        <ScrollScrub>
          <Why />
        </ScrollScrub>
        <ScrollScrub>
          <Faq />
        </ScrollScrub>
        <ScrollScrub className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
          <div className="gold-divider bg-gold/45 h-px w-full" aria-hidden="true" />
        </ScrollScrub>
        <ScrollScrub>
          <Contact />
        </ScrollScrub>
      </main>
      <BackToTop />
      <footer className="border-primary/15 bg-card/30 border-t">
        <div className="text-muted-foreground mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 text-sm sm:flex-row sm:px-8">
          <Logo className="text-foreground" />
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-wider uppercase">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Khushboo Steel &bull; {ADDRESS}
          </p>
        </div>
      </footer>
    </div>
  );
}
