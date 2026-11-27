import { CartProvider } from '@/hooks/useCart';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Menu } from '@/components/Menu';
import { Offers } from '@/components/Offers';
import { Bestsellers } from '@/components/Bestsellers';
import { Gallery } from '@/components/Gallery';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Reviews } from '@/components/Reviews';
import { Location } from '@/components/Location';
import { InstagramSection } from '@/components/InstagramSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';

function App() {
  return (
    <CartProvider>
      <div className="relative min-h-screen bg-charcoal-950">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Menu />
          <Offers />
          <Bestsellers />
          <Gallery />
          <WhyChooseUs />
          <Reviews />
          <Location />
          <InstagramSection />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
