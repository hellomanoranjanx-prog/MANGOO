// Bespoke comic-editorial SVG illustrations & hand-drawn annotations.

export const RocketArt = () => (
  <svg viewBox="0 0 120 120" fill="none" stroke="#111111" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M60 10 C82 28 84 62 78 86 L42 86 C36 62 38 28 60 10 Z" fill="#F5F0E6" />
    <circle cx="60" cy="46" r="11" fill="#315BFF" />
    <circle cx="60" cy="46" r="5" fill="#FFE500" stroke="none" />
    <path d="M42 70 L24 94 L42 88 Z" fill="#FF4D36" />
    <path d="M78 70 L96 94 L78 88 Z" fill="#FF4D36" />
    <path d="M50 86 L60 112 L70 86 Z" fill="#FFE500" />
  </svg>
)

export const BoltArt = () => (
  <svg viewBox="0 0 120 120" fill="#FFE500" stroke="#111111" strokeWidth="4" strokeLinejoin="round" aria-hidden="true">
    <path d="M70 8 L26 68 L56 68 L46 112 L94 48 L64 48 Z" />
  </svg>
)

export const ChatArt = () => (
  <svg viewBox="0 0 120 120" fill="none" stroke="#111111" strokeWidth="4" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 18 H108 V82 H54 L28 104 V82 H12 Z" fill="#F5F0E6" />
    <rect x="26" y="42" width="12" height="12" fill="#111111" stroke="none" />
    <rect x="54" y="42" width="12" height="12" fill="#315BFF" stroke="none" />
    <rect x="82" y="42" width="12" height="12" fill="#FF4D36" stroke="none" />
  </svg>
)

export const GearArt = () => (
  <svg viewBox="0 0 120 120" fill="#FF4D36" stroke="#111111" strokeWidth="4" strokeLinejoin="round" aria-hidden="true">
    <path
      d="M50 10 H70 L73 25 L87 31 L99 21 L111 35 L101 49 L107 63 L114 66 L112 82 L97 85 L90 99 L77 101 L68 89 L54 91 L43 106 L27 96 L32 81 L20 73 L7 75 L6 59 L18 50 L12 36 L25 22 L39 28 Z"
      transform="scale(0.88) translate(7,7)"
    />
    <circle cx="60" cy="60" r="16" fill="#F5F0E6" />
    <circle cx="60" cy="60" r="6" fill="#111111" stroke="none" />
  </svg>
)

export const CodeArt = () => (
  <svg viewBox="0 0 120 120" fill="none" stroke="#111111" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="10" y="18" width="100" height="84" fill="#FFE500" />
    <path d="M10 38 H110" />
    <circle cx="24" cy="28" r="3.5" fill="#111111" stroke="none" />
    <circle cx="36" cy="28" r="3.5" fill="#FF4D36" stroke="none" />
    <path d="M40 56 L26 70 L40 84" />
    <path d="M80 56 L94 70 L80 84" />
    <path d="M66 50 L54 90" />
  </svg>
)

export const CalendarArt = () => (
  <svg viewBox="0 0 120 120" fill="none" stroke="#111111" strokeWidth="4" strokeLinejoin="round" aria-hidden="true">
    <rect x="14" y="22" width="92" height="84" fill="#F5F0E6" />
    <rect x="14" y="22" width="92" height="24" fill="#315BFF" />
    <path d="M36 12 V30 M84 12 V30" strokeWidth="5" strokeLinecap="round" />
    <rect x="28" y="60" width="16" height="14" fill="#FFE500" />
    <rect x="52" y="60" width="16" height="14" fill="#FF4D36" />
    <rect x="76" y="60" width="16" height="14" fill="#111111" />
    <rect x="28" y="82" width="40" height="10" fill="#111111" />
  </svg>
)

export const SparkArt = () => (
  <svg viewBox="0 0 120 120" fill="#FFE500" stroke="#111111" strokeWidth="4" strokeLinejoin="round" aria-hidden="true">
    <path d="M60 6 L72 44 L112 44 L80 68 L92 110 L60 84 L28 110 L40 68 L8 44 L48 44 Z" />
  </svg>
)

export const ART = {
  rocket: <RocketArt />,
  bolt: <BoltArt />,
  chat: <ChatArt />,
  gear: <GearArt />,
  code: <CodeArt />,
  calendar: <CalendarArt />,
  spark: <SparkArt />,
}

export const HandDrawnArrow = ({ className = '' }) => (
  <svg viewBox="0 0 110 56" fill="none" className={className} aria-hidden="true">
    <path
      d="M6 12 C 34 8, 66 18, 96 42"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeDasharray="5 4"
    />
    <path
      d="M78 44 L99 44 L95 24"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const ComicBurst = ({ className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    <path
      d="M60 2 L71 27 L98 12 L88 39 L118 42 L95 60 L118 78 L88 81 L98 108 L71 93 L60 118 L49 93 L22 108 L32 81 L2 78 L25 60 L2 42 L32 39 L22 12 L49 27 Z"
      fill="currentColor"
      stroke="#111111"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
  </svg>
)

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.6L3 21z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.2-2-1-.8.8c-1-.4-2-1.4-2.4-2.4l.8-.8-1-2-1.1.1z" fill="currentColor" stroke="none" />
  </svg>
)

export const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
)
