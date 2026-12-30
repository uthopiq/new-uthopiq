/** Marcas que Lucide no incluye, dibujadas en línea para seguir el mismo estilo. */
interface Propiedades {
  className?: string;
}

const trazo = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinejoin: "miter",
  "aria-hidden": true,
} as const;

export const IconoWhatsapp = ({ className }: Propiedades) => (
  <svg {...trazo} className={className}>
    <path d="M3.2 20.8l1.3-4.7A8.9 8.9 0 1 1 8 19.5z" />
    <path d="M9 7.6l1.5 2.6-.9 1.2c.6 1.4 1.6 2.4 3 3l1.2-.9 2.6 1.5c-.3 1.4-1.3 2-2.6 1.9-3.7-.4-6.4-3.1-6.8-6.8-.1-1.3.6-2.2 2-2.5z" />
  </svg>
);

export const IconoInstagram = ({ className }: Propiedades) => (
  <svg {...trazo} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <circle cx="12" cy="12" r="4.2" />
    <path d="M16.8 7.2h.5" strokeWidth="2" />
  </svg>
);

export const IconoLinkedin = ({ className }: Propiedades) => (
  <svg {...trazo} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M7.5 10.5V17M7.5 7v.6M11.5 17v-6.5M11.5 13.5c0-3.8 5-4 5 0V17" />
  </svg>
);

export const IconoX = ({ className }: Propiedades) => (
  <svg {...trazo} className={className}>
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
);
