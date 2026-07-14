import { motion } from 'framer-motion'
import DeskIllustration from './DeskIllustration'

const ROLES = ['Full Stack Developer', 'UI/UX Enthusiast', 'Product-Minded Engineer']

export default function Hero() {
  return (
    <section className="pt-[168px] pb-[100px] relative">
      <div className="max-w-[1180px] mx-auto px-8 grid md:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
          <div className="eyebrow">Full Stack Developer &amp; UI/UX Enthusiast</div>
          <h1 className="text-[42px] md:text-[68px] my-[18px]">
            Aicha.
            <br />
            Designing <em className="italic text-rose-deep dark:text-rose-darkDeep">beautiful</em> experiences.
            <br />
            Engineering reliable solutions.
          </h1>
          <div className="flex flex-wrap gap-2.5 mb-6">
            {ROLES.map((r) => (
              <span key={r} className="text-[13px] font-medium px-4 py-2 rounded-full bg-surface-soft dark:bg-surface-darkSoft border border-black/10 dark:border-white/10 text-ink-soft dark:text-ink-darkSoft">
                {r}
              </span>
            ))}
          </div>
          <p className="text-lg text-ink-soft dark:text-ink-darkSoft max-w-[460px] leading-[1.65] mb-9">
            Computer Science graduate crafting websites that feel as intentional as they look — where clean engineering and thoughtful design quietly work together.
          </p>
          <div className="flex gap-3.5 flex-wrap">
            <a href="#projects" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[14.5px] font-semibold text-white bg-gradient-to-br from-rose to-rose-deep shadow-[0_12px_28px_-12px_rgba(176,110,130,0.55)] hover:-translate-y-1 transition-transform">
              View Projects
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[14.5px] font-semibold border border-black/10 dark:border-white/10 hover:border-rose-deep hover:text-rose-deep dark:hover:text-rose-darkDeep hover:-translate-y-1 transition-all">
              Let's Connect
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative rounded-[32px] p-[22px] shadow-lifted border border-black/10 dark:border-white/10 bg-gradient-to-br from-cream to-bg-alt dark:from-cream-dark dark:to-bg-darkAlt"
        >
          <div className="absolute -top-[18px] -right-[14px] card px-4 py-3 text-[13px] font-semibold flex items-center gap-2 animate-floaty">
            <span className="w-2 h-2 rounded-full bg-rose dark:bg-rose-dark" /> Currently building
          </div>
          <div className="absolute -bottom-4 -left-[18px] card px-4 py-3 text-[13px] font-semibold animate-floaty" style={{ animationDelay: '1.1s' }}>
            ☕ Fueled by iced coffee
          </div>
          <DeskIllustration />
        </motion.div>
      </div>

      <div className="w-full h-20 overflow-hidden leading-[0]">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,40 C360,90 1080,-10 1440,40 L1440,80 L0,80 Z" className="fill-bg-alt dark:fill-bg-darkAlt" />
        </svg>
      </div>
    </section>
  )
}
