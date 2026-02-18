
import Container from '@/components/Container';

export const metadata = { title: 'FAQ' };

export default function Page(){
  return (
    <main>
      <section className="page-hero">
        <Container>
          <h1>Frequently Asked Questions</h1>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="faq">
            <details open>
              <summary>Do you use onion or garlic?</summary>
              <p>No. All preparations strictly follow sattvic principles — without onion and garlic.</p>
            </details>
            <details>
              <summary>What regions do you serve?</summary>
              <p>Visakhapatnam city and nearby areas. For outstation events, contact us with details.</p>
            </details>
            <details>
              <summary>Is tasting available?</summary>
              <p>Yes, for large events we can arrange a tasting session on request.</p>
            </details>
            <details>
              <summary>What is the minimum headcount?</summary>
              <p>Typically 50 guests for full-service catering. For smaller events, we can offer delivery.</p>
            </details>
            <details>
              <summary>Can you do Ekadashi menus?</summary>
              <p>Absolutely. We prepare grain-free, fasting-friendly menus.</p>
            </details>
          </div>
        </Container>
      </section>
    </main>
  )
}
