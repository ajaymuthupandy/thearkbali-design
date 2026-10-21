import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  /** Fixed aspect ratio, e.g. "4 / 3". Omit together with `fill` to stretch to the grid cell instead. */
  ratio?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  pos?: string;
  className?: string;
};

/** A photo cell. Nothing is ever layered on top of it. */
export default function Ph({ src, alt, ratio = "4 / 3", fill, sizes = "(max-width: 900px) 100vw, 50vw", priority, pos, className = "" }: Props) {
  return (
    <div className={`ph${fill ? " ph-fill" : ""} ${className}`} style={fill ? undefined : { aspectRatio: ratio }}>
      <Image
        src={src.startsWith("/") ? src : `/img/${src}.webp`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectFit: "cover", objectPosition: pos }}
      />
    </div>
  );
}
