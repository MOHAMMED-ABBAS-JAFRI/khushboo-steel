import { LogoMark } from "./Logo";

/** Opening moment: the logo pops out of a blurred page, then fades away. CSS-only. */
export function IntroOverlay() {
  return (
    <div className="intro-overlay" aria-hidden="true">
      <div className="intro-logo">
        <LogoMark eager className="h-40 w-40 sm:h-52 sm:w-52" />
        <div className="mt-7 text-3xl font-bold tracking-[0.28em] uppercase sm:text-4xl">
          Khushboo Steel
        </div>
        <div className="text-primary mt-3 text-xs font-semibold tracking-[0.5em] uppercase">
          Retail &amp; Wholesale
        </div>
      </div>
    </div>
  );
}
