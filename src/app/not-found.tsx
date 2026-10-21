import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { Arrow } from "@/components/Icons";
import Ph from "@/components/Ph";

/** Unknown URLs get the same opening and ending as every other page, not Next's bare default */
export default function NotFound() {
  return (
    <>
      <section className="hero hero-sm">
        <Ph src="gallery-31" alt="Lounge and fire pit in the garden" fill priority sizes="100vw" />
        <div className="container hero-in">
          <h1 data-r>Page Not Found</h1>
          <p className="lead" data-r style={{ ["--d" as string]: 1 }}>
            This path leads nowhere — but the jungle is just a step away.
          </p>
          <div className="btns" data-r style={{ ["--d" as string]: 2 }}>
            <Link href="/" className="btn btn-cream">
              Back to home <Arrow />
            </Link>
            <Link href="/gallery" className="btn btn-line">
              See the gallery
            </Link>
          </div>
        </div>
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
