import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label="Pact Paradox home">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-ink shadow-brand transition-transform duration-300 group-hover:scale-105">
        <Image src="/favicon.png" alt="Pact Paradox logo" width={44} height={44} className="h-7 w-7 object-contain" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.05rem] font-bold tracking-tight", tone === "light" ? "text-white" : "text-foreground")}>
          Pact Paradox
        </span>
        <span className={cn("mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em]", tone === "light" ? "text-white/50" : "text-muted-foreground")}>
          Digital Growth
        </span>
      </span>
    </Link>
  );
}
