type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const Arrow = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const ArrowLeft = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </svg>
);

export const Pin = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const Mail = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);

export const Whatsapp = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M3.8 20.2 5 16.1a8.4 8.4 0 1 1 3 3Z" />
    <path d="M9.2 8.3c.3-.6.6-.6.9-.6h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1.1 1.5 1.9 2.6 2.4.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.3.5 0 .5-.3 1.2-1 1.5-.7.3-1.6.4-3.4-.4-2.1-1-3.5-3-3.8-3.6-.3-.6-.6-1.6-.5-2.4.1-.4.4-.7.6-.8Z" />
  </svg>
);

export const Insta = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </svg>
);

export const Facebook = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.1H8.6v3h2.7V21" />
  </svg>
);

export const Leaf = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M5.5 18.5C5 11 9.5 6 19 5c.5 9.5-4.5 14-13.5 13.5Z" />
    <path d="M4 20c3.5-5.5 7-9 11-11.5" />
  </svg>
);

export const Lotus = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M12 17.5c-2.6-2.4-3.2-6.6 0-10.5 3.2 3.9 2.6 8.1 0 10.5Z" />
    <path d="M12 17.5c-3.9.3-6.9-2.2-7.4-6.3 2.6.1 4.6 1.2 5.9 3" />
    <path d="M12 17.5c3.9.3 6.9-2.2 7.4-6.3-2.6.1-4.6 1.2-5.9 3" />
    <path d="M6 15.6c-1.6.2-2.9.9-3.7 2 2.6 1.4 6 1.6 9.7-.1" />
    <path d="M18 15.6c1.6.2 2.9.9 3.7 2-2.6 1.4-6 1.6-9.7-.1" />
  </svg>
);

export const People = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="7.5" r="2.4" />
    <path d="M8 17.5v-1.2c0-2.2 1.8-3.8 4-3.8s4 1.6 4 3.8v1.2" />
    <circle cx="5.8" cy="9.6" r="1.8" />
    <path d="M2.5 17.5v-.9c0-1.8 1.4-3.2 3.3-3.2.8 0 1.5.2 2 .7" />
    <circle cx="18.2" cy="9.6" r="1.8" />
    <path d="M21.5 17.5v-.9c0-1.8-1.4-3.2-3.3-3.2-.8 0-1.5.2-2 .7" />
  </svg>
);

export const Moon = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M19.5 14.6A7.8 7.8 0 1 1 9.4 4.5a6.2 6.2 0 0 0 10.1 10.1Z" />
    <path d="M16.5 4.5v3M15 6h3" />
  </svg>
);

export const Meditate = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="5.2" r="1.9" />
    <path d="M12 8.4v5.2" />
    <path d="M5.5 12.6c2.3.2 4.4-.8 6.5-3 2.1 2.2 4.2 3.2 6.5 3" />
    <path d="M4.5 18.5c2.4-1.9 4.9-2.8 7.5-2.8s5.1.9 7.5 2.8" />
    <path d="M8.2 16.4c1.2 1.2 2.4 1.7 3.8 1.7s2.6-.5 3.8-1.7" />
  </svg>
);

export const Temple = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M12 2.8 15 6.4H9Z" />
    <path d="M7.4 9.6 9 6.4h6l1.6 3.2Z" />
    <path d="M5.2 13 7.4 9.6h9.2l2.2 3.4Z" />
    <path d="M8 13v6.2M16 13v6.2M12 15.5v3.7" />
    <path d="M4.5 19.5h15" />
  </svg>
);

export const CareHeart = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <path d="M12 11.6S8.4 9.4 8.4 7a2 2 0 0 1 3.6-1.2A2 2 0 0 1 15.6 7c0 2.4-3.6 4.6-3.6 4.6Z" />
    <path d="M3 14.6h2.6l3.6 1.8h3.3a1.3 1.3 0 0 1 0 2.6H9.6" />
    <path d="m12.9 18.6 4.8-2.3a1.4 1.4 0 0 1 1.5 2.3l-5.4 3H5.6L3 20" />
  </svg>
);

export const Youtube = () => (
  <svg viewBox="0 0 24 24" {...base}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
    <path d="m10 9.2 5 2.8-5 2.8Z" />
  </svg>
);
