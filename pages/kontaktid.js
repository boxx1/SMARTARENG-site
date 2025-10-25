
import Layout from '../pages/layout'

export default function Kontaktid() {
  return (
    <Layout>
      <section className="page-head">
        <div className="container">
          <h1>Kontaktid</h1>
          <p>Võta ühendust – alustame lühikese konsultatsiooniga.</p>
        </div>
      </section>

      <section className="container contact">
        <a className="btn primary" href="mailto:info@smartareng.ee">Saada kiri: info@smartareng.ee</a>
        <div className="muted">Lisa: registriandmed ja aadress lisatakse pärast MTÜ registreerimist.</div>
      </section>
    </Layout>
  )
}
