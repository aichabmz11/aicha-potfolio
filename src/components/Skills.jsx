import Reveal from './Reveal'

const CATEGORIES = [
  { title: 'Frontend', tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'] },
  { title: 'Backend', tags: ['Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Databases', tags: ['MongoDB', 'SQL', 'Prisma'] },
  { title: 'Design', tags: ['Figma', 'Adobe XD', 'UI/UX'] },
  { title: 'Programming Languages', tags: ['JavaScript', 'Python', 'Java', 'C++'] },
  { title: 'Tools', tags: ['Git', 'GitHub', 'Notion'] },
  { title: 'Product & Analysis', tags: ['Product Management', 'UML', 'XML/XSD'], wide: true },
]

export default function Skills() {
  return (
    <section id="skills" className="py-[110px]">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[620px] mb-14">
          <div className="eyebrow">Skills</div>
          <h2 className="text-[30px] md:text-[42px] mt-3.5">What I build with.</h2>
          <p className="text-ink-soft dark:text-ink-darkSoft mt-3.5 leading-[1.7]">
            A toolkit spanning interface to infrastructure — chosen for reliability, not trend.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-[22px]">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05} className={c.wide ? 'md:col-span-3' : ''}>
              <div className="card px-[26px] py-7 h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lifted hover:border-rose dark:hover:border-rose-dark">
                <h3 className="text-lg mb-3.5 flex items-center gap-2.5">
                  <span className="w-[9px] h-[9px] rounded-full bg-gold dark:bg-gold-dark inline-block" />
                  {c.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
