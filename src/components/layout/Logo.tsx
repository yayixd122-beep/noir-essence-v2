import { cn } from "@/lib/format";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span className="font-display text-[1.2rem] font-normal tracking-[0.14em] sm:text-[1.55rem] sm:tracking-[0.18em] md:text-[1.75rem]">
        NOIR<span className="mx-[0.28em] inline-block h-[0.32em] w-[0.32em] translate-y-[-0.18em] rotate-45 border border-current align-middle" aria-hidden />ESSENCE
      </span>
      <span className="mt-1 text-[8.5px] tracking-[0.55em] opacity-70">MAISON · LIMA</span>
    </span>
  );
}
