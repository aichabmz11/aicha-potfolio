import Reveal from './Reveal'

const STATS = [
  { num: 'CS', label: 'Degree, Computer Science' },
  { num: '3+', label: 'Core disciplines' },
  { num: '∞', label: 'Curiosity to learn' },
]

export default function About() {
  return (
    <section id="about" className="py-[110px] bg-bg-alt dark:bg-bg-darkAlt">
      <div className="max-w-[1180px] mx-auto px-8 grid md:grid-cols-[0.9fr_1.1fr] gap-[70px] items-start">
        <Reveal>
          <div className="eyebrow">About</div>
          <p className="font-serif italic text-2xl leading-relaxed border-l-2 border-rose dark:border-rose-dark pl-6 mt-4">
            "I believe beautiful design and clean engineering should coexist."
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="text-ink-soft dark:text-ink-darkSoft text-base leading-[1.85] space-y-[18px]">
            <p>
              I'm <strong className="text-ink dark:text-ink-dark font-semibold">Aicha</strong>, a Computer Science graduate with a growing love for
              building things that feel intentional — from the way a button responds to a click, to the structure quietly holding a database together.
            </p>
            <p>
              I'm not someone who claims to know it all. I'm someone who shows up curious, disciplined, and genuinely excited to get a little better
              with every project. I care about the details most people skip: the spacing between two lines, the naming of a variable, the moment a
              page feels <em>right</em>.
            </p>
            <p>
              My interests sit at the intersection of <strong className="text-ink dark:text-ink-dark font-semibold">Full Stack Development</strong>,{' '}
              <strong className="text-ink dark:text-ink-dark font-semibold">UI/UX Design</strong>, and{' '}
              <strong className="text-ink dark:text-ink-dark font-semibold">Product Management</strong> — I like understanding not just how
              something is built, but why it should exist in the first place. Long term, I'm working toward becoming a developer whose work reflects
              high standards, in craft and in character.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-5 mt-9">
            {STATS.map((s) => (
              <div key={s.label} className="card px-5 py-[22px]">
                <div className="font-serif text-3xl text-rose-deep dark:text-rose-darkDeep">{s.num}</div>
                <div className="text-[12.5px] text-ink-soft dark:text-ink-darkSoft mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
