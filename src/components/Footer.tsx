import {ExternalLink, Facebook, Instagram, MapPin} from 'lucide-react';
import {
  COMPANY_ADDRESS,
  SERVICES_LIST,
  SOCIAL_LINKS,
} from '../data/pinnacleData';
import { Link } from 'react-router-dom';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#010719] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              className="inline-block text-xl font-extrabold tracking-tight text-white"
              style={{fontFamily: '"Plus Jakarta Sans", sans-serif'}}
            >
              Pinnacle Peak Events
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Event service and logistics company committed to delivering exceptional service through quality, efficiency, professionalism, and integrity.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinnacle Peak Events on Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#07b2f4]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinnacle Peak Events on Facebook"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white transition-colors whitespace-nowrap"
              >
                <Facebook className="w-4 h-4 text-[#07b2f4]" aria-hidden="true" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-sm font-bold text-white">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="hover:text-[#07b2f4] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#goal" className="hover:text-[#07b2f4] transition-colors">
                  Our Goal &amp; Values
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#07b2f4] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-[#07b2f4] transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <Link
                to="/booking"
                className="hover:text-[#07b2f4] transition-colors"
                >
                  Book Your Space
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Mirror */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-bold text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#07b2f4] transition-colors leading-snug block"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Booking */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white">
              Visit &amp; Book
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#07b2f4] shrink-0 mt-1" aria-hidden="true" />
              <address className="not-italic">{COMPANY_ADDRESS}</address>
            </div>
            {/* <a
              href={BOOKING_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#07b2f4] hover:text-[#38c4fa] transition-colors"
            >
              <span>Book Your Space Today</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a> */}

            <Link
            to="/booking"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#07b2f4] hover:text-[#38c4fa] transition-colors"
            >
              <span>Book Your Space Today</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {year} Pinnacle Peak Events. All rights reserved.</p>
          <p>Effurun, Delta State · Event Services &amp; Logistics</p>
        </div>
      </div>
    </footer>
  );
}
