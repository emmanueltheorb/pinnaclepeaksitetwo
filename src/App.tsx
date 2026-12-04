import {Navbar} from './components/Navbar';
import {AboutHero} from './components/AboutHero';
import {GoalAndValues} from './components/GoalAndValues';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseUs} from './components/WhyChooseUs';
import {BookingSection} from './components/BookingSection';
import {Footer} from './components/Footer';

export function App() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#010719]">
      <Navbar />
      <main className="flex-1">
        <AboutHero />
        <GoalAndValues />
        <ServicesSection />
        <WhyChooseUs />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
