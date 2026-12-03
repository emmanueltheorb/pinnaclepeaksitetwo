import {ArrowRight} from 'lucide-react';
import {WHY_CHOOSE_US} from '../data/pinnacleData';

interface WhyChooseUsProps {
  onBookClick: () => void;
}

export function WhyChooseUs({onBookClick}: WhyChooseUsProps) {
  return (
    <section id="why-choose-us" className="bg-[#010719] text-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-[#07b2f4] mb-2">
              The Pinnacle Peak Standard
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.12] mb-5">
              WHY CHOOSE US
            </h2>
            <p className="text-base text-slate-300 leading-relaxed mb-8 max-w-md">
              We combine well-maintained event essentials with disciplined logistics and on-site management so every celebration or corporate gathering unfolds without friction.
            </p>
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#010719] bg-[#07b2f4] hover:bg-[#38c4fa] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Book Your Space Today</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Right 7-Pillar Editorial Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-white/15">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.index}
                className="py-7 sm:px-6 border-b border-white/15 sm:odd:border-r sm:odd:pl-0 sm:even:pr-0 flex flex-col justify-between gap-3"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-semibold tabular-nums text-[#07b2f4] shrink-0">
                    {item.index}
                  </span>
                  <h3 className="text-lg font-semibold tracking-wide text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed pl-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
