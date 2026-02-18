
import { site } from '@/lib/seo';

export default async function sitemap(){
  const base = site.url;
  return [
    { url: base + '/', changefreq: 'weekly', priority: 1 },
    { url: base + '/about', changefreq: 'monthly', priority: 0.7 },
    { url: base + '/catering', changefreq: 'monthly', priority: 0.8 },
    { url: base + '/menus', changefreq: 'monthly', priority: 0.8 },
    { url: base + '/gallery', changefreq: 'monthly', priority: 0.6 },
    { url: base + '/faq', changefreq: 'monthly', priority: 0.6 },
    { url: base + '/contact', changefreq: 'monthly', priority: 0.6 },
    { url: base + '/quote', changefreq: 'monthly', priority: 0.9 },
    { url: base + '/thank-you', changefreq: 'yearly', priority: 0.3 }
  ];
}
