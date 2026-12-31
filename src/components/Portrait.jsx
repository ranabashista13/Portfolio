/**
 * Flat illustrated portrait of Bashista. Solid colour shapes only, no gradients.
 * Replace this SVG with <img src="..." alt="Bashista Rana" /> to use a photo.
 */
export default function Portrait() {
  return (
    <svg viewBox="0 0 320 320" role="img" aria-label="Illustrated portrait of Bashista Rana" className="portrait-svg">
      <rect width="320" height="320" fill="var(--color-portrait-bg)" />
      <circle cx="160" cy="160" r="118" fill="var(--color-portrait-ring)" />
      <circle cx="248" cy="76" r="40" fill="var(--color-accent)" />
      <circle cx="62" cy="252" r="28" fill="var(--color-portrait-dot)" />

      {/* shoulders */}
      <path d="M58 320c0-62 44-100 102-100s102 38 102 100z" fill="var(--color-portrait-shirt)" />
      {/* hoodie neckline */}
      <path d="M130 226c10 12 20 18 30 18s20-6 30-18l10 8c-12 18-26 26-40 26s-28-8-40-26z" fill="var(--color-accent)" />
      {/* neck */}
      <rect x="142" y="184" width="36" height="46" rx="16" fill="#E3B291" />
      {/* head */}
      <ellipse cx="160" cy="140" rx="58" ry="66" fill="#F2C4A2" />
      {/* ears */}
      <circle cx="101" cy="146" r="10" fill="#E3B291" />
      <circle cx="219" cy="146" r="10" fill="#E3B291" />
      {/* bun */}
      <circle cx="160" cy="62" r="22" fill="#1B1B1F" />
      {/* hair */}
      <path d="M100 142c-8-56 24-88 62-88 40 0 72 30 60 92-6-24-18-38-30-46-10 18-34 28-58 24-18-4-28-12-34-18-2 12-2 22 0 36z" fill="#1B1B1F" />
      {/* brows */}
      <path d="M126 132c9-7 20-7 28-2M166 130c9-5 20-5 28 2" stroke="#1B1B1F" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* eyes */}
      <circle cx="138" cy="148" r="5.5" fill="#1B1B1F" />
      <circle cx="182" cy="148" r="5.5" fill="#1B1B1F" />
      {/* glasses */}
      <g stroke="#1B1B1F" strokeWidth="4" fill="none">
        <rect x="116" y="134" width="40" height="28" rx="10" />
        <rect x="164" y="134" width="40" height="28" rx="10" />
        <path d="M156 146h8M116 142l-14-6M204 142l14-6" />
      </g>
      {/* nose */}
      <path d="M160 154v14l-8 4" stroke="#C98F6C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* smile */}
      <path d="M138 180c12 12 32 12 44 0" stroke="#A8623F" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
