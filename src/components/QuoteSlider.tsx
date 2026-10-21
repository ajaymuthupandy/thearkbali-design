"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Arrow } from "@/components/Icons";
import type { Review } from "@/lib/data";

/** Quote band: gold mark, rotating quote, arrows and a dot per review. */
export default function QuoteSlider({ items, action }: { items: Review[]; action?: React.ReactNode }) {
  const [i, setI] = useState(0);
  // Rotation stops while the pointer or keyboard focus is on the band, and never runs for reduced-motion users
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(false);
  const go = (d: number) => setI((p) => (p + d + items.length) % items.length);

  useEffect(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    if (held || still) return;
    const t = setInterval(() => setI((p) => (p + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [i, items.length, held, still]);

  return (
    <div
      className="container quote-band"
      role="region"
      aria-roledescription="carousel"
      aria-label="Guest reviews"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <span className="qmark" aria-hidden>
        “
      </span>
      <div className="qslider">
        {/* Announce the new quote only when the visitor changed it, not on every automatic turn */}
        <div className="qslider-track" aria-live={held ? "polite" : "off"}>
          {items.map((r, k) => (
            <blockquote key={r.name} className={`qslide${k === i ? " on" : ""}`} aria-hidden={k !== i}>
              <p>{r.quote}</p>
              <footer>
                {r.name}
                {r.when && ` · ${r.when}`}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
      <div className="qctrl">
        <div className="qnav">
          <button onClick={() => go(-1)} aria-label="Previous review">
            <ArrowLeft />
          </button>
          <span className="qdots">
            {items.map((r, k) => (
              <button key={r.name} className={k === i ? "on" : undefined} onClick={() => setI(k)} aria-label={`Show review from ${r.name}`} aria-current={k === i} />
            ))}
          </span>
          <button onClick={() => go(1)} aria-label="Next review">
            <Arrow />
          </button>
        </div>
        {action}
      </div>
    </div>
  );
}
