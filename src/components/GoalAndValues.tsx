import {GOAL_CONTENT} from '../data/pinnacleData';
import {SafeImage} from './SafeImage';

export function GoalAndValues() {
  return (
    <section id="goal" className="pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 bg-[#f4f7fb] rounded-[20px] p-5 sm:p-8 lg:p-10 border border-[#010719]/6 items-stretch">
          {/* Left: Goal Image Container with readable gradient scrim */}
          <div className="relative rounded-xl overflow-hidden min-h-[300px] sm:min-h-[380px] lg:min-h-[440px]">
            <SafeImage
              src={GOAL_CONTENT.image.src}
              alt={GOAL_CONTENT.image.alt}
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#010719]/80 via-[#010719]/30 to-[#010719]/10 pointer-events-none"
            />
            <div className="absolute inset-x-0 top-0 p-6 sm:p-8 lg:p-10">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white leading-[1.12] tracking-tight">
                {GOAL_CONTENT.heading}
              </h2>
            </div>
          </div>

          {/* Right: Goal Statement + Values & Value Proposition */}
          <div className="flex flex-col justify-center py-2 lg:py-3">
            <p className="text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[#010719] leading-[1.35] pb-6 mb-8 border-b border-[#010719]/10">
              {GOAL_CONTENT.statement}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 lg:gap-10">
              <div className="sm:col-span-5">
                <h3 className="text-sm font-bold text-[#020a57] mb-3.5">
                  Our Values
                </h3>
                <ul className="space-y-2.5">
                  {GOAL_CONTENT.values.map((value) => (
                    <li
                      key={value}
                      className="flex items-start gap-3 text-[15px] text-[#0f172a]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-2.5 h-0.5 bg-[#07b2f4] shrink-0"
                      />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-7">
                <h3 className="text-sm font-bold text-[#020a57] mb-3.5">
                  Value Proposition
                </h3>
                <ul className="space-y-2.5">
                  {GOAL_CONTENT.valueProposition.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] text-[#0f172a]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-2.5 h-0.5 bg-[#07b2f4] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
