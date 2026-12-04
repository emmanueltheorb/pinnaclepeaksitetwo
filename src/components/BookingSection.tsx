import {ExternalLink, MapPin} from 'lucide-react';
import {BOOKING_FORM_URL, COMPANY_ADDRESS} from '../data/pinnacleData';

export function BookingSection() {
  return (
    <section id="booking" className="py-20 md:py-28 bg-[#f4f7fb]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold text-[#0452a4] mb-2">
              Reserve Your Event Date
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#010719] tracking-tight leading-[1.12] mb-4">
              Book Your Space Today!
            </h2>
            <p className="text-base text-[#5c6473] leading-relaxed">
              Planning a wedding, milestone celebration, or corporate function? Complete our official booking form to secure marquees, seating, lighting, and full logistics support.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-5 text-left">
            <div>
              <h3 className="text-base font-bold text-[#010719] mb-1.5">
                Official Booking Form
              </h3>
              <p className="text-sm text-[#5c6473] leading-relaxed mb-4">
                Submit your event details directly through the Pinnacle Peak Events reservation form for priority scheduling.
              </p>
              <a
                href={BOOKING_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07b2f4]"
              >
                <span>Open Official Booking Form</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-5 border-t border-slate-100 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#0452a4] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-[#020a57] mb-1">
                  Office &amp; Logistics Yard
                </p>
                <p className="text-sm text-[#5c6473] leading-relaxed">{COMPANY_ADDRESS}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
