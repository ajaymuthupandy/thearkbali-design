"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/Icons";
import { contact, nav } from "@/lib/data";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    // Move focus into the open menu (once its fade-in has made it visible), close it on Escape and keep Tab cycling inside it
    const t = setTimeout(() => menu.current?.querySelector("a")?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !menu.current) return;
      const items = [...menu.current.querySelectorAll<HTMLElement>("a"), burger.current!];
      const at = items.indexOf(document.activeElement as HTMLElement);
      const to = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : at === items.length - 1 ? 0 : at + 1;
      e.preventDefault();
      items[to].focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container header-row">
        <Link href="/" className="brand" aria-label="The Ark Ubud Bali — home">
          <Image src="/logo.png" alt="The Ark Ubud Bali" width={917} height={314} priority />
        </Link>

        {/* Any tap on a link closes the menu — even one to the page you're already on */}
        <nav
          ref={menu}
          id="main-nav"
          className={`main-nav${open ? " is-open" : ""}`}
          aria-label="Main"
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        >
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={path === n.href ? "active" : undefined} aria-current={path === n.href ? "page" : undefined}>
              {n.short}
            </Link>
          ))}
          {/* Phones hide the header's Enquire button, so the menu carries it */}
          <Link className="nav-extra" href="/host-your-retreat#inquire">
            Enquire now
          </Link>
          <a className="nav-extra" href={contact.whatsappLink} target="_blank" rel="noreferrer">
            WhatsApp {contact.whatsapp}
          </a>
        </nav>

        <Link href="/host-your-retreat#inquire" className="btn btn-line header-cta">
          Enquire <Arrow />
        </Link>

        <button
          ref={burger}
          className={`burger${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
