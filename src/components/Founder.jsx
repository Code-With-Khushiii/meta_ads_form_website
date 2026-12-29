import s from './sections.module.css'

const R2 = 'https://pub-4518f8276e4445ffb4ae9629e58c26af.r2.dev'

export default function Founder({ market = 'U.S.' }) {
  return (
    <section className={s.section} id="founder">
      <h2 className={s.title}>Meet the founder</h2>
      <div className={s.founder}>
        <div className={s.note}>
          <h3>Why Flashfire was started</h3>
          <p>I know how exhausting the job search can be. You keep sending out applications, waiting for replies, and start to wonder if it’s you. Especially in the {market}, where hundreds apply for the same role, even the most talented people begin to lose hope.</p>
          <p>Flashfire was born from that same feeling. I watched my sister, smart, capable, and hardworking, apply to hundreds of roles and still get no response. It wasn’t her fault. The system had stopped seeing people for who they are.</p>
          <p>That’s when Pranjal joined me. He had been through the same struggle, preparing hard, clearing rounds, yet still falling short. Together, we started building Flashfire with belief, empathy, and persistence. What began as a way to help one person is now helping hundreds find their “yes.”</p>
          <blockquote>The problem was never the people. It was the process.</blockquote>
          <p className={s.sign}>
            <a href="https://www.linkedin.com/in/adit-jain-907555218/" target="_blank" rel="noopener noreferrer">Adit Jain</a>, Partner, Flashfire
          </p>
        </div>
        <div className={s.photo}><img src={`${R2}/Adit.jpg`} alt="Adit Jain" loading="lazy" /></div>
      </div>
    </section>
  )
}
