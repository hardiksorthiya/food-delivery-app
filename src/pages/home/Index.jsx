import TopSlider from './slider';
import TopmenuSection from './Topmenu-section';
import CategoryCarousel from './CategoryCarousel';
import Recommended from './Recommended';
import Testimonials from './Testimonials';
import DeliverySection from './DeliverySection';

function Home() {
  return (
    <sorath className="home-page overflow-hidden">
      <TopSlider />
      <CategoryCarousel />
      <TopmenuSection />
      <Recommended />
      <Testimonials />
      <DeliverySection />
    </sorath>
  );
}

export default Home; // ✅ Added default export to resolve the error
