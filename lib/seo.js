
export const site = {
  name: 'TSF Sattvic Catering',
  url: 'https://example.com',
  description: 'TSF — Pure sattvic catering in Visakhapatnam. No onion, no garlic. Weddings, poojas, and events.',
  ogImage: '/images/og-banner.png'
};

export const defaultOpenGraph = {
  title: site.name,
  description: site.description,
  url: site.url,
  siteName: site.name,
  images: [
    { url: site.ogImage, width: 1200, height: 630, alt: 'TSF Sattvic Catering' }
  ],
  locale: 'en_IN',
  type: 'website'
};

export const jsonLdCaterer = {
  '@context': 'https://schema.org',
  '@type': 'FoodEstablishment',
  '@id': site.url + '/#caterer',
  name: site.name,
  servesCuisine: ['Vegetarian', 'Sattvic', 'Jain'],
  url: site.url,
  image: site.ogImage,
  address: { '@type': 'PostalAddress', addressLocality: 'Visakhapatnam', addressRegion: 'AP', addressCountry: 'IN' },
  telephone: '+91-90000-00000',
  areaServed: 'Visakhapatnam',
  sameAs: []
};
