import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { Arrow } from "@/components/Icons";
import InquiryForm from "@/components/InquiryForm";
import Ph from "@/components/Ph";
import QuoteSlider from "@/components/QuoteSlider";
import { hostReviews } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/host-your-retreat",
  "Host Your Retreat",
  "Full-service retreat venue in Ubud: 8 en-suite rooms, open-air shala, pool, sauna, ice bath and a Balinese culinary team.",
);

const pillars = [
  { h: "Accommodation", p: "8 en-suite rooms, sleeping 8–16.", img: "the-reason-retreats-26" },
  { h: "Wellness Spaces", p: "Shala, pool, sauna, ice bath, fire pit.", img: "host-your-retreat-14" },
  { h: "Nourishing Food", p: "Vegetarian & vegan, for every diet.", img: "gallery-86" },
  { h: "Full Support", p: "Planning calls and a daily on-site team.", img: "host-your-retreat-19" },
];

const spaces = [
  ["Yoga Shala", "host-your-retreat-05"],
  ["Pool", "gallery-09"],
  ["Sauna", "home-13"],
  ["Ice Bath", "gallery-58"],
  ["Fire Pit", "gallery-30"],
  ["Spa Cabana", "gallery-07"],
];

export default function Host() {
  return (
    <>
      <section className="hero">
        <Ph src="host-your-retreat-05" alt="The open-air yoga shala set for a circle" fill priority sizes="100vw" />
        <div className="container hero-in">
          <h1 data-r>Host Your Retreat At The Ark</h1>
          <p className="lead" data-r style={{ ["--d" as string]: 1 }}>
            You focus on the work. We take care of everything else.
          </p>
          <div className="btns" data-r style={{ ["--d" as string]: 2 }}>
            <a href="#inquire" className="btn btn-cream">
              Send an inquiry <Arrow />
            </a>
            <a href="#spaces" className="btn btn-line">
              The spaces
            </a>
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="container">
          <div className="row-head">
            <h2>All Your Group Needs</h2>
            <p className="muted">A full-service venue in the jungle of Penestanan, ten minutes from central Ubud.</p>
          </div>
          <div className="arch-cols">
            {pillars.map((x) => (
              <article key={x.h} className="zoom">
                <Ph src={x.img} alt={x.h} fill sizes="(max-width: 1100px) 50vw, 25vw" />
                <h3>{x.h}</h3>
                <p className="muted">{x.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="spaces" className="tiles" aria-label="The spaces">
        {spaces.map(([n, s]) => (
          <figure key={n} className="zoom">
            <Ph src={s} alt={n} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />
            <figcaption>{n}</figcaption>
          </figure>
        ))}
      </section>

      <section className="pad">
        <QuoteSlider items={hostReviews} />
      </section>

      <section className="pad sand">
        <div className="container overlap">
          <div className="stack">
            <h2>The Cherries On Top</h2>
            <ul className="list" style={{ width: "100%" }}>
              <li>Chakra-themed rooms with crystal energy</li>
              <li>On-site spa & healing treatments</li>
              <li>Excursions & transport on request</li>
              <li>Your guests become our family</li>
            </ul>
          </div>
          <div className="overlap-pics">
            <Ph src="host-your-retreat-13" alt="Flower bath ceremony" fill sizes="(max-width: 900px) 60vw, 34vw" />
            <span className="ring" />
            <Ph src="host-your-retreat-12" alt="Guests in the pool" fill sizes="(max-width: 900px) 46vw, 26vw" />
          </div>
        </div>
      </section>

      <section className="pad" id="inquire">
        <div className="container inquire">
          <Ph src="host-your-retreat-20" alt="Retreat group in the pool" fill sizes="(max-width: 900px) 100vw, 40vw" />
          <div className="stack">
            <h2>Ready To Book Your Retreat?</h2>
            <p className="lead muted">Tell us about your group — we reply within a day.</p>
            <InquiryForm />
          </div>
        </div>
      </section>

      <CtaBand title="Still Deciding?" lead="See which weeks are open, or meet the people who'll host your group.">
        <Link href="/calendar" className="btn btn-cream">
          Check the calendar <Arrow />
        </Link>
        <Link href="/team" className="btn btn-line">
          Meet the team
        </Link>
      </CtaBand>
    </>
  );
}
