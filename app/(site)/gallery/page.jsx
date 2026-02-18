
import Container from '@/components/Container';
import Image from 'next/image';

export const metadata = { title: 'Gallery' };

export default function Page(){
  return (
    <main>
      <section className="page-hero">
        <Container>
          <h1>Gallery</h1>
          <p>A glimpse of our sattvic spreads and service.</p>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="gallery">
            {[1,2,3,4,5,6].map((i)=> (
              <a key={i} href="/images/og-banner.png">
                <Image src="/images/og-banner.png" alt={`TSF catering photo ${i}`} width={600} height={400} />
              </a>
            ))}
          </div>
        </Container>
      </section>
    </main>
  )
}
