
import Layout from '../pages/layout'

export default function Automatiseerimine() {
  return (
    <Layout>
      <section className="page-head">
        <div className="container">
          <h1>Äriprotsesside automatiseerimine</h1>
          <p>Digitaliseerime sinu ettevõtte rutiinse töövoo — kliendiandmed, taotlused, õppehaldused, aruandlus.</p>
        </div>
      </section>

      <section className="container grid-2 tiles">
        <div className="tile">Kliendihaldus ja CRM</div>
        <div className="tile">Õppehaldussüsteem</div>
        <div className="tile">Taotluste ja piletite voog</div>
        <div className="tile">Aruandlus ja juhtpaneelid</div>
      </section>

      <section className="container compare">
        <h2>Enne ↔ Pärast</h2>
        <div className="grid-2">
          <div className="card">
            <h3>Enne</h3>
            <ul>
              <li>Manuaalne andmesisestus</li>
              <li>Info Excelites ja e-kirjades</li>
              <li>Vead ja ajakulu</li>
            </ul>
          </div>
          <div className="card">
            <h3>Pärast</h3>
            <ul>
              <li>Automaatne andmevoog</li>
              <li>Ühine süsteem ja läbipaistvus</li>
              <li>Reaalajas aruanded</li>
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  )
}
