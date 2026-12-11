import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Check, CheckCircle2, Loader2 } from 'lucide-react';
import { COMPANY_ADDRESS } from '../data/pinnacleData';

interface BookingFormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  guestCount: string;
  servicesRequired: string[];
  rentalDetails: string;
  additionalInfo: string;
  referralSource: string;
}

const INITIAL_STATE: BookingFormState = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  eventType: '',
  eventDate: '',
  eventLocation: '',
  guestCount: '',
  servicesRequired: [],
  rentalDetails: '',
  additionalInfo: '',
  referralSource: '',
};

const EVENT_TYPES = [
  'Corporate',
  'Traditional',
  'Marriage / Weddings',
  'Socials',
];

const SERVICE_OPTIONS = [
  'Event Management and Planning',
  'Rentals',
  'Décor',
];

const REFERRAL_SOURCES = [
  'Facebook',
  'Instagram',
  'Referral',
  'Google Search',
  'Other',
];

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

export default function BookingForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<BookingFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [redirectSeconds, setRedirectSeconds] = useState(4);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (status !== 'success') return;

    const interval = window.setInterval(() => {
      setRedirectSeconds((prev) => (prev > 1 ? prev - 1 : 1));
    }, 1000);

    const timer = window.setTimeout(() => {
      navigate('/');
    }, 4000);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
  }, [status, navigate]);

  const clearFieldError = (field: keyof BookingFormState) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const toggleService = (service: string) => {
    setFormData((prev) => {
      const exists = prev.servicesRequired.includes(service);
      return {
        ...prev,
        servicesRequired: exists
          ? prev.servicesRequired.filter((item) => item !== service)
          : [...prev.servicesRequired, service],
      };
    });
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.eventType) {
      nextErrors.eventType = 'Please select your type of event.';
    }

    if (!formData.eventDate) {
      nextErrors.eventDate = 'Please select your proposed event date.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) {
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setRedirectSeconds(4);
        setStatus('success');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const data = await response.json().catch(() => null);
        setServerError(
          data?.error || 'We could not send your booking request right now. Please try again.'
        );
        setStatus('error');
      }
    } catch {
      setServerError(
        'Network error while submitting your booking request. Please check your connection and try again.'
      );
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fb] text-[#010719]">
      {/* Consistent Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="text-lg sm:text-xl font-extrabold tracking-tight text-[#010719] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07b2f4]"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            Pinnacle Peak Events
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#020a57] hover:text-[#0452a4] transition-colors whitespace-nowrap shrink-0 py-2 px-3 rounded-lg hover:bg-slate-100/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07b2f4]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-14 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto">
          {status === 'success' ? (
            <section
              aria-live="polite"
              className="bg-white rounded-2xl border border-slate-200/80 p-7 sm:p-10 text-center space-y-6"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-[#07b2f4]/15 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-[#0452a4]" aria-hidden="true" />
              </div>

              <div className="space-y-2.5 max-w-lg mx-auto">
                <p className="text-sm font-semibold text-[#0452a4]">
                  Booking Request Submitted
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#010719] tracking-tight">
                  Thank you, {formData.fullName}!
                </h1>
                <p className="text-base text-[#5c6473] leading-relaxed">
                  Your event booking details have been received by the Pinnacle Peak Events team. We will review your requirements and reach out shortly.
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left p-5 rounded-xl bg-[#f4f7fb] border border-slate-200/70 text-sm max-w-lg mx-auto">
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Event Type</dt>
                  <dd className="font-semibold text-[#010719] mt-0.5">{formData.eventType}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Proposed Date</dt>
                  <dd className="font-semibold text-[#010719] mt-0.5 tabular-nums">
                    {formData.eventDate}
                  </dd>
                </div>
                {formData.servicesRequired.length > 0 && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-slate-500">Services Requested</dt>
                    <dd className="font-medium text-[#010719] mt-0.5">
                      {formData.servicesRequired.join(' · ')}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="space-y-3 pt-2">
                <p className="text-xs text-[#5c6473] tabular-nums">
                  Returning to the home screen in {redirectSeconds}s…
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07b2f4]"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Return to Home Now</span>
                </button>
              </div>
            </section>
          ) : (
            <>
              {/* Form Page Heading */}
              <div className="mb-8">
                <p className="text-sm font-semibold text-[#0452a4] mb-2">
                  Official Reservation Form
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#010719] tracking-tight leading-[1.12] mb-3">
                  PINNACLE PEAK EVENTS
                </h1>
                <p className="text-base text-[#5c6473] leading-relaxed">
                  Share your event details, preferred date, and service requirements below. Our coordination team will review your submission and follow up promptly.
                </p>
                <p className="mt-3 text-xs font-medium text-[#5c6473]">
                  <span className="text-red-600 font-semibold">*</span> Indicates required question
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-200/80"
              >
                {/* SECTION 1: CLIENT DETAILS */}
                <fieldset className="p-6 sm:p-8 space-y-5">
                  <legend className="sr-only">Section 1: Client Information</legend>
                  <div>
                    <p className="text-xs font-semibold text-[#0452a4] mb-1">01. Client Information</p>
                    <h2 className="text-xl font-bold text-[#010719]">Contact Details</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block text-sm font-semibold text-[#010719] mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData((p) => ({ ...p, fullName: e.target.value }));
                          clearFieldError('fullName');
                        }}
                        placeholder="Enter your full name"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email-address"
                        className="block text-sm font-semibold text-[#010719] mb-1.5"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="email-address"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((p) => ({ ...p, email: e.target.value }));
                          clearFieldError('email');
                        }}
                        placeholder="name@example.com"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone-number"
                        className="block text-sm font-semibold text-[#010719] mb-1.5"
                      >
                        Phone Number / WhatsApp Number
                      </label>
                      <input
                        id="phone-number"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="e.g. +234 800 000 0000"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="company-org"
                        className="block text-sm font-semibold text-[#010719] mb-1.5"
                      >
                        Company / Organisation (if applicable)
                      </label>
                      <input
                        id="company-org"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                        placeholder="Company or organisation name"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* SECTION 2: EVENT DETAILS */}
                <fieldset className="p-6 sm:p-8 space-y-5">
                  <legend className="sr-only">Section 2: Event Details</legend>
                  <div>
                    <p className="text-xs font-semibold text-[#0452a4] mb-1">02. Event Details</p>
                    <h2 className="text-xl font-bold text-[#010719]">Tell Us About Your Event</h2>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#010719] mb-2.5">
                      Type of Event <span className="text-red-600">*</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {EVENT_TYPES.map((type) => {
                        const selected = formData.eventType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => {
                              setFormData((p) => ({ ...p, eventType: type }));
                              clearFieldError('eventType');
                            }}
                            aria-pressed={selected}
                            className={`min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors duration-150 cursor-pointer text-left ${
                              selected
                                ? 'bg-[#020a57] text-white border-[#020a57]'
                                : 'bg-white text-[#0f172a] border-slate-300 hover:border-[#0452a4]'
                            }`}
                          >
                            <span>{type}</span>
                            <span
                              aria-hidden="true"
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                selected ? 'border-[#07b2f4] bg-[#07b2f4]' : 'border-slate-300'
                              }`}
                            >
                              {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#010719]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.eventType && (
                      <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                        {errors.eventType}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="event-date"
                        className="block text-sm font-semibold text-[#010719] mb-1.5"
                      >
                        Proposed Event Date <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="event-date"
                        type="date"
                        required
                        value={formData.eventDate}
                        onChange={(e) => {
                          setFormData((p) => ({ ...p, eventDate: e.target.value }));
                          clearFieldError('eventDate');
                        }}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25 tabular-nums"
                      />
                      {errors.eventDate && (
                        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                          {errors.eventDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="event-location"
                        className="block text-sm font-semibold text-[#010719] mb-1.5"
                      >
                        Location of Event
                      </label>
                      <input
                        id="event-location"
                        type="text"
                        value={formData.eventLocation}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, eventLocation: e.target.value }))
                        }
                        placeholder="Venue or city"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guest-count"
                        className="block text-sm font-semibold text-[#010719] mb-1.5"
                      >
                        Estimated Number of Guests
                      </label>
                      <input
                        id="guest-count"
                        type="number"
                        min={1}
                        value={formData.guestCount}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, guestCount: e.target.value }))
                        }
                        placeholder="e.g. 250"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25 tabular-nums"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* SECTION 3: SERVICE REQUIRED */}
                <fieldset className="p-6 sm:p-8 space-y-5">
                  <legend className="sr-only">Section 3: Service Required</legend>
                  <div>
                    <p className="text-xs font-semibold text-[#0452a4] mb-1">03. Service Required</p>
                    <h2 className="text-xl font-bold text-[#010719]">
                      Services &amp; Additional Preferences
                    </h2>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#010719] mb-2.5">
                      Which of our services do you require?
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {SERVICE_OPTIONS.map((service) => {
                        const checked = formData.servicesRequired.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            aria-pressed={checked}
                            className={`min-h-[44px] flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors duration-150 cursor-pointer text-left ${
                              checked
                                ? 'bg-[#020a57] text-white border-[#020a57]'
                                : 'bg-white text-[#0f172a] border-slate-300 hover:border-[#0452a4]'
                            }`}
                          >
                            <span>{service}</span>
                            <span
                              aria-hidden="true"
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'border-[#07b2f4] bg-[#07b2f4] text-[#010719]'
                                  : 'border-slate-300'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rental-details"
                      className="block text-sm font-semibold text-[#010719] mb-1.5"
                    >
                      If you require our rental services, please provide details of the items you want and quantity
                    </label>
                    <textarea
                      id="rental-details"
                      rows={3}
                      value={formData.rentalDetails}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, rentalDetails: e.target.value }))
                      }
                      placeholder="e.g. 200 Dior chairs, 20 round banquet tables, 1 marquee tent..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="additional-info"
                      className="block text-sm font-semibold text-[#010719] mb-1.5"
                    >
                      Do you have any special request or additional info?
                    </label>
                    <textarea
                      id="additional-info"
                      rows={3}
                      value={formData.additionalInfo}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, additionalInfo: e.target.value }))
                      }
                      placeholder="Share colour themes, setup timing, lighting preferences, or venue notes..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-[#010719] placeholder:text-slate-400 focus:outline-none focus:border-[#0452a4] focus:ring-2 focus:ring-[#07b2f4]/25"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#010719] mb-2.5">
                      How did you hear about us?
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {REFERRAL_SOURCES.map((source) => {
                        const selected = formData.referralSource === source;
                        return (
                          <button
                            key={source}
                            type="button"
                            onClick={() =>
                              setFormData((p) => ({
                                ...p,
                                referralSource: p.referralSource === source ? '' : source,
                              }))
                            }
                            aria-pressed={selected}
                            className={`min-h-[42px] px-4 py-2 rounded-lg border text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                              selected
                                ? 'bg-[#020a57] text-white border-[#020a57]'
                                : 'bg-white text-[#0f172a] border-slate-300 hover:border-[#0452a4]'
                            }`}
                          >
                            {source}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </fieldset>

                {/* Submission Footer */}
                <div className="p-6 sm:p-8 bg-[#f8fafc] rounded-b-2xl space-y-4">
                  {status === 'error' && serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#020a57] hover:bg-[#0452a4] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07b2f4]"
                    >
                      {status === 'loading' && (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      )}
                      <span>
                        {status === 'loading' ? 'Submitting Request...' : 'Submit Booking Request'}
                      </span>
                    </button>

                    <p className="text-xs text-[#5c6473]">
                      {COMPANY_ADDRESS}
                    </p>
                  </div>
                </div>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
