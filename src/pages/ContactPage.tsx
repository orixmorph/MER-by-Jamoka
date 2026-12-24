import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Info, Mail, MessageCircle, Phone } from 'lucide-react';
import { FadeReveal, LineReveal } from '../components/Reveal';
import { MediaImage } from '../components/MediaImage';
import { STUDIO_CONTACT, STUDIO_IMAGES } from '../config/media';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  projectLocation: string;
  projectType: string;
  details: string;
}

interface SubmissionResult {
  state: 'idle' | 'submitting' | 'delivered' | 'pending_crm' | 'error';
  message?: string;
  referenceId?: string;
}

const PROJECT_TYPES = [
  'Full Turnkey Villa Development',
  'Architecture & Design',
  'Villa Construction',
  'Interior Architecture & Interior Design',
  'Bespoke Furniture & FF&E',
  'Landscape & Outdoor Living',
  'Project & Development Management',
  'Private Residence Enquiry (e.g. Villa 072)',
];

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  country: '',
  projectLocation: '',
  projectType: PROJECT_TYPES[0],
  details: '',
};

function validateClient(form: FormState): Record<string, string> {
  const errs: Record<string, string> = {};
  if (form.fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errs.email = 'Please enter a valid email address.';
  }
  if (form.phone.trim().length < 6) errs.phone = 'Please enter a valid telephone number.';
  if (form.country.trim().length < 2) errs.country = 'Please enter your country.';
  if (form.projectLocation.trim().length < 2) {
    errs.projectLocation = 'Please specify the project location or city.';
  }
  if (!form.projectType) errs.projectType = 'Please choose a project type.';
  return errs;
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SubmissionResult>({ state: 'idle' });
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormState | null>(null);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setResult({ state: 'idle' });
      return;
    }

    setResult({ state: 'submitting' });
    setErrors({});

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
        }
        setResult({
          state: 'error',
          message:
            data?.message ||
            'Unable to submit your enquiry right now. Please contact our studio directly.',
          referenceId: data?.referenceId,
        });
        return;
      }

      setSubmittedSnapshot({ ...form });

      if (data.crmDelivered) {
        setResult({
          state: 'delivered',
          message: data.message,
          referenceId: data.referenceId,
        });
        setForm(INITIAL_FORM);
      } else {
        setResult({
          state: 'pending_crm',
          message: data.message,
          referenceId: data.referenceId,
        });
      }
    } catch {
      setResult({
        state: 'error',
        message:
          'Unable to reach the enquiry server. Please send your project brief directly via email or WhatsApp.',
      });
    }
  };

  const buildDirectBriefText = () => {
    const src = submittedSnapshot ?? form;
    const lines = [
      `MER by Jamoka — Private Project Enquiry${result.referenceId ? ` (${result.referenceId})` : ''}`,
      `Name: ${src.fullName}`,
      `Email: ${src.email}`,
      `Phone: ${src.phone}`,
      `Country: ${src.country}`,
      `Project Location: ${src.projectLocation}`,
      `Project Type: ${src.projectType}`,
      src.details ? `Details: ${src.details}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const directMailtoHref = `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
    `Project Enquiry — ${form.projectLocation || submittedSnapshot?.projectLocation || 'Private Villa'}`
  )}&body=${encodeURIComponent(buildDirectBriefText())}`;

  const directWhatsappHref = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    buildDirectBriefText()
  )}`;

  const inputBase =
    'w-full border-b border-white/20 bg-transparent py-2 text-sm sm:text-base text-[#F7F5F2] placeholder:text-[#9E968E]/65 transition-colors focus:border-[#D07E8F] focus:outline-none';

  return (
    <div className="bg-[#141211] text-[#F7F5F2]">
      {/* Compact Aligned Page Header so full form sits immediately in view */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-32 pb-7 sm:pb-9 border-b border-white/10">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <FadeReveal>
              <p className="text-sm sm:text-base md:text-lg font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                Private Enquiry
              </p>
            </FadeReveal>
            <LineReveal delay={0.06} className="mt-2">
              <h1 className="font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] font-light leading-[1.06] text-[#F7F5F2]">
                Let&apos;s bring your vision to life.
              </h1>
            </LineReveal>
          </div>
          <FadeReveal delay={0.12} className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-[15px] font-light leading-[1.65] text-[#B8B1A9]">
              Whether you have acquired a plot, are planning a private turnkey villa, or wish
              to discuss bespoke interiors and furniture, our studio welcomes a private
              conversation.
            </p>
          </FadeReveal>
        </div>
      </section>

      {/* Main Split: Form & Direct Studio Contact */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#B8B1A9]"
                  >
                    Full Name <span className="text-[#D07E8F]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Your full name"
                    className={inputBase}
                  />
                  {errors.fullName && (
                    <p className="mt-2 text-xs text-[#D07E8F]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#B8B1A9]"
                  >
                    Email <span className="text-[#D07E8F]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="name@example.com"
                    className={inputBase}
                  />
                  {errors.email && (
                    <p className="mt-2 text-xs text-[#D07E8F]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#B8B1A9]"
                  >
                    Phone <span className="text-[#D07E8F]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+971 50 000 0000"
                    className={inputBase}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#D07E8F]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="country"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#B8B1A9]"
                  >
                    Country <span className="text-[#D07E8F]">*</span>
                  </label>
                  <input
                    id="country"
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    required
                    value={form.country}
                    onChange={(e) => handleChange('country', e.target.value)}
                    placeholder="Country of residence"
                    className={inputBase}
                  />
                  {errors.country && (
                    <p className="mt-1.5 text-xs text-[#D07E8F]">{errors.country}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label
                    htmlFor="projectLocation"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#B8B1A9]"
                  >
                    Project Location <span className="text-[#D07E8F]">*</span>
                  </label>
                  <input
                    id="projectLocation"
                    name="projectLocation"
                    type="text"
                    required
                    value={form.projectLocation}
                    onChange={(e) => handleChange('projectLocation', e.target.value)}
                    placeholder="City, district, or estate"
                    className={inputBase}
                  />
                  {errors.projectLocation && (
                    <p className="mt-2 text-xs text-[#D07E8F]">{errors.projectLocation}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#B8B1A9]"
                  >
                    Project Type <span className="text-[#D07E8F]">*</span>
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    className={`${inputBase} cursor-pointer`}
                  >
                    {PROJECT_TYPES.map((option) => (
                      <option key={option} value={option} className="bg-[#1B1617] text-[#F7F5F2]">
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-2 text-xs text-[#D07E8F]">{errors.projectType}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="details"
                  className="block text-xs font-medium tracking-[0.14em] uppercase text-[#B8B1A9]"
                >
                  Additional Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={3}
                  value={form.details}
                  onChange={(e) => handleChange('details', e.target.value)}
                  placeholder="Share plot size, target timeline, architectural preferences, or residence reference..."
                  className={`${inputBase} resize-y`}
                />
              </div>

              {/* Honest Submission States */}
              {result.state === 'delivered' && (
                <div
                  role="status"
                  className="border border-white/15 bg-[#1B1617] p-6 space-y-2"
                >
                  <div className="flex items-center gap-2.5 text-[#F7F5F2]">
                    <CheckCircle2 className="h-5 w-5 text-[#D07E8F] shrink-0" />
                    <p className="font-serif text-xl font-medium">
                      Enquiry Delivered {result.referenceId ? `· ${result.referenceId}` : ''}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#B8B1A9]">{result.message}</p>
                </div>
              )}

              {result.state === 'pending_crm' && (
                <div
                  role="status"
                  className="border border-[#742A3A]/60 bg-[#1B1617] p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-[#D07E8F] shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <p className="font-serif text-xl font-medium text-[#F7F5F2]">
                        Brief Validated — Direct Dispatch Required{' '}
                        {result.referenceId ? (
                          <span className="font-sans text-xs tabular-nums text-[#D07E8F]">
                            ({result.referenceId})
                          </span>
                        ) : null}
                      </p>
                      <p className="text-sm leading-relaxed text-[#B8B1A9]">
                        {result.message}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={directMailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#742A3A] px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-white hover:bg-[#8B3447] transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Brief via Email</span>
                    </a>
                    <a
                      href={directWhatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F7F5F2] hover:border-white hover:bg-white hover:text-[#141211] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {result.state === 'error' && (
                <div
                  role="alert"
                  className="border border-[#742A3A] bg-[#742A3A]/20 p-5 text-sm text-[#F7F5F2]"
                >
                  {result.message}
                </div>
              )}

              <div className="pt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={result.state === 'submitting'}
                  className="inline-flex min-h-[50px] items-center justify-center bg-[#742A3A] px-10 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors duration-200 hover:bg-[#8B3447] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {result.state === 'submitting' ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                </button>
                <p className="text-xs text-[#9E968E]">
                  All private consultations are held in strict confidence.
                </p>
              </div>
            </form>
          </div>

          {/* Direct Contact Channels & Editorial Plate */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-7">
            <div className="space-y-4 border-t border-white/10 pt-6 lg:border-t-0 lg:pt-0">
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                Direct Channels
              </p>

              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                <a
                  href={STUDIO_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#D07E8F]"
                >
                  <div className="flex items-center gap-3.5">
                    <MessageCircle className="h-4 w-4 text-[#D07E8F]" />
                    <div>
                      <p className="text-xs tracking-[0.12em] uppercase text-[#9E968E]">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 text-base font-light text-[#F7F5F2] group-hover:text-[#D07E8F]">
                        Start a direct conversation
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#9E968E] group-hover:text-[#D07E8F]" />
                </a>

                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#D07E8F]"
                >
                  <div className="flex items-center gap-3.5">
                    <Mail className="h-4 w-4 text-[#D07E8F]" />
                    <div>
                      <p className="text-xs tracking-[0.12em] uppercase text-[#9E968E]">
                        Email
                      </p>
                      <p className="mt-0.5 text-base font-light text-[#F7F5F2] group-hover:text-[#D07E8F]">
                        {STUDIO_CONTACT.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#9E968E] group-hover:text-[#D07E8F]" />
                </a>

                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#D07E8F]"
                >
                  <div className="flex items-center gap-3.5">
                    <Phone className="h-4 w-4 text-[#D07E8F]" />
                    <div>
                      <p className="text-xs tracking-[0.12em] uppercase text-[#9E968E]">
                        Telephone
                      </p>
                      <p className="mt-0.5 text-base font-light text-[#F7F5F2] tabular-nums group-hover:text-[#D07E8F]">
                        {STUDIO_CONTACT.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#9E968E] group-hover:text-[#D07E8F]" />
                </a>
              </div>

              <div className="pt-2 text-sm text-[#B8B1A9] space-y-1">
                <p className="text-xs tracking-[0.12em] uppercase text-[#9E968E]">Studio</p>
                <p className="text-[#F7F5F2]">{STUDIO_CONTACT.location}</p>
                <p className="text-xs">Private studio appointments by arrangement.</p>
              </div>
            </div>

            <MediaImage
              src={STUDIO_IMAGES.bespokeFurniture}
              alt="MER by Jamoka studio consultation atmosphere and bespoke dining table"
              aspectClassName="aspect-[4/3]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
