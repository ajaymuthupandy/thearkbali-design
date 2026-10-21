import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { Arrow, CareHeart, Meditate, Moon, Temple } from "@/components/Icons";
import Ph from "@/components/Ph";
import { contact, NB, reasonDates, reasonReviews, roomSlug, rooms } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/the-reason-retreats",
  "The Reason Retreats",
  "All-inclusive 7-day boutique wellness retreats in Ubud, Bali. Less doing, more being.",
);

/** Rebuild daily so past retreat dates drop off on their own */
export const revalidate = 86400;

const included = [
  { Icon: Moon, h: "7 Nights", p: "Crystal room, all meals & drinks" },
  { Icon: Meditate, h: "Daily Yoga", p: "Slow flow, yin & yoga nidra" },
  { Icon: Temple, h: "Culture", p: "Temples, waterfalls & ceremonies" },
  { Icon: CareHeart, h: "Cared For", p: "Airport transfers & a massage" },
];

const journey = [
  { t: "Water blessing at Mengening Temple", img: "the-reason-retreats-40" },
  { t: "Tegallalang rice paddies", img: "the-reason-retreats-07" },
  { t: "Agni Hotra fire ceremony", img: "the-reason-retreats-38" },
  { t: "Zip-line through the jungle", img: "the-reason-retreats-05" },
  { t: "Canang sari offerings", img: "the-reason-retreats-46" },
  { t: "Mala bead workshop", img: "the-reason-retreats-47" },
  { t: "Breathwork & meditation", img: "the-reason-retreats-10" },
  { t: "Firepit circle & cacao", img: "the-reason-retreats-03" },
];

const price = [
  { room: "Deluxe Room", note: "7 rooms · private en-suite", single: ["34.2M", "39.6M"], shared: ["43.2M", "54M"] },
  { room: "Deluxe Suite", note: "1 suite · terrace & kitchenette", single: ["45M", "50.4M"], shared: ["54M", "64.8M"] },
];

export default function Reason() {
  const dates = reasonDates();
  const next = dates[0];
  const years = [...new Set(dates.map((d) => d.year))];
  return (
    <>
      <section className="hero">
        <Ph src="the-reason-retreats-09" alt="Sunrise over the rice terraces near Ubud" fill priority sizes="100vw" />
        <div className="container hero-in">
          <h1 data-r>The Reason Retreats</h1>
          <p className="lead" data-r style={{ ["--d" as string]: 1 }}>
            Less doing, more being. Seven all-inclusive days in Ubud{next && `, next from ${next.range}${NB}${next.year}`}.
          </p>
          <div className="btns" data-r style={{ ["--d" as string]: 2 }}>
            <a href="#dates" className="btn btn-cream">
              Dates & pricing <Arrow />
            </a>
            <a href={contact.whatsappLink} className="btn btn-line" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="container arches">
          <div className="arch-trio">
            <Ph src="the-reason-retreats-12" alt="Guests relaxing by the pool" fill sizes="(max-width: 900px) 30vw, 14vw" />
            <Ph src="the-reason-retreats-00" alt="Laughter in the shala" fill sizes="(max-width: 900px) 30vw, 14vw" />
            <Ph src="the-reason-retreats-06" alt="The zip-line crew" fill sizes="(max-width: 900px) 30vw, 14vw" />
          </div>
          <div className="stack">
            <h2>What&rsquo;s Your Reason?</h2>
            <p className="lead muted">Space to play, rest, feel and heal — a gentle week guided by our Balinese team.</p>
            <p className="sign">Whatever your reason, you are welcome.</p>
            <div className="btns">
              <a href="#dates" className="btn btn-forest">
                Dates & pricing <Arrow />
              </a>
              <a href={contact.whatsappLink} className="btn btn-line" target="_blank" rel="noreferrer">
                Ask us anything
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pad dark">
        <div className="container pillars">
          {included.map(({ Icon, h, p }) => (
            <div key={h}>
              <span className="ico-ring">
                <Icon />
              </span>
              <h3>{h}</h3>
              <p className="muted">{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pad">
        <div className="container row-head">
          <h2>7 Days Of Heaven</h2>
          <a href="/img/the-reason-retreats-39.webp" target="_blank" rel="noopener" className="text-link">
            Sample schedule <Arrow />
          </a>
        </div>
        {/* Focusable so keyboard users can scroll it with the arrow keys */}
        <div className="rail" tabIndex={0} role="region" aria-label="Moments from the week">
          {journey.map((j) => (
            <figure key={j.t} className="zoom">
              <Ph src={j.img} alt={j.t} fill sizes="(max-width: 600px) 72vw, 22vw" />
              <figcaption>{j.t}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="pad sand" id="dates">
        <div className="container dates">
          <div className="stack">
            <h2>{years.map((y, k) => (k ? y.slice(2) : y)).join(" / ")} Dates</h2>
            <ul className="date-list" style={{ width: "100%" }}>
              {dates.map((d) => (
                <li key={d.range + d.year}>
                  <strong>{d.range}</strong>
                  <span>{d.year}</span>
                  {d.next && <em>Next</em>}
                </li>
              ))}
            </ul>
          </div>
          <div className="stack">
            <h2>Pricing</h2>
            <table className="price-table">
              <thead>
                <tr>
                  <th scope="col">Room</th>
                  <th scope="col">Single</th>
                  <th scope="col">Shared</th>
                </tr>
              </thead>
              <tbody>
                {price.map((p) => (
                  <tr key={p.room}>
                    <th scope="row">
                      {p.room}
                      <small>{p.note}</small>
                    </th>
                    <td>
                      <b>
                        <span className="sr-only">Early-bird </span>
                        {p.single[0]}
                      </b>
                      <s>
                        <span className="sr-only">Regular </span>
                        {p.single[1]}
                      </s>
                    </td>
                    <td>
                      <b>
                        <span className="sr-only">Early-bird </span>
                        {p.shared[0]}
                      </b>
                      <s>
                        <span className="sr-only">Regular </span>
                        {p.shared[1]}
                      </s>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="price-note">IDR per room. Early-bird price first, regular price below.</p>
            <div className="btns">
              <a href={`mailto:${contact.email}?subject=${encodeURIComponent("Booking The Reason Retreat")}`} className="btn btn-forest">
                Book now <Arrow />
              </a>
              <a href={contact.whatsappLink} target="_blank" rel="noreferrer" className="btn btn-line">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="rooms-row" aria-label="Crystal rooms">
        {rooms.map((r) => (
          <Link key={r.name} href={`/gallery?room=${roomSlug(r.name)}#rooms`} style={{ ["--c" as string]: r.tone }}>
            <Ph src={r.images[0]} alt={`${r.name} room`} fill sizes="(max-width: 600px) 50vw, (max-width: 1100px) 25vw, 13vw" />
            <span>{r.name}</span>
          </Link>
        ))}
      </section>

      <section className="pad">
        <div className="container">
          <h2 className="row-head">
            In Their Words
          </h2>
          <div className="quote-grid">
            {reasonReviews.map((r) => (
              <figure key={r.name}>
                <blockquote>“{r.quote}”</blockquote>
                <figcaption>
                  {r.name} · {r.when}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready For The Reason?" lead="Rice paddies, jungle, temples and waterfalls — all within an hour of The Ark.">
        <a href="#dates" className="btn btn-cream">
          Book now <Arrow />
        </a>
        <a href={`mailto:${contact.email}`} className="btn btn-line">
          Ask a question
        </a>
      </CtaBand>
    </>
  );
}
