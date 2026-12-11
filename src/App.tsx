import { Navbar } from "./components/Navbar";
import { AboutHero } from "./components/AboutHero";
import { GoalAndValues } from "./components/GoalAndValues";
import { ServicesSection } from "./components/ServicesSection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { BookingSection } from "./components/BookingSection";
import { Footer } from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import BookingForm from './components/BookingForm';

export function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div
            id="top"
            className="min-h-screen flex flex-col bg-white text-[#010719]"
          >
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
        }
      />

      <Route path="/booking" element={<BookingForm />} />
    </Routes>
  );
}

export default App;
