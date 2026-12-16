import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/workshopData';
import { QuoteEstimator, type EstimatePayload } from '../components/QuoteEstimator';
import { Reveal } from '../components/Reveal';

const CONTACT_METHODS = ['Phone Call', 'WhatsApp', 'Email'] as const;
const URGENCY_LEVELS = ['Standard Timeline', 'Urgent / Repair'] as const;

export function ContactPage() {
  const location = useLocation();
  const stateEstimate = (location.state as { estimate?: EstimatePayload } | null)
    ?.estimate;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [contactMethod, setContactMethod] =
    useState<(typeof CONTACT_METHODS)[number]>('Phone Call');
  const [urgency, setUrgency] =
    useState<(typeof URGENCY_LEVELS)[number]>('Standard Timeline');
  const [area, setArea] = useState('Pardi / Lakeside / Pokhara-17');
  const [message, setMessage] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filledCount =
    (fullName.trim() ? 1 : 0) +
    (phone.trim() ? 1 : 0) +
    (service ? 1 : 0) +
    (message.trim() ? 1 : 0);

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const applyEstimateToForm = (est: EstimatePayload) => {
    const budgetText =
      est.minNpr > 0
        ? `NPR ${est.minNpr.toLocaleString()} – ${est.maxNpr.toLocaleString()} (${est.estimatedDays})`
        : est.estimatedDays;
    const summary = `Attached Cost Estimate:\n- Type: ${est.serviceType}\n- Material: ${est.material}\n- Size: ${est.quantity} ${est.unitLabel}\n- Finish: ${est.finish}\n- Estimated Budget: ${budgetText}\n\nAdditional notes: `;
    setMessage(summary);
    setSubmitted(false);
    document
      .getElementById('quote-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (stateEstimate) {
      applyEstimateToForm(stateEstimate);
    }
  }, [stateEstimate]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !acceptedTerms) return;
    setSubmitted(true);
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="border-b border-[#F8F8F5]/14 bg-[#14161A] pt-36 pb-14 text-[#F8F8F5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
            <span className="mw-lamp" />
            <span>
              <Link to="/" className="text-[#F8F8F5]/55 hover:text-white">
                Home
              </Link>{' '}
              / Contact
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            Get your price in <span className="mw-amb">24 hours.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F8F8F5]/70 sm:text-lg">
            Estimate your cost below or send your details for a free measurement visit
            in Pokhara.
          </p>

          <div className="mt-10 grid gap-4 border-t border-[#F8F8F5]/14 pt-6 font-mono text-xs uppercase tracking-[0.1em] sm:grid-cols-3">
            <div>
              <span className="text-[#FFB000]">24h Response</span> — Clear NPR quote
            </div>
            <div>
              <span className="text-[#FFB000]">Free Site Visit</span> — Across Pokhara
            </div>
            <div>
              <span className="text-[#FFB000]">Pardi-17 Shop</span> — Sun–Fri 7am–6:30pm
            </div>
          </div>
        </div>
      </section>

      {/* Dark Industrial Cost Estimator */}
      <section className="bg-[#101215] py-16 text-[#F8F8F5]">
        <Reveal className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <QuoteEstimator onApplyEstimate={applyEstimateToForm} />
        </Reveal>
      </section>

      {/* Diagonal Section Cut -> Sticky Job Ticket + Interactive Quote Form */}
      <section className="mw-diag-cut border-t-2 border-[#FFB000] bg-[#14161A] py-20 text-[#F8F8F5]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          {/* Left Sticky Summary & Contact Cards */}
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215] p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#F8F8F5]/12 pb-4">
                <div className="flex items-center gap-2">
                  <span className="mw-lamp" />
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFB000]">
                    Job Ticket Summary
                  </span>
                </div>
                <span className="rounded-[3px] bg-[#FFB000] px-2 py-0.5 font-mono text-[11px] font-bold text-[#14161A]">
                  {filledCount} / 4 FILLED
                </span>
              </div>

              <dl className="mt-5 space-y-3 font-mono text-xs">
                <div className="flex justify-between border-b border-[#F8F8F5]/10 pb-2">
                  <dt className="text-[#F8F8F5]/55">01 Client</dt>
                  <dd className="text-[#F8F8F5]">{fullName || '—'}</dd>
                </div>
                <div className="flex justify-between border-b border-[#F8F8F5]/10 pb-2">
                  <dt className="text-[#F8F8F5]/55">02 Contact</dt>
                  <dd className="text-[#F8F8F5]">
                    {phone || '—'} ({contactMethod})
                  </dd>
                </div>
                <div className="flex justify-between border-b border-[#F8F8F5]/10 pb-2">
                  <dt className="text-[#F8F8F5]/55">03 Service</dt>
                  <dd className="text-[#FFB000]">{service}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#F8F8F5]/55">04 Priority</dt>
                  <dd className="text-[#F8F8F5]">{urgency}</dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-[#F8F8F5]/12 pt-5">
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#F8F8F5]/55">
                  What happens next
                </div>
                <ol className="mt-3 space-y-2 text-xs text-[#F8F8F5]/75">
                  <li>01. Our workshop team reviews your request within 24 hours.</li>
                  <li>02. Free measurement visit scheduled in Pokhara if needed.</li>
                  <li>03. Written NPR quote with steel thickness and delivery date.</li>
                </ol>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={COMPANY_INFO.phoneHref}
                onMouseMove={handleSpotlightMove}
                className="mw-card-hover mw-spotlight flex items-center gap-4 rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215] p-4"
              >
                <Phone className="h-5 w-5 text-[#FFB000]" aria-hidden="true" />
                <div>
                  <div className="font-mono text-[11px] uppercase text-[#F8F8F5]/55">
                    Phone / Call Directly
                  </div>
                  <div className="font-mono text-sm font-semibold">
                    {COMPANY_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleSpotlightMove}
                className="mw-card-hover mw-spotlight flex items-center gap-4 rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215] p-4"
              >
                <MessageSquare
                  className="h-5 w-5 text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-[11px] uppercase text-[#F8F8F5]/55">
                    WhatsApp Photo Quote
                  </div>
                  <div className="text-sm font-semibold">
                    Send Design or Gate Photo on WhatsApp
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                onMouseMove={handleSpotlightMove}
                className="mw-card-hover mw-spotlight flex items-center gap-4 rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215] p-4"
              >
                <Mail className="h-5 w-5 text-[#FFB000]" aria-hidden="true" />
                <div>
                  <div className="font-mono text-[11px] uppercase text-[#F8F8F5]/55">
                    Email
                  </div>
                  <div className="text-sm font-semibold">{COMPANY_INFO.email}</div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-[5px] border border-[#F8F8F5]/14 bg-[#101215] p-4 text-xs text-[#F8F8F5]/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB000]" aria-hidden="true" />
                <div>
                  <div>{COMPANY_INFO.address}</div>
                  <div className="mt-1 flex items-center gap-1.5 text-[#F8F8F5]/50">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{COMPANY_INFO.hours}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Glossy Workshop Quote Ticket Form */}
          <div
            id="quote-form"
            className="relative overflow-hidden rounded-[10px] border border-white/15 bg-[#0D0F13]/85 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl sm:p-8 lg:col-span-7"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
              aria-hidden="true"
            />
            <span className="pointer-events-none absolute left-2.5 top-2 font-mono text-[10px] text-[#FFB000]/45">
              ┌
            </span>
            <span className="pointer-events-none absolute right-2.5 top-2 font-mono text-[10px] text-[#FFB000]/45">
              ┐
            </span>
            <span className="pointer-events-none absolute bottom-2 left-2.5 font-mono text-[10px] text-[#FFB000]/45">
              └
            </span>
            <span className="pointer-events-none absolute bottom-2 right-2.5 font-mono text-[10px] text-[#FFB000]/45">
              ┘
            </span>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="mw-lamp" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#F8F8F5]/85">
                  Workshop Quote Ticket
                </span>
                <span className="hidden rounded-[2px] border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#F8F8F5]/45 sm:inline">
                  KG-RFQ
                </span>
              </div>
              <span className="rounded-[3px] bg-[#FFB000] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#14161A] shadow-[0_0_16px_rgba(255,176,0,0.3)]">
                24H RESPONSE
              </span>
            </div>

            <h2 className="mt-5 font-display text-2xl font-semibold">
              Send Project Details
            </h2>
            <p className="mt-1 text-sm text-[#F8F8F5]/65">
              Fill out the form below for a written quote or site visit.
            </p>

            {submitted ? (
              <div
                role="status"
                className="mw-slide-in mt-8 rounded-[5px] border border-emerald-500/30 bg-emerald-500/10 p-8 text-center"
              >
                <CheckCircle2
                  className="mx-auto h-12 w-12 text-emerald-400"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-xl font-semibold">
                  Quote Request Received — Thank You, {fullName}
                </h3>
                <p className="mt-2 text-sm text-[#F8F8F5]/75">
                  Our Pardi workshop team will contact you via{' '}
                  <strong className="text-[#FFB000]">{contactMethod}</strong> at{' '}
                  <strong className="text-white">{phone}</strong> regarding{' '}
                  <strong>{service}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-6 rounded-[4px] bg-[#FFB000] px-5 py-2.5 text-sm font-semibold text-[#14161A]"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/65"
                    >
                      01 Full Name <span className="text-[#FFB000]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Ramesh Thapa"
                      className="mt-1.5 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-4 py-3 text-sm text-[#F8F8F5] placeholder:text-[#F8F8F5]/35 shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/65"
                    >
                      02 Phone / WhatsApp <span className="text-[#FFB000]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+977-98XXXXXXXX"
                      className="mt-1.5 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-4 py-3 text-sm text-[#F8F8F5] placeholder:text-[#F8F8F5]/35 shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/65"
                    >
                      03 Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-4 py-3 text-sm text-[#F8F8F5] placeholder:text-[#F8F8F5]/35 shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/65"
                    >
                      04 Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-4 py-3 text-sm text-[#F8F8F5] shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Preferred Reply Method & Urgency Chips */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/65">
                      05 Reply Via
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {CONTACT_METHODS.map((method) => (
                        <button
                          key={method}
                          type="button"
                          aria-pressed={contactMethod === method}
                          onClick={() => setContactMethod(method)}
                          className={`rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-all ${
                            contactMethod === method
                              ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A] shadow-[0_0_16px_rgba(255,176,0,0.25)]'
                              : 'border-white/12 bg-white/[0.03] text-[#F8F8F5]/75 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/65">
                      06 Priority
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {URGENCY_LEVELS.map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          aria-pressed={urgency === lvl}
                          onClick={() => setUrgency(lvl)}
                          className={`rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-all ${
                            urgency === lvl
                              ? 'border-[#FFB000] bg-[#FFB000] font-semibold text-[#14161A] shadow-[0_0_16px_rgba(255,176,0,0.25)]'
                              : 'border-white/12 bg-white/[0.03] text-[#F8F8F5]/75 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-area"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/65"
                  >
                    07 Site Location in Pokhara
                  </label>
                  <input
                    id="contact-area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. Lakeside, New Road, Birauta, Lekhnath"
                    className="mt-1.5 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-4 py-3 text-sm text-[#F8F8F5] placeholder:text-[#F8F8F5]/35 shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#F8F8F5]/65"
                  >
                    08 Project Details &amp; Size
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your gate, grill, railing, or roof truss requirements..."
                    className="mt-1.5 w-full rounded-[5px] border border-white/14 bg-[#090B0E]/90 px-4 py-3 text-sm text-[#F8F8F5] placeholder:text-[#F8F8F5]/35 shadow-inner transition-all focus:border-[#FFB000]/75 focus:shadow-[0_0_16px_rgba(255,176,0,0.12)] focus:outline-none"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="contact-terms"
                    type="checkbox"
                    required
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded-[2px] border-[#F8F8F5]/30 accent-[#FFB000]"
                  />
                  <label htmlFor="contact-terms" className="text-xs text-[#F8F8F5]/65">
                    I agree to be contacted by Kaski Gurung Metal Workshop regarding my
                    quote or site visit.
                  </label>
                </div>

                <button
                  type="submit"
                  className="mw-plate-btn group inline-flex w-full items-center justify-center gap-2 rounded-[6px] bg-gradient-to-b from-white to-[#E6E6E0] px-6 py-3.5 text-sm font-semibold text-[#14161A] shadow-[0_10px_28px_rgba(255,176,0,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Quote Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Workshop Location Map */}
      <section className="border-t border-[#F8F8F5]/14 bg-[#101215]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-14">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB000]">
              Workshop Location • {COMPANY_INFO.plusCode}
            </div>
            <a
              href={COMPANY_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-[#F8F8F5] hover:text-[#FFB000] transition-colors"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="overflow-hidden rounded-[5px] border border-[#F8F8F5]/14">
            <iframe
              title="Kaski Gurung Metal Workshop Map Location in Pardi, Pokhara"
              src={COMPANY_INFO.mapsEmbedUrl}
              className="h-80 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
