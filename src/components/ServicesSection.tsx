import {useState} from 'react';
import {ArrowUpRight, Check, X} from 'lucide-react';
import {SERVICES_LIST, type ServiceItem} from '../data/pinnacleData';
import {SafeImage} from './SafeImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export function ServicesSection({onSelectServiceForBooking}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="pb-20 md:pb-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <p className="text-sm font-semibold text-[#0452a4] mb-2">
            What We Deliver
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#010719] tracking-tight mb-4">
            OUR SERVICES
          </h2>
          <p className="text-base text-[#5c6473]">
            Comprehensive event logistics, rentals, lighting, and venue styling—coordinated with precision from setup to teardown.
          </p>
        </div>

        {/* Preserves the centered 3+2 wrap layout from .services-grid */}
        <div className="flex flex-wrap justify-center gap-8 lg:gap-10">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.7rem)] max-w-[400px] flex flex-col group"
            >
              <button
                type="button"
                onClick={() => setActiveService(service)}
                className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07b2f4] rounded-xl cursor-pointer"
              >
                <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 aspect-[16/10] mb-4">
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-3 px-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-semibold tabular-nums text-[#0452a4] shrink-0">
                      {service.index}.
                    </span>
                    <h3 className="text-base font-semibold text-[#010719] group-hover:text-[#0452a4] transition-colors duration-150 leading-snug">
                      {service.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#0452a4] shrink-0 transition-colors duration-150"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 px-1 text-sm text-[#5c6473] leading-relaxed">
                  {service.description}
                </p>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010719]/60 backdrop-blur-xs"
          onClick={() => setActiveService(null)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-slate-100">
              <SafeImage
                src={activeService.image}
                alt={activeService.alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-[#010719]/75 text-white hover:bg-[#010719] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold text-[#0452a4] mb-1.5">
                Service {activeService.index}
              </p>
              <h3
                id="service-modal-title"
                className="text-xl sm:text-2xl font-bold text-[#010719] mb-3"
              >
                {activeService.title}
              </h3>
              <p className="text-sm sm:text-base text-[#5c6473] leading-relaxed mb-5">
                {activeService.description}
              </p>
              <ul className="space-y-2 mb-7">
                {activeService.highlights.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-[#0f172a]">
                    <Check className="w-4 h-4 text-[#07b2f4] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#010719] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeService.title;
                    setActiveService(null);
                    onSelectServiceForBooking(title);
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request This Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
