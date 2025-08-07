import TopSlider from './slider';
import TopmenuSection from './Topmenu-section';

function Home() {
  return (
    <sorath className="home-page overflow-hidden">
      <TopSlider />
      <TopmenuSection />
    </sorath>
  );
}

export default Home; // ✅ Added default export to resolve the error
