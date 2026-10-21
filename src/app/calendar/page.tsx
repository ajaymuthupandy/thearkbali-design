import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { Arrow } from "@/components/Icons";
import Ph from "@/components/Ph";
import { dateRange, events, upcoming, type CalEvent } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/calendar", "Calendar", "Upcoming retreats and events at The Ark Ubud Bali.");

/** Rebuild daily so finished retreats drop off on their own */
export const revalidate = 86400;

const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", o);

export default function Calendar() {
  const groups = upcoming(events).reduce<Record<string, CalEvent[]>>((acc, e) => {
    const k = fmt(e.start, { month: "long", year: "numeric" });
    (acc[k] ||= []).push(e);
    return acc;
  }, {});

  return (
    <>
      <section className="hero hero-sm">
        <Ph src="calendar-00" alt="Guests celebrating at The Reason Retreat" fill priority pos="center 35%" sizes="100vw" />
        <div className="container hero-in">
          <h1 data-r>Calendar Of Events</h1>
          <p className="lead" data-r style={{ ["--d" as string]: 1 }}>
            Private retreats book the whole Ark. Dates marked Book are open to everyone.
          </p>
          <div className="btns" data-r style={{ ["--d" as string]: 2 }}>
            <Link href="/the-reason-retreats" className="btn btn-cream">
              Join The Reason <Arrow />
            </Link>
            <Link href="/host-your-retreat#inquire" className="btn btn-line">
              Check your dates
            </Link>
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="container cal">
          {Object.entries(groups).map(([month, list]) => (
            <div key={month} className="cal-month">
              <h2>{month}</h2>
              <ul>
                {list.map((e) => (
                  <li key={e.start + e.title} className={e.reason ? "is-open" : undefined}>
                    <time dateTime={e.start}>
                      <b>{fmt(e.start, { day: "numeric" })}</b>
                      <span>{fmt(e.start, { weekday: "short" })}</span>
                    </time>
                    <div>
                      <strong>{e.title}</strong>
                      <span>{dateRange(e.start, e.end)}</span>
                    </div>
                    {e.reason ? (
                      <Link href="/the-reason-retreats#dates" className="tag tag-on">
                        Book
                      </Link>
                    ) : (
                      <span className="tag">Private</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title="Want The Ark For Your Group?" lead="Tell us your dates — we'll hold them while we plan together.">
        <Link href="/host-your-retreat#inquire" className="btn btn-cream">
          Check your dates <Arrow />
        </Link>
        <Link href="/the-reason-retreats" className="btn btn-line">
          Join The Reason
        </Link>
      </CtaBand>
    </>
  );
}
