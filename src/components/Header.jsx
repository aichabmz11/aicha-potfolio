import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Header({ isDark, setIsDark }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] backdrop-blur-md bg-bg/80 dark:bg-bg-dark/80 border-b transition-colors duration-400 ${
        scrolled ? 'border-black/10 dark:border-white/10' : 'border-transparent'
      }`}
    >
      <nav className="max-w-[1180px] mx-auto px-8 py-[18px] flex items-center justify-between">
        <div className="font-serif text-[21px] font-semibold">
          Aicha<span className="text-rose-deep dark:text-rose-darkDeep">.</span>
        </div>

        <div className="hidden md:flex gap-9 text-sm font-medium text-ink-soft dark:text-ink-darkSoft">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="relative group transition-colors hover:text-ink dark:hover:text-ink-dark">
              {l.label}
              <span className="absolute left-0 -bottom-1.5 w-0 h-px bg-rose-deep dark:bg-rose-darkDeep transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-[18px]">
          <button
            aria-label="Toggle dark mode"
            onClick={() => setIsDark(!isDark)}
            className="w-11 h-[26px] rounded-full bg-surface-soft dark:bg-surface-darkSoft border border-black/10 dark:border-white/10 relative transition-colors"
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-gold to-rose transition-transform duration-300 ${
                isDark ? 'translate-x-[18px]' : ''
              }`}
            />
          </button>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-[22px] py-2.5 rounded-full text-[13px] font-semibold text-white bg-gradient-to-br from-rose to-rose-deep shadow-[0_12px_28px_-12px_rgba(176,110,130,0.55)] hover:-translate-y-0.5 transition-transform"
          >
            Let's Connect
          </a>
        </div>
      </nav>
    </header>
  )
}
