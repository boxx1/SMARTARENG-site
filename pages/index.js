
import Layout from './layout'
import Link from 'next/link'

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="container hero-inner">
          <h1>Automatiseeri rutiin. Vabasta aeg kasvuks.</h1>
          <p>Koolitus + praktiline automatiseerimine. Demosüsteem 1 aastaks tasuta.</p>
          <div className="cta">
            <Link className="btn primary" href="/automatiseerimine">Kuidas see töötab</Link>
            <Link className="btn ghost" href="/koolitus">Koolitusprogramm</Link>
          </div>
        </div>
      </section>

      <section className="cards">
        <div className="container grid-3">
          <div className="card">Koolitus reaalse tulemiga</div>
          <div className="card">Päris automatiseerimine</div>
          <div className="card">Eksperdi tugi ja demoperiood</div>
        </div>
      </section>

      <section className="how">
        <div className="container">
          <h2>Kuidas see toimib</h2>
          <div className="grid-3 steps">
            <div className="step"><span>1</span> Koolitame sinu tiimi</div>
            <div className="step"><span>2</span> Loome automatiseerimise</div>
            <div className="step"><span>3</span> Demosüsteem 12 kuuks</div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
