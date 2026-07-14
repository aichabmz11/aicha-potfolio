import { useState } from 'react'
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import Reveal from './Reveal'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    e.target.reset()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="py-[110px]">
      <div className="max-w-[1180px] mx-auto px-8 grid md:grid-cols-[0.85fr_1.15fr] gap-16">
        <Reveal>
          <div className="eyebrow">Contact</div>
          <h2 className="text-4xl mt-3.5">Let's build something together.</h2>
          <p className="text-ink-soft dark:text-ink-darkSoft mt-3.5 leading-[1.7]">
            Open to freelance work, remote roles, and collaborations. I'd love to hear from you.
          </p>

          <div className="flex flex-col gap-[22px] mt-7">
            <ContactRow icon={<HiOutlineMail size={18} />} href="mailto:hello@aicha.dev" label="hello@aicha.dev" />
            <ContactRow icon={<HiOutlinePhone size={18} />} href="tel:+000000000" label="+00 000 000 000" />
            <ContactRow icon={<HiOutlineLocationMarker size={18} />} label="Available for remote work" />
            <ContactRow icon={<FaGithub size={16} />} href="#" label="github.com/aicha" />
            <ContactRow icon={<FaLinkedinIn size={16} />} href="#" label="linkedin.com/in/aicha" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
            <Field id="name" label="Name" placeholder="Your name" type="text" />
            <Field id="email" label="Email" placeholder="you@example.com" type="email" />
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-[13px] font-semibold text-ink-soft dark:text-ink-darkSoft">
                Message
              </label>
              <textarea
                id="message"
                required
                placeholder="Tell me about your project..."
                className="bg-surface dark:bg-surface-dark border border-black/10 dark:border-white/10 rounded-[14px] px-4 py-3.5 text-[14.5px] outline-none min-h-[120px] resize-y focus:border-rose dark:focus:border-rose-dark focus:ring-4 focus:ring-rose/20 transition-all"
              />
            </div>
            <button
              type="submit"
              className="self-start inline-flex items-center px-7 py-3.5 rounded-full text-[14.5px] font-semibold text-white bg-gradient-to-br from-rose to-rose-deep shadow-[0_12px_28px_-12px_rgba(176,110,130,0.55)] hover:-translate-y-1 transition-transform"
            >
              Send Message
            </button>
            {sent && <p className="text-sm text-rose-deep dark:text-rose-darkDeep">Thanks for reaching out — I'll get back to you soon.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function ContactRow({ icon, href, label }) {
  const content = (
    <div className="flex items-center gap-3.5 text-[15px]">
      <span className="w-[38px] h-[38px] rounded-full bg-surface-soft dark:bg-surface-darkSoft border border-black/10 dark:border-white/10 flex items-center justify-center shrink-0">
        {icon}
      </span>
      {href ? (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="hover:text-rose-deep dark:hover:text-rose-darkDeep transition-colors">
          {label}
        </a>
      ) : (
        <span>{label}</span>
      )}
    </div>
  )
  return content
}

function Field({ id, label, placeholder, type }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-semibold text-ink-soft dark:text-ink-darkSoft">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="bg-surface dark:bg-surface-dark border border-black/10 dark:border-white/10 rounded-[14px] px-4 py-3.5 text-[14.5px] outline-none focus:border-rose dark:focus:border-rose-dark focus:ring-4 focus:ring-rose/20 transition-all"
      />
    </div>
  )
}
