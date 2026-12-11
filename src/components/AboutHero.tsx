import { ArrowRight } from "lucide-react";
import { ABOUT_CONTENT, BOOKING_FORM_URL } from "../data/pinnacleData";
import { SafeImage } from "./SafeImage";
import { Link } from "react-router-dom";

export function AboutHero() {
  return (
    <section id="about" className="pt-10 pb-16 md:pt-14 md:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: Hero Copy + 2-up Secondary Showcase Images (matches user's .about-us layout) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 order-2 lg:order-1">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left pt-2">
              <p className="text-sm font-semibold text-[#0452a4] mb-2.5">
                Event Service &amp; Logistics · Effurun, Delta State
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#010719] leading-[1.08] mb-5">
                {ABOUT_CONTENT.heading}
              </h1>
              <p className="text-base sm:text-[17px] leading-[1.7] text-[#201f23] max-w-xl mb-7">
                {ABOUT_CONTENT.lead}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                {/* <a
                  href={BOOKING_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07b2f4]"
                >
                  <span>Book Your Space Today</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a> */}

                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07b2f4]"
                >
                  <span>Book Your Space Today</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href="#services"
                  className="inline-flex items-center px-4 py-3 text-sm font-semibold text-[#020a57] hover:text-[#0452a4] underline underline-offset-4 decoration-[#07b2f4] decoration-2 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Explore Our Services
                </a>
              </div>
            </div>

            {/* Two side-by-side detail frames preserving .about-image-row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {ABOUT_CONTENT.heroSecondaryImages.map((img) => (
                <div
                  key={img.src}
                  className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 aspect-[4/3]"
                >
                  <SafeImage
                    src={img.src}
                    alt={img.alt}
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Dominant Hero Visual preserving .about-us-image */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex">
            <div className="w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 aspect-[4/3] lg:aspect-auto lg:min-h-[500px]">
              <SafeImage
                src={ABOUT_CONTENT.heroMainImage.src}
                alt={ABOUT_CONTENT.heroMainImage.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Extended About Narrative preserving .more-about-text */}
        <div className="mt-14 md:mt-20 max-w-3xl mx-auto text-center">
          <p className="text-base sm:text-[17px] font-medium leading-[1.75] text-[#010719]">
            {ABOUT_CONTENT.extended}
          </p>
        </div>
      </div>
    </section>
  );
}
