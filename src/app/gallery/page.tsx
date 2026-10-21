import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import CtaBand from "@/components/CtaBand";
import Ph from "@/components/Ph";
import RoomExplorer from "@/components/RoomExplorer";

import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/gallery", "Gallery", "Rooms, spaces, events and food at The Ark Ubud Bali.");

const spaces = [
  ["Yoga Shala", "gallery-03"],
  ["Pool", "gallery-08"],
  ["Spa Cabana", "gallery-07"],
  ["Living Room", "gallery-21"],
  ["Jungle Garden", "gallery-12"],
  ["Dining", "gallery-27"],
  ["Outdoor Bath", "gallery-05"],
  ["Day Bed", "gallery-16"],
];

const events = [
  ["gallery-56", "A retreat group gathered in the yoga shala"],
  ["gallery-61", "A meditation circle in the shala"],
  ["gallery-63", "A flower mandala set with cacao cups"],
  ["gallery-72", "A yoga class in the living room"],
  ["gallery-60", "Guests relaxing in the pool"],
  ["gallery-74", "A sharing circle in the shala at dusk"],
  ["gallery-64", "A Balinese ceremony with offerings and candles"],
  ["gallery-67", "A sound-healing session with singing bowls"],
  ["gallery-59", "A guest smiling during a heart meditation"],
  ["gallery-65", "Assisted stretching on the shala floor"],
  ["gallery-69", "A retreat group in prayer pose in the shala"],
  ["host-your-retreat-20", "Guests holding hands in a circle in the pool"],
];

const food = [
  ["gallery-76", "A Balinese feast laid out on flower petals"],
  ["gallery-80", "A long table of shared vegetarian dishes"],
  ["gallery-82", "A vegetarian bowl with beetroot hummus and greens"],
  ["gallery-79", "Fresh young coconuts with straws"],
  ["gallery-77", "Dragon fruit and pandan crêpes on a bed of petals"],
  ["gallery-86", "Tofu curry with red rice and greens"],
  ["gallery-87", "A plate of grilled vegetables held up among the palms"],
  ["gallery-84", "Cucumber rolls topped with diced fruit"],
  ["gallery-89", "A tumpeng rice-cone platter decorated with flowers"],
];

export default function Gallery() {
  return (
    <>
      <section className="hero hero-sm">
        <Ph src="gallery-31" alt="Lounge and fire pit in the garden" fill priority sizes="100vw" />
        <div className="container hero-in">
          <h1 data-r>Inside The Ark</h1>
          <p className="lead" data-r style={{ ["--d" as string]: 1 }}>
            Eight crystal rooms, an open-air shala, a jungle pool and places to gather.
          </p>
        </div>
      </section>

      <section className="food">
        <div className="stack food-text">
          <h2>Food Is An Art Form</h2>
          <p className="lead muted">Fresh, local and made daily by our in-house chef.</p>
          <ul className="list" style={{ width: "100%" }}>
            <li>Fully vegetarian, vegan on request</li>
            <li>Gluten & dairy free options</li>
            <li>Breakfast, lunch & dinner</li>
          </ul>
        </div>
        <div className="food-grid">
          {food.map(([s, alt]) => (
            <Ph key={s} src={s} alt={alt} fill sizes="(max-width: 900px) 33vw, 20vw" />
          ))}
        </div>
      </section>

      <section className="mosaic" aria-label="Spaces">
        {spaces.map(([n, s], k) => (
          <figure key={n} className="zoom">
            {/* The first and sixth tiles span two columns */}
            <Ph src={s} alt={n} fill sizes={k === 0 || k === 5 ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"} />
            <figcaption>{n}</figcaption>
          </figure>
        ))}
      </section>

      <section className="pad dark">
        <div className="container row-head">
          <h2>Events At The Ark</h2>
          <p className="muted">Retreats, workshops and one-day gatherings.</p>
        </div>
        <div className="grid-4">
          {events.map(([s, alt]) => (
            <Ph key={s} src={s} alt={alt} fill sizes="(max-width: 900px) 33vw, 25vw" />
          ))}
        </div>
      </section>

      <section id="rooms" className="pad">
        <div className="container">
          <div className="row-head">
            <h2>Guest Rooms</h2>
            <p className="muted">Each room holds the energy of its crystal.</p>
          </div>
          <RoomExplorer />
        </div>
      </section>

      <CtaBand title="See It For Yourself" lead="Photos only go so far. Come feel the jungle, the shala and the food in person.">
        <Link href="/host-your-retreat#inquire" className="btn btn-cream">
          Enquire now <Arrow />
        </Link>
        <Link href="/the-reason-retreats" className="btn btn-line">
          Join The Reason
        </Link>
      </CtaBand>
    </>
  );
}
