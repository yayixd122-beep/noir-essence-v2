"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div>
      <p className="eyebrow text-brass">Carta nocturna</p>
      <h2 className="display mt-5 max-w-xl text-5xl md:text-7xl">
        Historias que se leen <em className="font-light">con la piel.</em>
      </h2>
      {sent ? (
        <p className="mt-10 max-w-md font-display text-2xl text-ivory/80" role="status">
          Gracias. La próxima carta llegará cuando caiga la noche.
        </p>
      ) : (
        <form
          className="mt-10 flex max-w-md items-center border-b border-ivory/30 focus-within:border-ivory"
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) setSent(true);
          }}
        >
          <label htmlFor="nl-email" className="sr-only">
            Correo electrónico
          </label>
          <input
            id="nl-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu correo electrónico"
            className="w-full bg-transparent py-4 text-[15px] placeholder:text-ivory/40 focus:outline-none"
          />
          <button type="submit" className="p-2 disabled:opacity-30" disabled={!valid} aria-label="Suscribirme">
            <ArrowRight size={20} strokeWidth={1.25} />
          </button>
        </form>
      )}
      <p className="mt-4 text-[11px] text-ivory/40">Demostración: no se almacena ni envía ningún dato.</p>
    </div>
  );
}
