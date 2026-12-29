import { ClipboardList } from 'lucide-react'
import s from './sections.module.css'

const R2 = 'https://pub-4518f8276e4445ffb4ae9629e58c26af.r2.dev'

const STEPS = [
  ['Goals', 'We note your target roles, locations and visa needs.', `${R2}/step1.png`],
  ['Resume', 'Your resume is tailored to each role with role-specific keywords.', `${R2}/step2.png`],
  ['Applications', 'Our team submits up to 1,200 targeted {market} applications for you.', `${R2}/step3.png`],
  ['Tracking', 'Every application is tracked, so you can see where you stand.', null],
  ['Interviews', 'Interview invites come to you. You focus on preparing and winning them.', `${R2}/step4.png`],
]

export default function HowItWorks({ market = 'U.S.' }) {
  return (
    <section className={`${s.section}`} id="process">
      <h2 className={s.title}>How Flashfire works</h2>
      <ol className={s.steps}>
        {STEPS.map(([title, detail, image], i) => (
          <li key={title}>
            <span>{'\\\\'} STEP {i + 1}</span>
            <h3>{title}</h3>
            <p>{detail.replace('{market}', market)}</p>
            <div>{image ? <img src={image} alt="" loading="lazy" /> : <ClipboardList size={96} strokeWidth={1.4} color="#f05a20" />}</div>
          </li>
        ))}
      </ol>
    </section>
  )
}
