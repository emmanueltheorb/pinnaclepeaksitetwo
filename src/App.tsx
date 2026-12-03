import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {AboutHero} from './components/AboutHero';
import {GoalAndValues} from './components/GoalAndValues';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseUs} from './components/WhyChooseUs';
import {BookingSection} from './components/BookingSection';
import {Footer} from './components/Footer';

export function App() {
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectServiceForBooking = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToBooking();
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#010719]">
      <Navbar onBookClick={scrollToBooking} />
      <main className="flex-1">
        <AboutHero onBookClick={scrollToBooking} />
        <GoalAndValues />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <WhyChooseUs onBookClick={scrollToBooking} />
        <BookingSection preselectedService={preselectedService} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
