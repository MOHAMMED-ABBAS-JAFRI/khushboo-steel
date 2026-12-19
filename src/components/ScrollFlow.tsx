import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Wraps a section and continuously updates:
 * - `--p` (0 -> 1 as the section enters the viewport)
 * - `--exit` (0 -> 1 as the section scrolls up and out of the viewport)
 * so sections smoothly blur, scale, and fade in/out in real time while scrolling.
 */
export function ScrollScrub({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.style.setProperty("--p", "1");
      el.style.setProperty("--exit", "0");
      return;
    }

    let raf = 0;
    let curP = 1;
    let curExit = 0;
    let tgtP = 1;
    let tgtExit = 0;

    const computeTargets = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Gentle enter: 0 when top is at 98% of viewport, 1 when top reaches 45%
      const enterRaw = (vh * 0.98 - rect.top) / (vh * 0.53);
      tgtP = Math.min(1, Math.max(0, enterRaw));

      // Gentle exit: starts only when bottom passes 25% of viewport
      const exitRaw = (vh * 0.25 - rect.bottom) / (vh * 0.45);
      tgtExit = Math.min(1, Math.max(0, exitRaw));
    };

    const tick = () => {
      curP += (tgtP - curP) * 0.16;
      curExit += (tgtExit - curExit) * 0.16;

      el.style.setProperty("--p", curP.toFixed(4));
      el.style.setProperty("--exit", curExit.toFixed(4));

      if (Math.abs(tgtP - curP) > 0.002 || Math.abs(tgtExit - curExit) > 0.002) {
        raf = requestAnimationFrame(tick);
      } else {
        curP = tgtP;
        curExit = tgtExit;
        el.style.setProperty("--p", curP.toFixed(4));
        el.style.setProperty("--exit", curExit.toFixed(4));
        raf = 0;
      }
    };

    const onScroll = () => {
      computeTargets();
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    computeTargets();
    curP = tgtP;
    curExit = tgtExit;
    el.style.setProperty("--p", curP.toFixed(4));
    el.style.setProperty("--exit", curExit.toFixed(4));

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={cn("scroll-scrub", className)}>
      {children}
    </div>
  );
}

const sections = [
  { id: "top", label: "Intro" },
  { id: "products", label: "Materials" },
  { id: "buying", label: "Retail & Wholesale" },
  { id: "why", label: "Why Us" },
  { id: "contact", label: "Quote" },
];

/**
 * Fixed vertical golden connecting spine that tracks scroll progress
 * and lights up section nodes as the user flows down the page.
 */
export function ConnectingRail() {
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setProgress(pct);

      const mid = window.innerHeight * 0.42;
      let current = 0;
      sections.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= mid) {
          current = idx;
        }
      });
      setActiveIdx(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <aside
      aria-label="Page section progress"
      className="pointer-events-none fixed top-1/2 left-3 z-30 hidden -translate-y-1/2 md:flex xl:left-5"
    >
      <div className="relative flex flex-col items-center gap-7 py-2">
        {/* Background track */}
        <div className="bg-border/60 absolute top-2 bottom-2 left-1/2 w-px -translate-x-1/2" />
        {/* Active golden flow beam */}
        <div
          className="bg-gold absolute top-2 left-1/2 w-[2px] -translate-x-1/2 rounded-full shadow-[0_0_12px_oklch(0.84_0.13_85/75%)] transition-[height] duration-100 ease-out"
          style={{ height: `calc((100% - 16px) * ${progress})` }}
        />

        {sections.map((sec, idx) => {
          const reached = idx <= activeIdx;
          const isCurrent = idx === activeIdx;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${sec.label}`}
              className="group pointer-events-auto relative flex items-center"
            >
              <span
                className={cn(
                  "relative z-10 block h-2.5 w-2.5 rotate-45 border transition-all duration-300",
                  isCurrent
                    ? "border-primary-glow bg-gold scale-125 shadow-[0_0_12px_oklch(0.85_0.13_85/90%)]"
                    : reached
                      ? "border-primary bg-primary/70"
                      : "border-border bg-background group-hover:border-primary/70",
                )}
              />
              <span
                className={cn(
                  "border-primary/25 bg-background/90 text-foreground pointer-events-none absolute left-6 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.2em] whitespace-nowrap uppercase backdrop-blur-md transition-all duration-300",
                  isCurrent
                    ? "text-primary translate-x-0 opacity-100"
                    : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                )}
              >
                {sec.label}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
