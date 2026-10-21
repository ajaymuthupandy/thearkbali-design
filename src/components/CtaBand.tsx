import Image from "next/image";
import { Leaf, Lotus, People } from "@/components/Icons";

const values = [
  { Icon: Leaf, name: "Nature", text: "Immersive surroundings" },
  { Icon: Lotus, name: "Wellness", text: "Mind, body and soul" },
  { Icon: People, name: "Community", text: "Meaningful connections" },
];

/** Closing band shared by every page — plants and stone stand in its corners, on the line where the footer begins. */
export default function CtaBand({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <section className="pad dark cta-band end-band">
      <span className="cta-art cta-art-l" />
      <span className="cta-art cta-art-r" />
      <div className="container stack">
        <Image className="cta-mark" src="/mark.png" alt="" width={191} height={259} />
        <h2>{title}</h2>
        <span className="cta-rule" />
        <p className="lead">{lead}</p>
        <div className="btns">{children}</div>
        <ul className="cta-values">
          {values.map(({ Icon, name, text }) => (
            <li key={name}>
              <span className="ico-ring">
                <Icon />
              </span>
              <span>
                <b>{name}</b>
                <small>{text}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
