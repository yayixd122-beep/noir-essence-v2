"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { useUI } from "@/lib/store";

export function Toast() {
  const toast = useUI((s) => s.toast);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => useUI.setState({ toast: null }), 2800);
    return () => clearTimeout(t);
  }, [toast]);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="flex items-center gap-3 bg-noir px-6 py-3.5 text-[12px] tracking-[0.12em] text-ivory uppercase"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="h-1.5 w-1.5 rotate-45 bg-brass" />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
