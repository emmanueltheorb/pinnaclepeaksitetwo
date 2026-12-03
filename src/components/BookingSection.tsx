import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, ExternalLink, MapPin} from 'lucide-react';
import {BOOKING_FORM_URL, COMPANY_ADDRESS, SERVICES_LIST} from '../data/pinnacleData';

interface BookingSectionProps {
  preselectedService: string | null;
}

interface BookingFormState {
  fullName: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount: string;
  selectedServices: string[];
  notes: string;
}

const INITIAL_FORM: BookingFormState = {
  fullName: '',
  email: '',
  phone: '',
  eventDate: '',
  guestCount: '',
  selectedServices: [],
  notes: '',
};

export function BookingSection({preselectedService}: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedSummary, setSubmittedSummary] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    setForm((prev) => {
      if (prev.selectedServices.includes(preselectedService)) return prev;
      return {
        ...prev,
        selectedServices: [...prev.selectedServices, preselectedService],
      };
    });
    setSubmittedSummary(null);
  }, [preselectedService]);

  const toggleService = (title: string) => {
    setForm((prev) => {
      const exists = prev.selectedServices.includes(title);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((item) => item !== title)
          : [...prev.selectedServices, title],
      };
    });
    if (errors.selectedServices) {
      setErrors((prev) => ({...prev, selectedServices: undefined}));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your name or organization.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.eventDate) {
      nextErrors.eventDate = 'Please select your preferred event date.';
    }
    if (form.selectedServices.length === 0) {
      nextErrors.selectedServices = 'Select at least one service needed for your event.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedSummary({...form});
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedSummary(null);
  };

  return (
    <section id="booking" className="py-20 md:py-28 bg-[#f4f7fb]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Official Booking CTA & Location */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <p className="text-sm font-semibold text-[#0452a4] mb-2">
                Reserve Your Event Date
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#010719] tracking-tight leading-[1.12] mb-4">
                Book Your Space Today!
              </h2>
              <p className="text-base text-[#5c6473] leading-relaxed">
                Planning a wedding, milestone celebration, or corporate function? Complete our official booking form or prepare your event brief here to secure marquees, seating, lighting, and full logistics support.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5">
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

          {/* Right Column: Interactive Quick Event Brief Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 lg:p-10">
            {submittedSummary ? (
              <div className="py-4 space-y-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-6 h-6 text-[#0452a4] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-[#010719]">
                      Event Brief Prepared for {submittedSummary.fullName}
                    </h3>
                    <p className="text-sm text-[#5c6473] mt-1 leading-relaxed">
                      Your service selections and event details are ready. Proceed to our official booking form to finalize your reservation with our coordination team.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-[#f4f7fb] border border-slate-200/70 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Preferred Date
                    </dt>
                    <dd className="font-medium text-[#010719] mt-0.5 tabular-nums">
                      {submittedSummary.eventDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Estimated Guests
                    </dt>
                    <dd className="font-medium text-[#010719] mt-0.5 tabular-nums">
                      {submittedSummary.guestCount || 'To be confirmed'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-slate-500">
                      Selected Services
                    </dt>
                    <dd className="font-medium text-[#010719] mt-1">
                      {submittedSummary.selectedServices.join(' · ')}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={BOOKING_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Complete Official Booking Form</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 text-sm font-semibold text-slate-600 hover:text-[#010719] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#010719]">
                    Quick Event Inquiry
                  </h3>
                  <p className="text-sm text-[#5c6473] mt-1">
                    Select the services you need and outline your event date to prepare your booking request.
                  </p>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#010719] mb-2.5">
                    Services Needed
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SERVICES_LIST.map((service) => {
                      const active = form.selectedServices.includes(service.title);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.title)}
                          aria-pressed={active}
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-sm font-medium transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#020a57] text-white border-[#020a57]'
                              : 'bg-white text-[#0f172a] border-slate-200 hover:border-[#0452a4]'
                          }`}
                        >
                          {service.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                  {errors.selectedServices && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.selectedServices}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-[#010719] mb-1.5"
                    >
                      Full Name / Organization
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((p) => ({...p, fullName: e.target.value}));
                        if (errors.fullName) setErrors((p) => ({...p, fullName: undefined}));
                      }}
                      placeholder="e.g. Amaka Okafor"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-sm font-semibold text-[#010719] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((p) => ({...p, email: e.target.value}));
                        if (errors.email) setErrors((p) => ({...p, email: undefined}));
                      }}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-[#010719] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((p) => ({...p, phone: e.target.value}));
                        if (errors.phone) setErrors((p) => ({...p, phone: undefined}));
                      }}
                      placeholder="+234 800 000 0000"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-semibold text-[#010719] mb-1.5"
                      >
                        Event Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => {
                          setForm((p) => ({...p, eventDate: e.target.value}));
                          if (errors.eventDate) setErrors((p) => ({...p, eventDate: undefined}));
                        }}
                        className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                      />
                      {errors.eventDate && (
                        <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                          {errors.eventDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-sm font-semibold text-[#010719] mb-1.5"
                      >
                        Est. Guests
                      </label>
                      <input
                        id="booking-guests"
                        type="number"
                        min={1}
                        value={form.guestCount}
                        onChange={(e) =>
                          setForm((p) => ({...p, guestCount: e.target.value}))
                        }
                        placeholder="250"
                        className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25 tabular-nums"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-[#010719] mb-1.5"
                  >
                    Venue &amp; Event Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((p) => ({...p, notes: e.target.value}))}
                    placeholder="Share your venue location, marquee size, or décor preferences..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07b2f4]"
                  >
                    Prepare Booking Request
                  </button>
                  <span className="text-xs text-[#5c6473]">
                    Instant validation · No account required
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
