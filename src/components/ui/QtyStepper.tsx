"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/format";

export function QtyStepper({
  value,
  onChange,
  label,
  className,
  min = 0,
}: {
  value: number;
  onChange: (v: number) => void;
  label: string;
  className?: string;
  min?: number;
}) {
  return (
    <div className={cn("inline-flex h-9 items-center border border-current/20", className)} role="group" aria-label={`Cantidad de ${label}`}>
      <button type="button" className="grid h-full w-9 place-items-center disabled:opacity-30" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Reducir cantidad">
        <Minus size={12} strokeWidth={1.5} />
      </button>
      <span className="w-7 text-center text-[13px] tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className="grid h-full w-9 place-items-center disabled:opacity-30" onClick={() => onChange(value + 1)} disabled={value >= 10} aria-label="Aumentar cantidad">
        <Plus size={12} strokeWidth={1.5} />
      </button>
    </div>
  );
}
