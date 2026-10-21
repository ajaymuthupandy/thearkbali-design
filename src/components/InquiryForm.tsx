"use client";

import { useState } from "react";
import { contact } from "@/lib/data";

/** Composes an email to the team — the site has no backend, so the guest's mail app sends it. */
export default function InquiryForm({ subject = "Retreat inquiry" }: { subject?: string }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Group size: ${f.get("size") || "-"}`,
      `Preferred dates: ${f.get("dates") || "-"}`,
      "",
      `${f.get("message") || ""}`,
    ].join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="inq" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Group size
        <input name="size" inputMode="numeric" pattern="[0-9]{1,3}" title="Number of guests, e.g. 12" placeholder="e.g. 12" />
      </label>
      <label>
        Preferred dates
        <input name="dates" placeholder="e.g. March 2027" />
      </label>
      <label className="full">
        Tell us about your retreat
        <textarea name="message" rows={4} />
      </label>
      <div className="inq-actions full">
        <button type="submit" className="btn btn-forest">Send Inquiry</button>
        <a className="btn btn-line" href={contact.whatsappLink} target="_blank" rel="noreferrer">
          WhatsApp us
        </a>
      </div>
      {/* Without a mail app the mailto link does nothing, so say what should happen and offer a way out */}
      <span className="sr-only" role="status">
        {sent && `Your email app should now open with your inquiry. If nothing opened, write to ${contact.email} or message us on WhatsApp.`}
      </span>
      {sent && (
        <p className="inq-note full">
          Your email app should now open with your inquiry ready to send. Nothing opened? Write to{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a> or message us on WhatsApp.
        </p>
      )}
    </form>
  );
}
