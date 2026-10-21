"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { roomSlug, rooms } from "@/lib/data";

export default function RoomExplorer() {
  const [r, setR] = useState(0);
  const [p, setP] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const room = rooms[r];

  // Links like /gallery?room=jade#rooms open on that room
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("room");
    const k = rooms.findIndex((x) => roomSlug(x.name) === want);
    if (k > 0) setR(k);
  }, []);

  const pick = (k: number, focus = false) => {
    setR(k);
    setP(0);
    if (focus) tabs.current[k]?.focus();
  };

  // Arrow keys / Home / End move between tabs, as screen-reader users expect
  const onKey = (e: React.KeyboardEvent) => {
    const n = rooms.length;
    const to = { ArrowRight: r + 1, ArrowDown: r + 1, ArrowLeft: r - 1, ArrowUp: r - 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick((to + n) % n, true);
  };

  return (
    <div style={{ ["--tone" as string]: room.tone }}>
      <div className="rx-tabs" role="tablist" aria-label="Guest rooms" onKeyDown={onKey}>
        {rooms.map((x, k) => (
          <button
            key={x.name}
            ref={(el) => {
              tabs.current[k] = el;
            }}
            id={`rx-tab-${k}`}
            role="tab"
            aria-selected={k === r}
            aria-controls="rx-panel"
            tabIndex={k === r ? 0 : -1}
            className={k === r ? "on" : undefined}
            style={{ ["--c" as string]: x.tone }}
            onClick={() => pick(k)}
          >
            <i />
            {x.name}
          </button>
        ))}
      </div>

      <div className="rx-stage" id="rx-panel" role="tabpanel" aria-labelledby={`rx-tab-${r}`}>
        <div className="rx-main">
          <Image key={room.images[p]} src={`/img/${room.images[p]}.webp`} alt={`${room.name} room`} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: "cover" }} />
        </div>
        <div className="rx-info">
          <h3>{room.name}</h3>
          <p className="muted">
            {room.type} · {room.feature}. Private en-suite, single or shared.
          </p>
          <div className="rx-thumbs">
            {room.images.map((im, k) => (
              <button key={im} className={k === p ? "on" : undefined} onClick={() => setP(k)} aria-label={`${room.name} photo ${k + 1}`} aria-pressed={k === p}>
                <Image src={`/img/${im}.webp`} alt="" fill sizes="140px" style={{ objectFit: "cover" }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
