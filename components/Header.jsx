
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header(){
  const [open, setOpen] = useState(false);
  return (
    <header className="site">
      <div className="container row">
        <Link className="brand" href="/">
          <Image src="/images/logo-tsf.svg" alt="TSF logo" width={120} height={30} priority />
          <span className="sr-only">TSF</span>
        </Link>
        <nav aria-label="Primary">
          <button aria-expanded={open} aria-controls="primaryMenu" className="nav-toggle" onClick={()=>setOpen(!open)}>☰</button>
          <ul id="primaryMenu" className="menu" style={{display: open? 'flex': undefined, position: open? 'absolute' : undefined, right: open? '1rem': undefined, top: open? '60px': undefined, flexDirection: open? 'column': undefined, border: open? '1px solid #eee': undefined, padding: open? '.8rem': undefined, borderRadius: open? '.6rem': undefined, boxShadow: open? '0 6px 18px rgba(0,0,0,.08)': undefined, background: open? '#fff': undefined}}>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/catering">Catering</Link></li>
            <li><Link href="/menus">Menus</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link className="btn cta" href="/quote">Get a Quote</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
