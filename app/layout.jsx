
import '../styles/globals.css';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site, defaultOpenGraph, jsonLdCaterer } from '@/lib/seo';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: '%s · ' + site.name
  },
  description: site.description,
  openGraph: defaultOpenGraph,
  alternates: { canonical: '/' },
  manifest: '/manifest.webmanifest',
  icons: [{ rel: 'icon', url: '/images/favicon-64.png' }],
  themeColor: '#F07C00'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <Script id="ld-caterer" type="application/ld+json">{JSON.stringify(jsonLdCaterer)}</Script>
      </body>
    </html>
  );
}
