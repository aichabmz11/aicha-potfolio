import Reveal from './Reveal'

export default function Certifications() {
  return (
    <section className="py-[110px] bg-bg-alt dark:bg-bg-darkAlt">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[620px] mb-14">
          <div className="eyebrow">Certifications</div>
          <h2 className="text-[30px] md:text-[42px] mt-3.5">Always learning, always growing.</h2>
          <p className="text-ink-soft dark:text-ink-darkSoft mt-3.5 leading-[1.7]">Space reserved for what's next.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-[22px]">
          {[1, 2, 3].map((n) => (
            <Reveal key={n} delay={n * 0.05}>
              <div className="border-[1.5px] border-dashed border-black/10 dark:border-white/10 rounded-[20px] px-6 py-9 text-center bg-surface-soft dark:bg-surface-darkSoft transition-all duration-300 hover:-translate-y-1 hover:border-rose dark:hover:border-rose-dark">
                <div className="w-[46px] h-[46px] mx-auto mb-4 rounded-full bg-gradient-to-br from-rose to-gold dark:from-rose-dark dark:to-gold-dark opacity-80" />
                <h4 className="text-[15.5px] font-semibold text-ink-soft dark:text-ink-darkSoft">Coming soon</h4>
                <span className="text-[12.5px] text-ink-soft dark:text-ink-darkSoft opacity-70">Certification placeholder</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
