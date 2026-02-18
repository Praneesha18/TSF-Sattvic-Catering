
import Container from '@/components/Container';

export const metadata = { title: 'Catering Services' };

export default function Page(){
  return (
    <main>
      <section className="page-hero">
        <Container>
          <h1>Catering Services</h1>
          <p>From intimate poojas to grand weddings — we deliver pure, sattvic catering.</p>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="grid-3">
            <article className="card"><h3>End-to-End</h3><p>Menu planning, on-site setup, live counters (optional), service staff, and clean-up.</p></article>
            <article className="card"><h3>Hygiene First</h3><p>Fresh produce, separate sattvic prep areas, and compliant kitchen practices.</p></article>
            <article className="card"><h3>Custom Menus</h3><p>Regional specials, fasting-friendly menus, kids’ counters, and Jain options.</p></article>
          </div>
        </Container>
      </section>
      <section className="section alt">
        <Container>
          <h2>How It Works</h2>
          <ol className="steps">
            <li>Share event details (date, venue, headcount, preferences).</li>
            <li>Receive a curated menu &amp; quote.</li>
            <li>Tasting (on request for large events).</li>
            <li>Event execution by our trained team.</li>
          </ol>
        </Container>
      </section>
    </main>
  )
}
