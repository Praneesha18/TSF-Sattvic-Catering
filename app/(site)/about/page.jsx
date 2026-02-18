
import Container from '@/components/Container';

export const metadata = { title: 'About TSF' };

export default function Page(){
  return (
    <main>
      <section className="page-hero">
        <Container>
          <h1>About TSF</h1>
          <p>We prepare sattvic food with devotion, inspired by the Hare Krishna movement.</p>
        </Container>
      </section>
      <section className="section">
        <Container>
          <p></p>
        </Container>
      </section>
    </main>
  );
}
