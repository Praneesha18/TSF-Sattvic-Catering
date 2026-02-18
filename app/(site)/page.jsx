
import Container from '@/components/Container';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Sattvic Catering in Visakhapatnam',
  description: 'Pure Sattvic Catering — No Onion, No Garlic. Weddings, poojas, corporate events, and family gatherings.'
};

export default function Page(){
  return (
    <main>
      <section className="hero">
        <Container>
          <h1>Pure Sattvic Catering — No Onion, No Garlic</h1>
          <p>Wholesome prasadam-inspired menus for weddings, poojas, corporate events, and family gatherings.</p>
          <div className="badges">
            <span className="badge">Sattvic</span>
            <span className="badge">No Onion &amp; No Garlic</span>
            <span className="badge">ISKCON-aligned</span>
            <span className="badge">Hygienic Kitchens</span>
          </div>
          <p>
            <Link className="btn cta" href="/quote">Get a Quote</Link>
            <Link className="btn ghost" href="/menus" style={{marginLeft:'.6rem'}}>See Menus</Link>
          </p>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="grid-2">
            <div>
              <h2>Why Choose TSF?</h2>
              <Image className="divider" src="/images/divider-lotus.svg" alt="" width={140} height={20} />
              <ul className="checklist">
                <li>100% Pure Vegetarian (Sattvic) — absolutely no onion or garlic</li>
                <li>Recipes rooted in Vedic traditions, prepared with devotion</li>
                <li>Balanced flavors, light on oil, nourishing and delicious</li>
                <li>Customizable menus for every occasion</li>
                <li>Professional service: setup, service staff, and cleanup</li>
              </ul>
            </div>
            <div>
              <div className="card highlight">
                <h3>Event Types</h3>
                <p>Weddings • Upanayanam • Poojas • Corporate Lunches • Satsangs • Annadanam • Festivals</p>
                <Link className="btn" href="/catering">Explore Catering</Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section alt">
        <Container>
          <h2>Popular Menus</h2>
          <Image className="divider" src="/images/divider-lotus.svg" alt="" width={140} height={20} />
          <div className="grid-3">
            <article className="card">
              <h3>Festival Feast</h3>
              <p>Traditional prasadam spread with rice, dal, sabzis, puri/chapati, sweets &amp; beverages.</p>
            </article>
            <article className="card">
              <h3>Ekadashi Friendly</h3>
              <p>Grain-free preparations like sabudana khichdi, aloo chaat, kheer, fruits &amp; more.</p>
            </article>
            <article className="card">
              <h3>Corporate Lunch</h3>
              <p>Balanced sattvic thali for teams — tasty, light, and energizing.</p>
            </article>
          </div>
          <p className="center"><Link className="btn ghost" href="/menus">View Sample Menus</Link></p>
        </Container>
      </section>

      <section className="cta-band">
        <Container>
          <h2>Planning an event?</h2>
          <p>Tell us about your occasion, headcount, and preferred menu. We’ll send you a customized quote.</p>
          <Link className="btn cta" href="/quote">Start Your Enquiry</Link>
        </Container>
      </section>
    </main>
  );
}
