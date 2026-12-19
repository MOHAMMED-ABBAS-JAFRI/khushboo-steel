import logo from "@/assets/khushboo-steel-logo.png.asset.json";
import { cn } from "@/lib/utils";

/** The shop's gold KS mark. */
export function LogoMark({ className, eager }: { className?: string; eager?: boolean }) {
  return (
    <img
      src={logo.url}
      alt=""
      width={640}
      height={640}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
      className={cn("h-10 w-10 object-contain", className)}
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-bold tracking-[0.22em] uppercase">Khushboo Steel</span>
        <span className="text-muted-foreground mt-1.5 text-[0.62rem] font-medium tracking-[0.3em] uppercase">
          Narol, Ahmedabad
        </span>
      </span>
    </span>
  );
}
