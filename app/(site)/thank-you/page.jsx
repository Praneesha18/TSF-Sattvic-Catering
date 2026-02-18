
import Container from '@/components/Container';

export const metadata = { title: 'Thank You' };

export default function Page(){
  return (
    <main>
      <section className="page-hero">
        <Container>
          <h1>Thank you!</h1>
          <p>Your enquiry has been received. Our team will get back to you shortly.</p>
        </Container>
      </section>
    </main>
  )
}
