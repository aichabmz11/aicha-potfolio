import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'

export default function Footer() {
  return (
    <footer className="py-16 pb-10 border-t border-black/10 dark:border-white/10">
      <div className="max-w-[1180px] mx-auto px-8">
        <p className="font-serif italic text-lg text-center text-ink-soft dark:text-ink-darkSoft mb-7">
          "Built with coffee, curiosity, and countless iterations."
        </p>
        <div className="flex justify-between items-center flex-wrap gap-3.5 text-[13px] text-ink-soft dark:text-ink-darkSoft">
          <span>© 2026 Aicha. All rights reserved.</span>
          <div className="flex gap-4">
            <SocialIcon href="#" icon={<FaGithub />} label="GitHub" />
            <SocialIcon href="#" icon={<FaLinkedinIn />} label="LinkedIn" />
            <SocialIcon href="mailto:hello@aicha.dev" icon={<HiOutlineMail />} label="Email" />
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ href, icon, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center hover:border-rose-deep hover:text-rose-deep dark:hover:text-rose-darkDeep hover:-translate-y-0.5 transition-all"
    >
      {icon}
    </a>
  )
}
