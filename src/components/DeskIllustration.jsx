export default function DeskIllustration() {
  return (
    <svg viewBox="0 0 560 460" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto rounded-[20px]">
      <defs>
        <linearGradient id="deskGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="[stop-color:#F1E4D3] dark:[stop-color:#2E2620]" />
          <stop offset="1" className="[stop-color:#F3E9DE] dark:[stop-color:#221C18]" />
        </linearGradient>
      </defs>
      <rect width="560" height="460" fill="url(#deskGrad)" rx="20" />

      {/* lamp */}
      <line x1="90" y1="60" x2="90" y2="120" className="stroke-ink-soft dark:stroke-ink-darkSoft" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 40 L120 40 L100 70 L80 70 Z" className="fill-gold dark:fill-gold-dark" opacity="0.85" />
      <circle cx="90" cy="50" r="26" className="fill-gold dark:fill-gold-dark" opacity="0.18" />

      {/* desk surface */}
      <rect x="20" y="330" width="520" height="14" rx="7" className="fill-ink dark:fill-ink-dark" opacity="0.14" />

      {/* notebook stack */}
      <rect x="55" y="270" width="90" height="14" rx="3" className="fill-rose dark:fill-rose-dark" opacity="0.8" />
      <rect x="60" y="256" width="80" height="14" rx="3" className="fill-gold dark:fill-gold-dark" opacity="0.7" />

      {/* pens */}
      <rect x="150" y="255" width="6" height="70" rx="3" className="fill-rose-deep dark:fill-rose-darkDeep" transform="rotate(8 150 255)" />
      <rect x="163" y="255" width="6" height="66" rx="3" className="fill-gold dark:fill-gold-dark" transform="rotate(-4 163 255)" />

      {/* macbook */}
      <g>
        <path
          d="M195 300 L195 190 Q195 178 207 178 L353 178 Q365 178 365 190 L365 300 Z"
          className="fill-surface dark:fill-surface-dark stroke-black/10 dark:stroke-white/10"
        />
        <rect x="205" y="188" width="150" height="100" rx="4" className="fill-ink dark:fill-ink-dark" opacity="0.85" />
        <rect x="215" y="198" width="60" height="6" rx="3" className="fill-rose dark:fill-rose-dark" opacity="0.7" />
        <rect x="215" y="212" width="90" height="4" rx="2" fill="#fff" opacity="0.25" />
        <rect x="215" y="222" width="70" height="4" rx="2" fill="#fff" opacity="0.2" />
        <path
          d="M180 300 L380 300 L392 320 L168 320 Z"
          className="fill-surface-soft dark:fill-surface-darkSoft stroke-black/10 dark:stroke-white/10"
        />
      </g>

      {/* iced coffee */}
      <g>
        <path
          d="M420 250 L432 320 Q433 328 425 328 L397 328 Q389 328 390 320 L402 250 Z"
          className="fill-surface dark:fill-surface-dark stroke-black/10 dark:stroke-white/10"
          opacity="0.9"
        />
        <path d="M404 262 L418 262 M406 275 L416 275 M405 290 L417 290" className="stroke-rose dark:stroke-rose-dark" strokeWidth="2.5" opacity="0.55" />
        <rect x="413" y="220" width="4" height="42" rx="2" className="fill-ink-soft dark:fill-ink-darkSoft" />
        <path className="animate-steam stroke-ink-soft dark:stroke-ink-darkSoft" style={{ animationDelay: '0s' }} d="M408 210 q6 -10 0 -20" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path className="animate-steam stroke-ink-soft dark:stroke-ink-darkSoft" style={{ animationDelay: '1s' }} d="M415 210 q6 -10 0 -20" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path className="animate-steam stroke-ink-soft dark:stroke-ink-darkSoft" style={{ animationDelay: '2s' }} d="M422 210 q6 -10 0 -20" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>

      {/* flowers */}
      <g transform="translate(465,270)">
        <path d="M0 60 Q4 30 0 0" className="stroke-gold dark:stroke-gold-dark" strokeWidth="2.5" fill="none" />
        <circle cx="0" cy="0" r="9" className="fill-rose dark:fill-rose-dark" opacity="0.85" />
        <circle cx="-11" cy="8" r="7" className="fill-rose dark:fill-rose-dark" opacity="0.65" />
        <circle cx="10" cy="6" r="7" className="fill-gold dark:fill-gold-dark" opacity="0.7" />
      </g>

      {/* small books */}
      <rect x="30" y="310" width="46" height="10" rx="2" className="fill-rose-deep dark:fill-rose-darkDeep" opacity="0.6" />
      <rect x="30" y="300" width="38" height="10" rx="2" className="fill-gold dark:fill-gold-dark" opacity="0.6" />

      {/* gold accessory ring */}
      <circle cx="345" cy="315" r="7" fill="none" className="stroke-gold dark:stroke-gold-dark" strokeWidth="3" />
    </svg>
  )
}
