import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import CtaBand from "@/components/CtaBand";
import Ph from "@/components/Ph";
import { team } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/team", "Team", "Meet the Balinese team who look after every guest at The Ark Ubud Bali.");

export default function Team() {
  const [lead, ...rest] = team;
  return (
    <>
      <section className="split-hero dark shade">
        <div className="stack">
          <h1 data-r>
            The Ark <span className="gold">Team</span>
          </h1>
          <p className="lead" data-r style={{ ["--d" as string]: 1 }}>
            Your Balinese family in Ubud — cooks, carers, hosts and helpers.
          </p>
        </div>
        <Ph src="team-00" alt="The Ark team together in the garden" fill priority pos="center 40%" sizes="(max-width: 900px) 100vw, 58vw" />
      </section>

      <section className="pad">
        <div className="container feature">
          <Ph src={lead.img} alt={lead.name} fill pos="center 20%" sizes="(max-width: 900px) 90vw, 32vw" />
          <div className="stack">
            <h2>
              {lead.name} <span className="gold">· {lead.role}</span>
            </h2>
            <blockquote>{lead.line}</blockquote>
            {/* Each question sits with its own answer, so screen readers pair them */}
            <dl className="facts">
              <div>
                <dt>Favourite spot</dt>
                <dd>The pool</dd>
              </div>
              <div>
                <dt>Favourite escape</dt>
                <dd>Kebun Raya Bedugul</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="pad sand">
        <div className="container">
          <div className="row-head">
            <h2>The Family</h2>
            <p className="muted">The people who make every stay feel like home.</p>
          </div>
          <div className="people">
            {rest.map((m) => (
              <figure key={m.name}>
                <Ph src={m.img} alt={m.name} fill pos="center 20%" sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 20vw" />
                <h3>{m.name}</h3>
                <span className="label">{m.role}</span>
                <p>{m.line}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Come Meet The Family" lead="Host your own retreat or join ours — the team will be waiting.">
        <Link href="/host-your-retreat" className="btn btn-cream">
          Host a retreat <Arrow />
        </Link>
        <Link href="/the-reason-retreats" className="btn btn-line">
          Join The Reason
        </Link>
      </CtaBand>
    </>
  );
}
