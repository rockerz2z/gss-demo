import React, { useEffect, useState } from 'react';
import { Mail, Copy, Check, CheckCircle2, AlertCircle, ArrowRight, ChevronDown, Loader2 } from 'lucide-react';
import { COMPANY, PROPERTY_TYPES, SERVICE_OPTIONS } from '../../data/gssData';
import { LocationAutocomplete } from '../home/LocationAutocomplete';
import { formatTurnstileError, TurnstileWidget } from '../ui/TurnstileWidget';

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  propertyType: string;
  services: string[];
  siteLocation: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ContactForm({
  preselectedService,
  preselectedProperty,
}: {
  preselectedService?: string;
  preselectedProperty?: string;
}) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    propertyType: preselectedProperty ?? '',
    services: preselectedService ? [preselectedService] : [],
    siteLocation: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileError, setTurnstileError] = useState<string | undefined>(undefined);
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        services: prev.services.includes(preselectedService)
          ? prev.services
          : [...prev.services, preselectedService],
      }));
    }
    if (preselectedProperty) {
      setForm((prev) => ({ ...prev, propertyType: preselectedProperty }));
    }
  }, [preselectedService, preselectedProperty]);

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
    if (errors.services) setErrors((prev) => ({ ...prev, services: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter a contact phone number.';
    } else if (form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.propertyType) next.propertyType = 'Please select a property or industry type.';
    if (form.services.length === 0) next.services = 'Please select at least one required service.';
    if (!form.siteLocation.trim()) next.siteLocation = 'Please enter or select your site location.';
    if (form.message.trim().length < 10)
      next.message = 'Please share a brief overview of your site requirements.';
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (!turnstileToken) {
      setTurnstileError('Please complete the security verification check below.');
    }
    if (Object.keys(validationErrors).length > 0 || !turnstileToken) return;
    setTurnstileError(undefined);

    const subject = `Site Assessment Enquiry — ${form.propertyType} (${form.siteLocation.trim()})`;
    const bodyLines = [
      'Hello GSS Security and Facility Management Services Team,',
      '',
      'Please find my site assessment enquiry details below:',
      `Full Name: ${form.fullName.trim()}`,
      `Company / Organisation: ${form.company.trim() || 'Not specified'}`,
      `Email Address: ${form.email.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Property / Industry Type: ${form.propertyType}`,
      `Required Services: ${form.services.join(', ')}`,
      `Site Location: ${form.siteLocation.trim()}`,
      '',
      'Message / Additional Details:',
      form.message.trim(),
    ];
    const summaryText = bodyLines.join('\n');
    const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;

    setSubmitting(true);
    setSentSuccess(false);
    setSendError(null);
    setPreparedSummary(`To: ${COMPANY.email}\nSubject: ${subject}\n\n${summaryText}`);
    setPreparedMailto(mailtoUrl);
    setCopied(false);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          propertyType: form.propertyType,
          services: form.services,
          siteLocation: form.siteLocation.trim(),
          message: form.message.trim(),
          website: honeypot,
          turnstileToken,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Could not send enquiry via server.');
      }
      setSentSuccess(true);
      setPreparedMailto(null);
      setForm({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        propertyType: preselectedProperty ?? '',
        services: preselectedService ? [preselectedService] : [],
        siteLocation: '',
        message: '',
      });
    } catch (err) {
      setSendError(
        err instanceof Error
          ? err.message
          : 'Unable to send automatically right now. Please use the email link below.',
      );
    } finally {
      setSubmitting(false);
      setTurnstileToken('');
      setTurnstileReset((n) => n + 1);
    }
  };

  const copySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = preparedSummary;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 3000);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  const inputBase =
    'mt-1.5 block w-full rounded-xl border bg-surface-bg px-4 py-3 text-sm text-navy-900 placeholder:text-ink-400 transition-colors focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15 sm:text-base';

  return (
    <div className="h-full rounded-3xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="mb-7">
        <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
          Request a Site Assessment
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          Share your property details below. Enquiries are protected by Cloudflare Turnstile
          and emailed directly to{' '}
          <a href={COMPANY.emailHref} className="font-semibold text-brand-blue underline underline-offset-2">
            {COMPANY.email}
          </a>
          .
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-navy-900">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={form.fullName}
              onChange={(e) => {
                setForm({ ...form, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
              }}
              aria-invalid={Boolean(errors.fullName)}
              placeholder="Your full name"
              className={`${inputBase} ${errors.fullName ? 'border-red-500' : 'border-slate-300'}`}
            />
            {errors.fullName && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="company" className="block text-xs font-bold uppercase tracking-wider text-navy-900">
              Company / Organisation / RWA
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="Apartment association or company name"
              className={`${inputBase} border-slate-300`}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-navy-900">
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              aria-invalid={Boolean(errors.email)}
              placeholder="name@organisation.com"
              className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-slate-300'}`}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-navy-900">
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={form.phone}
              onChange={(e) => {
                setForm({ ...form, phone: e.target.value });
                if (errors.phone) setErrors({ ...errors, phone: undefined });
              }}
              aria-invalid={Boolean(errors.phone)}
              placeholder="+91 98XXXXXXXX"
              className={`${inputBase} ${errors.phone ? 'border-red-500' : 'border-slate-300'}`}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="propertyType" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
              Property / Industry Type <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <select
                id="propertyType"
                name="propertyType"
                required
                value={form.propertyType}
                onChange={(e) => {
                  setForm({ ...form, propertyType: e.target.value });
                  if (errors.propertyType) setErrors({ ...errors, propertyType: undefined });
                }}
                aria-invalid={Boolean(errors.propertyType)}
                className={`h-[46px] w-full appearance-none rounded-xl border bg-surface-bg px-4 pr-10 text-sm text-ink-900 outline-none focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 ${errors.propertyType ? 'border-red-500' : 'border-slate-300'}`}
              >
                <option value="">Select property type</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
                aria-hidden="true"
              />
            </div>
            {errors.propertyType && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.propertyType}
              </p>
            )}
          </div>

          <div>
            <LocationAutocomplete
              id="siteLocation"
              label="Site Location *"
              value={form.siteLocation}
              onChange={(val) => {
                setForm({ ...form, siteLocation: val });
                if (errors.siteLocation) setErrors({ ...errors, siteLocation: undefined });
              }}
              placeholder="Type district, area or 6-digit PIN..."
              variant="form"
            />
            {errors.siteLocation && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.siteLocation}
              </p>
            )}
          </div>
        </div>

        <fieldset>
          <legend className="block text-xs font-bold uppercase tracking-wider text-navy-900">
            Required Services <span className="text-red-600">*</span>
          </legend>
          <p className="mt-1 text-xs text-ink-500">Select all services you would like us to assess.</p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {SERVICE_OPTIONS.map((service) => {
              const checked = form.services.includes(service);
              return (
                <label
                  key={service}
                  className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                    checked
                      ? 'border-navy-900 bg-brand-blue-soft font-semibold text-navy-900'
                      : 'border-slate-200 bg-surface-bg text-ink-700 hover:border-brand-blue'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleService(service)}
                    className="h-4.5 w-4.5 accent-navy-900"
                  />
                  <span>{service}</span>
                </label>
              );
            })}
          </div>
          {errors.services && (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.services}
            </p>
          )}
        </fieldset>

        <div>
          <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-navy-900">
            Message / Site Details <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={form.message}
            onChange={(e) => {
              setForm({ ...form, message: e.target.value });
              if (errors.message) setErrors({ ...errors, message: undefined });
            }}
            placeholder="Share approximate staffing needs, shift preferences, number of gates/towers, or preferred visit time."
            className={`${inputBase} resize-y ${errors.message ? 'border-red-500' : 'border-slate-300'}`}
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.message}
            </p>
          )}
        </div>

        {/* Honeypot anti-spam trap */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
        />

        <TurnstileWidget
          onVerify={(token) => {
            setTurnstileToken(token);
            setTurnstileError(undefined);
          }}
          onExpire={() => setTurnstileToken('')}
          onError={(code) =>
            setTurnstileError(code ? formatTurnstileError(code) : undefined)
          }
          resetSignal={turnstileReset}
          errorMessage={turnstileError}
        />

        <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-7 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-brand-blue disabled:opacity-65 sm:w-auto sm:text-base"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-gold-400" aria-hidden="true" />
                <span>Sending Enquiry...</span>
              </>
            ) : (
              <>
                <span>Send Site Assessment Request</span>
                <ArrowRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
              </>
            )}
          </button>
          <span className="text-xs text-ink-500 sm:text-sm">
            Sent securely to <strong>{COMPANY.email}</strong>
          </span>
        </div>
      </form>

      {sentSuccess && (
        <div
          role="status"
          aria-live="polite"
          className="mt-7 rounded-2xl border border-emerald-600/35 bg-emerald-50 p-5 text-emerald-950"
        >
          <p className="flex items-center gap-2 text-sm font-bold text-emerald-900 sm:text-base">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            Enquiry Sent Successfully
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-emerald-900/90 sm:text-sm">
            Your site assessment request has been emailed directly to{' '}
            <strong>{COMPANY.email}</strong>. Our Bengaluru team will respond shortly.
          </p>
        </div>
      )}

      {!sentSuccess && sendError && preparedMailto && (
        <div
          role="alert"
          className="mt-7 rounded-2xl border border-amber-500/40 bg-amber-50 p-5 text-navy-900"
        >
          <p className="flex items-center gap-2 text-sm font-bold text-navy-900">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            Automatic delivery unavailable — fallback ready
          </p>
          <p className="mt-2 text-xs leading-relaxed text-ink-700 sm:text-sm">
            {sendError} Click below to open a pre-filled email or copy your enquiry text directly to{' '}
            <strong>{COMPANY.email}</strong>.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={preparedMailto}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-blue"
            >
              <Mail className="h-4 w-4 text-gold-400" aria-hidden="true" />
              Open Pre-Filled Email
            </a>
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-navy-900/20 bg-white px-4 py-2 text-sm font-bold text-navy-900 transition-colors hover:border-navy-900"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Copied Details
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Enquiry Text
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
