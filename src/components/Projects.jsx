import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="projects" className="py-[110px] bg-bg-alt dark:bg-bg-darkAlt">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[620px] mb-14">
          <div className="eyebrow">Featured Work</div>
          <h2 className="text-[30px] md:text-[42px] mt-3.5">Projects I've cared about.</h2>
          <p className="text-ink-soft dark:text-ink-darkSoft mt-3.5 leading-[1.7]">Each one an exercise in getting the small things right.</p>
        </Reveal>

        <Reveal>
          <div className="card overflow-hidden grid md:grid-cols-[1.05fr_1fr] transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted">
            <div className="bg-gradient-to-br from-cream to-bg-alt dark:from-cream-dark dark:to-bg-darkAlt p-9 flex items-center justify-center">
              <svg viewBox="0 0 300 220" className="w-full">
                <rect x="10" y="10" width="280" height="200" rx="16" className="fill-surface dark:fill-surface-dark stroke-black/10 dark:stroke-white/10" />
                <rect x="30" y="30" width="120" height="10" rx="5" className="fill-rose dark:fill-rose-dark" opacity="0.7" />
                <rect x="30" y="48" width="80" height="8" rx="4" className="fill-ink-soft dark:fill-ink-darkSoft" opacity="0.4" />
                <rect x="30" y="72" width="240" height="90" rx="10" className="fill-bg-alt dark:fill-bg-darkAlt" />
                <path
                  d="M60 140 L80 120 L110 135 L140 105 L170 130 L200 100 L230 125"
                  className="stroke-gold dark:stroke-gold-dark"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="60" cy="140" r="4" className="fill-rose-deep dark:fill-rose-darkDeep" />
                <circle cx="140" cy="105" r="4" className="fill-rose-deep dark:fill-rose-darkDeep" />
                <circle cx="230" cy="125" r="4" className="fill-rose-deep dark:fill-rose-darkDeep" />
                <rect x="30" y="178" width="60" height="18" rx="9" className="fill-rose dark:fill-rose-dark" opacity="0.85" />
                <rect x="98" y="178" width="60" height="18" rx="9" className="fill-surface-soft dark:fill-surface-darkSoft stroke-black/10 dark:stroke-white/10" />
              </svg>
            </div>

            <div className="p-10 md:p-[42px] flex flex-col">
              <div className="eyebrow mb-3.5">Full Stack Application</div>
              <h3 className="text-[26px] mb-3.5">Car Showroom Platform</h3>
              <p className="text-ink-soft dark:text-ink-darkSoft text-[15px] leading-[1.75] mb-5">
                A full-stack web platform for browsing and managing a car showroom's inventory — built with attention to both a clean
                customer-facing catalog and a reliable admin experience behind it.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'].map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-3 flex-wrap mt-auto">
                <a href="#" className="inline-flex items-center px-5 py-[11px] rounded-full text-[13.5px] font-semibold text-white bg-gradient-to-br from-rose to-rose-deep hover:-translate-y-1 transition-transform">
                  Live Demo
                </a>
                <a href="#" className="inline-flex items-center px-5 py-[11px] rounded-full text-[13.5px] font-semibold border border-black/10 dark:border-white/10 hover:border-rose-deep hover:text-rose-deep dark:hover:text-rose-darkDeep hover:-translate-y-1 transition-all">
                  GitHub
                </a>
                <a href="#" className="inline-flex items-center px-5 py-[11px] rounded-full text-[13.5px] font-semibold border border-black/10 dark:border-white/10 hover:border-rose-deep hover:text-rose-deep dark:hover:text-rose-darkDeep hover:-translate-y-1 transition-all">
                  Case Study
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
