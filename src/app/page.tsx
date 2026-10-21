import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { Arrow } from "@/components/Icons";
import Ph from "@/components/Ph";
import QuoteSlider from "@/components/QuoteSlider";
import { reviews } from "@/lib/data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const doors = [
  { title: "Host a retreat", href: "/host-your-retreat", img: "home-03", alt: "Group yoga class in the shala" },
  { title: "The Reason", href: "/the-reason-retreats", img: "the-reason-retreats-40", alt: "Water blessing at a jungle spring" },
  { title: "Stay & dine", href: "/gallery", img: "gallery-82", alt: "A nourishing vegetarian bowl" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Ph src="gallery-01" alt="The Ark's open-air yoga shala set with mats" fill priority sizes="100vw" />
        <div className="container hero-in">
          <h1 data-r>A Private Retreat Sanctuary In Ubud</h1>
          <p className="lead" data-r style={{ ["--d" as string]: 1 }}>
            A tranquil space to move, rest and reconnect — held by the jungle, cared for by our Balinese family.
          </p>
          <div className="btns" data-r style={{ ["--d" as string]: 2 }}>
            <Link href="/host-your-retreat" className="btn btn-cream">
              Explore the retreat <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="container intro">
          <div className="stack">
            <h2>Rest. Retreat. Reconnect.</h2>
            <p className="muted lead">
              Daily yoga, nourishing food and quiet jungle corners — every moment at The Ark is made for your <span className="nowrap">well-being</span>.
            </p>
            <Link href="/the-reason-retreats" className="btn btn-line">
              Explore <Arrow />
            </Link>
          </div>
          <div className="doors">
            {doors.map((d, k) => (
              <Link key={d.href} href={d.href} className="door">
                {/* On phones the middle door runs full width */}
                <Ph src={d.img} alt={d.alt} fill sizes={k === 1 ? "(max-width: 600px) 100vw, (max-width: 900px) 30vw, 20vw" : "(max-width: 600px) 50vw, (max-width: 900px) 30vw, 20vw"} />
                <span>
                  {d.title} <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="curve dark">
        <Ph src="home-05" alt="The Ark team seated together by the fire pit" fill sizes="(max-width: 900px) 100vw, 58vw" />
        <div className="stack curve-text">
          <h2>People Behind Your Stay</h2>
          <p className="lead">A warm Balinese team, devoted to making every retreat feel like coming home.</p>
          <Link href="/team" className="btn btn-line">
            Meet the team <Arrow />
          </Link>
        </div>
      </section>

      <section className="pad">
        <QuoteSlider
          items={reviews}
          action={
            <Link href="/reviews" className="text-link">
              All reviews <Arrow />
            </Link>
          }
        />
      </section>

      <CtaBand title="Your Retreat Starts Here" lead="Bring your group or join a Reason Retreat — we'll take care of the rest.">
        <Link href="/host-your-retreat#inquire" className="btn btn-cream">
          Plan your retreat <Arrow />
        </Link>
        <Link href="/the-reason-retreats" className="btn btn-line">
          Join The Reason
        </Link>
      </CtaBand>
    </>
  );
}
