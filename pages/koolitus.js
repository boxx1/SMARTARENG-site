
import Layout from '../pages/layout'

export default function Koolitus() {
  return (
    <Layout>
      <section className="page-head">
        <div className="container">
          <h1>Koolitusprogramm</h1>
          <p>Õpime kaardistama protsesse, valima tööriistu ja looma prototüübi, mis töötab sinu äris.</p>
        </div>
      </section>

      <section className="container">
        <div className="program">
          <div className="module"><span>0</span> Sissejuhatus ja eesmärgid</div>
          <div className="module"><span>1</span> Protsesside kaardistamine</div>
          <div className="module"><span>2</span> Tööriistad (Zapier/Make/Notion/Tally)</div>
          <div className="module"><span>3</span> MVP-prototüüp</div>
          <div className="module"><span>4</span> Praktika ja esitlus</div>
        </div>
        <div className="info-grid">
          <div className="info-card"><strong>Maht:</strong> 40 ak tundi</div>
          <div className="info-card"><strong>Vorm:</strong> online / kohapeal</div>
          <div className="info-card"><strong>Hind:</strong> ~2500 € osaleja (Töötukassa rahastus võimalik)</div>
          <div className="info-card"><strong>Tulemus:</strong> toimiv demosüsteem + materjalid</div>
        </div>
      </section>
    </Layout>
  )
}
