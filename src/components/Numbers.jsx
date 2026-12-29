import s from './sections.module.css'

const STATS = [
  ['1,000+', 'Job seekers helped', '/images/investment.png'],
  ['300K+', 'Applications sent', '/images/appliction.png'],
  ['60+', 'Offer letters received', '/images/time.png'],
]

export default function Numbers() {
  return (
    <section className={`${s.section}`}>
      <h2 className={s.title}>Results in numbers</h2>
      <div className={s.stats}>
        {STATS.map(([value, label, icon]) => (
          <div key={label}>
            <img src={icon} alt="" />
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
