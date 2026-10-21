import Image from "next/image";
import Link from "next/link";
import { Arrow, Facebook, Insta, Mail, Pin, Whatsapp, Youtube } from "@/components/Icons";
import { contact, nav } from "@/lib/data";

/** Every page closes on the green CtaBand, and the footer follows it directly. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <span className="footer-leaf" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="The Ark Ubud Bali — home">
            <Image src="/logo-tall.png" alt="The Ark Ubud Bali" width={332} height={393} />
          </Link>
          <p>A private wellness retreat to move, rest and reconnect, in the heart of Ubud.</p>
          <div className="socials">
            <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Insta />
            </a>
            <a href={contact.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <Facebook />
            </a>
            <a href={contact.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
              <Youtube />
            </a>
          </div>
        </div>

        <span className="footer-rule" />

        <nav className="footer-links" aria-label="Footer">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.short}
            </Link>
          ))}
        </nav>

        <span className="footer-rule" />

        <address className="footer-contact">
          <a href={contact.google} target="_blank" rel="noreferrer">
            <Pin />
            <span>
              Penestanan, Ubud
              <br />
              Bali, Indonesia
            </span>
          </a>
          <a href={`mailto:${contact.email}`}>
            <Mail />
            <span>{contact.email}</span>
          </a>
          <a href={contact.whatsappLink} target="_blank" rel="noreferrer">
            <Whatsapp />
            <span>{contact.whatsapp}</span>
          </a>
        </address>

        <span className="footer-rule" />

        <div className="footer-cta">
          <p>Ready to join us?</p>
          <Link href="/host-your-retreat#inquire" className="btn btn-line">
            Enquire Now <Arrow />
          </Link>
        </div>
      </div>

      <div className="container footer-base">
        <span>© {new Date().getFullYear()} The Ark Ubud Bali. All rights reserved.</span>
        <span>Rest · Retreat · Reconnect</span>
      </div>
    </footer>
  );
}
