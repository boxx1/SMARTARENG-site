
import Link from 'next/link'
export default function Layout({ children }) {
  return (
    <div className="site">
      <header className="header">
        <div className="container nav">
          <div className="brand">
            <img src="/logo-bird.svg" alt="Smart Areng" />
            <span>Smart Areng</span>
          </div>
          <nav>
            <Link href="/">Avaleht</Link>
            <Link href="/automatiseerimine">Automatiseerimine</Link>
            <Link href="/koolitus">Koolitusprogramm</Link>
            <Link href="/kontaktid">Kontaktid</Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="container">
          <div>MTÜ Smart Areng</div>
          <div><a href="mailto:info@smartareng.ee">info@smartareng.ee</a></div>
          <div className="small">© 2025 Smart Areng. Kõik õigused kaitstud.</div>
        </div>
      </footer>
    </div>
  )
}
