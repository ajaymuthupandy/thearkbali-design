import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Image from "next/image";
import { Arrow } from "@/components/Icons";
import Ph from "@/components/Ph";
import { contact, hostReviews, reasonReviews, reviews } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/reviews", "Reviews", "What guests and retreat hosts say about The Ark Ubud Bali.");

export default function Reviews() {
  const all = [...reviews, ...reasonReviews, ...hostReviews];
  return (
    <>
      <section className="curve curve-rev curve-top dark shade">
        <Ph src="reviews-01" alt="A retreat group gathered at The Ark" fill priority sizes="(max-width: 900px) 100vw, 58vw" />
        <div className="stack curve-text">
          <strong className="score" data-r>
            4.9<span className="sr-only"> out of 5 on Tripadvisor</span>
          </strong>
          <h1 data-r style={{ ["--d" as string]: 1 }}>
            What Guests Are Saying
          </h1>
          <Image
            className="badge"
            src="/img/home-00.webp"
            alt="Tripadvisor Travellers' Choice 2024 and 2025 — rated 4.9 from 98 reviews, #7 of 174 small hotels in Ubud"
            width={628}
            height={148}
            data-r
          />
          <div className="review-links" data-r style={{ ["--d" as string]: 2 }}>
            <a href={contact.tripadvisor} target="_blank" rel="noreferrer" className="btn btn-cream">
              Tripadvisor <Arrow />
            </a>
            <a href={contact.google} target="_blank" rel="noreferrer" className="btn btn-line">
              Google <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="pad" aria-labelledby="all-reviews">
        <h2 id="all-reviews" className="sr-only">
          All reviews
        </h2>
        <div className="container wall">
          {all.map((r) => (
            <figure key={r.name}>
              <blockquote>{r.quote}</blockquote>
              <figcaption>
                {r.name}
                {r.when && ` · ${r.when}`}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>


      <CtaBand title="Write Your Own Story" lead="Join a Reason Retreat or bring your group — the next review could be yours.">
        <Link href="/the-reason-retreats#dates" className="btn btn-cream">
          Book a retreat <Arrow />
        </Link>
        <Link href="/host-your-retreat#inquire" className="btn btn-line">
          Host your group
        </Link>
      </CtaBand>
    </>
  );
}
