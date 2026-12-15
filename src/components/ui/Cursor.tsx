"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/** A quiet ink-ring cursor for fine pointers; grows with a label over products. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;
    const el = ref.current;
    if (!el) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      if (!el.dataset.on) {
        el.dataset.on = "1";
        setEnabled(true);
      }
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setLabel(t ? t.dataset.cursor ?? null : null);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden md:block"
      style={{ opacity: enabled ? 1 : 0, transition: "opacity .4s", mixBlendMode: label ? "normal" : "difference" }}
    >
      <div
        className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory text-[9px] tracking-[0.25em] text-noir uppercase transition-[width,height] duration-500 ease-[var(--ease-lux)]`}
        style={{ width: label ? 76 : 8, height: label ? 76 : 8 }}
      >
        <span style={{ opacity: label ? 1 : 0, transition: "opacity .3s" }}>{label}</span>
      </div>
    </div>
  );
}
