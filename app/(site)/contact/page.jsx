
'use client';
import Container from '@/components/Container';
import { useState } from 'react';

export default function Page(){
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e){
    e.preventDefault();
    setError('');
    setLoading(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try{
      const res = await fetch('/api/quote', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)});
      if(!res.ok) throw new Error('Submission failed');
      window.location.href = '/thank-you';
    }catch(err){ setError('Something went wrong. Please try again.'); }
    finally{ setLoading(false); }
  }

  return (
    <main>
      <section className="page-hero">
        <Container>
          <h1>Contact & Enquiry</h1>
          <p>Share a few details and we’ll get back within 24 hours.</p>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="grid-2">
            <div>
              <h2>Get in Touch</h2>
              <ul className="list-plain">
                <li><strong>Phone/WhatsApp:</strong> +91-90000-00000</li>
                <li><strong>Email:</strong> bookings@tsfcatering.in</li>
              </ul>
              <p>Service area: Visakhapatnam & surroundings</p>
            </div>
            <div>
              <h2>Enquiry Form</h2>
              <form onSubmit={onSubmit}>
                <label>Full Name<input type="text" name="name" required/></label>
                <label>Email<input type="email" name="email" required/></label>
                <label>Phone<input type="tel" name="phone" required/></label>
                <label>Event Date<input type="date" name="date" required/></label>
                <label>Venue/Location<input type="text" name="venue"/></label>
                <label>Guest Count<input type="number" name="guests" min="10" step="1"/></label>
                <label>Message<textarea name="message" rows={4} placeholder="Tell us about your event & menu preferences"/></label>
                {error && <p className="note" style={{color:'crimson'}}>{error}</p>}
                <button className="btn cta" type="submit" disabled={loading}>{loading? 'Sending…' : 'Send Enquiry'}</button>
              </form>
              <p className="note">You’ll be redirected to a confirmation page after successful submission.</p>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
