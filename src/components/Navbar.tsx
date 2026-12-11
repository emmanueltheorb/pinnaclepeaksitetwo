import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import { Link } from 'react-router-dom';

const NAV_LINKS = [
  {label: 'About Us', href: '#about'},
  {label: 'Our Goal', href: '#goal'},
  {label: 'Services', href: '#services'},
  {label: 'Why Choose Us', href: '#why-choose-us'},
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-lg sm:text-xl font-extrabold tracking-tight text-[#010719] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07b2f4]"
          style={{fontFamily: '"Plus Jakarta Sans", sans-serif'}}
        >
          Pinnacle Peak Events
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#020a57] hover:underline underline-offset-4 decoration-[#07b2f4] decoration-2 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07b2f4]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
          to='/booking'
          className='hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07b2f4]'
          >
            Book Your Space
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#010719] hover:bg-slate-100 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07b2f4]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-1"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium text-slate-700 hover:text-[#020a57] border-b border-slate-100 last:border-b-0 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3">
            {/* <a
              href={BOOKING_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="block text-center w-full py-3 px-5 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              Book Your Space
            </a> */}
            <Link
            to='/booking'
            onClick={handleLinkClick}
            className='block text-center w-full py-3 px-5 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer'
            >
              Book Your Space
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
