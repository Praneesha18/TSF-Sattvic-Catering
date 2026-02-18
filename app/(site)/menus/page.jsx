
import Container from '@/components/Container';

export const metadata = { title: 'Sample Menus' };

export default function Page(){
  return (
    <main>
      <section className="page-hero">
        <Container>
          <h1>Sample Menus</h1>
          <p>These are indicative menus. We customize to your preferences and dietary needs.</p>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="menu-grid">
            <article>
              <h2>Festival Feast</h2>
              <ul>
                <li>Welcome drink: Panakam / Buttermilk</li>
                <li>Starters: Cutlets, Chaat</li>
                <li>Main: Jeera Rice, Vegetable Pulao, Dal Tadka, Paneer Gravy, Seasonal Sabzi</li>
                <li>Breads: Puri / Phulka</li>
                <li>Accompaniments: Salad, Pickle, Chutney</li>
                <li>Desserts: Kesari / Kheer / Halwa</li>
              </ul>
            </article>
            <article>
              <h2>Ekadashi Friendly</h2>
              <ul>
                <li>Welcome: Lemon Ginger / Herbal Tea</li>
                <li>Starters: Aloo Chaat, Fruit Platter</li>
                <li>Main: Sabudana Khichdi, Jeera Aloo, Peanut Kadhi</li>
                <li>Accompaniments: Curd, Coconut Chutney</li>
                <li>Desserts: Makhana Kheer</li>
              </ul>
            </article>
            <article>
              <h2>Corporate Thali</h2>
              <ul>
                <li>Rice, Dal, One Paneer/Protein, One Seasonal Sabzi</li>
                <li>Phulka, Salad, Raita</li>
                <li>Dessert: Fruit Custard / Sweet of the day</li>
              </ul>
            </article>
          </div>
          <p className="note">Note: Onion and garlic are never used. We can adapt spice levels, oil usage, and allergens on request.</p>
        </Container>
      </section>
    </main>
  )
}
