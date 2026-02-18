
import Image from 'next/image';
import Link from 'next/link';

export default function Footer(){
  return (
    <footer className="site">
      <div className="container grid-3">
        <div>
          <Image src="/images/logo-tsf.svg" alt="TSF logo" width={120} height={30} />
          <p>Pure sattvic catering — no onion, no garlic. ISKCON-aligned.</p>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="list-plain">
            <li><strong>Phone/WhatsApp:</strong> +91-90000-00000</li>
            <li><strong>Email:</strong> bookings@tsfcatering.in</li>
            <li><strong>Service area:</strong> Visakhapatnam & surroundings</li>
          </ul>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul className="list-plain">
            <li><Link href="/catering">Catering Services</Link></li>
            <li><Link href="/menus">Sample Menus</Link></li>
            <li><Link href="/quote">Enquiry Form</Link></li>
          </ul>
        </div>
      </div>
      <div className="legal">
        <p>© <span>{new Date().getFullYear()}</span> TSF. Hare Krishna Movement Visakhapatnam (affiliated). All rights reserved.</p>
      </div>
    </footer>
  )
}
