import Reveal from './Reveal'

const ITEMS = [
  {
    when: 'Education',
    title: 'B.Sc. Computer Science',
    text: 'Built a foundation in software engineering, algorithms, and systems thinking — the technical backbone behind every project since.',
  },
  {
    when: 'Projects',
    title: 'Car Showroom Platform',
    text: 'Designed and developed a full-stack application end to end, from database schema to interface polish.',
  },
  {
    when: 'Learning Journey',
    title: 'Deepening UI/UX & Product Thinking',
    text: 'Actively studying design systems, product strategy, and Figma-to-code workflows to bridge design and engineering.',
  },
  {
    when: "What's Next",
    title: 'Full Stack / Product-Minded Engineering Roles',
    text: 'Looking to join a team — startup, agency, or product company — where thoughtful design and solid engineering are equally valued.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-[110px]">
      <div className="max-w-[1180px] mx-auto px-8">
        <Reveal className="max-w-[620px] mb-14">
          <div className="eyebrow">Journey</div>
          <h2 className="text-[30px] md:text-[42px] mt-3.5">How I got here.</h2>
          <p className="text-ink-soft dark:text-ink-darkSoft mt-3.5 leading-[1.7]">A timeline of learning, building, and staying curious.</p>
        </Reveal>

        <div className="relative pl-10">
          <div className="absolute left-2 top-1.5 bottom-1.5 w-[1.5px] bg-gradient-to-b from-rose dark:from-rose-dark to-transparent" />
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className={`relative ${i === ITEMS.length - 1 ? 'pb-0' : 'pb-[46px]'}`}>
              <span className="absolute -left-10 top-1 w-3.5 h-3.5 rounded-full bg-surface dark:bg-surface-dark border-2 border-rose dark:border-rose-dark ring-4 ring-bg dark:ring-bg-dark" />
              <div className="text-[12.5px] uppercase tracking-[0.08em] font-semibold text-rose-deep dark:text-rose-darkDeep">{item.when}</div>
              <h4 className="text-[19px] my-2">{item.title}</h4>
              <p className="text-ink-soft dark:text-ink-darkSoft text-[15px] leading-[1.7] max-w-[600px]">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
