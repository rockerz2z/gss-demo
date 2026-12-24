import React, { useState } from 'react';
import { Mail, Copy, Check, AlertCircle, Send } from 'lucide-react';
import { COMPANY, PROPERTY_TYPES, SERVICE_OPTIONS } from '../../data/gssData';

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

const INITIAL_STATE: FormState = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  propertyType: '',
  services: [],
  siteLocation: '',
  message: '',
};

export function ContactForm({ preselectedService }: { preselectedService?: string }) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    services: preselectedService ? [preselectedService] : [],
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string>('');
  const [copied, setCopied] = useState(false);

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
    } else if (form.phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.propertyType) next.propertyType = 'Please select a property or industry type.';
    if (form.services.length === 0) next.services = 'Please select at least one required service.';
    if (!form.siteLocation.trim()) next.siteLocation = 'Please enter the site location or area.';
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = `Site Assessment Enquiry — ${form.propertyType} (${form.siteLocation.trim()})`;
    const bodyLines = [
      'Dear GSS Team,',
      '',
      'I would like to request a site assessment and customised service proposal.',
      '',
      `Full Name: ${form.fullName.trim()}`,
      `Company / Organisation: ${form.company.trim() || 'Not specified'}`,
      `Email Address: ${form.email.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Property / Industry Type: ${form.propertyType}`,
      `Required Services: ${form.services.join(', ')}`,
      `Site Location: ${form.siteLocation.trim()}`,
      '',
      'Message / Additional Details:',
      form.message.trim() || 'Please call to discuss our requirements.',
    ];
    const summaryText = bodyLines.join('\n');
    const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;

    setPreparedSummary(summaryText);
    setPreparedMailto(mailtoUrl);
    setCopied(false);

    // Attempt to open the user's configured email client directly
    window.location.href = mailtoUrl;
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${COMPANY.email}\n\n${preparedSummary}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-ink-400 transition-colors focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15';

  return (
    <div className="rounded-3xl border border-line-200 bg-white p-6 shadow-[0_16px_50px_rgba(3,34,81,0.06)] sm:p-8 lg:p-10">
      <div className="mb-7">
        <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
          Request a Site Assessment
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          Share your property details and required services. This website currently prepares a
          structured email enquiry addressed to{' '}
          <a href={COMPANY.emailHref} className="font-semibold text-brand-blue underline underline-offset-2">
            {COMPANY.email}
          </a>{' '}
          so you can send it directly from your email client without relying on a third-party server.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-navy-900">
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
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              placeholder="Your full name"
              className={`${inputBase} ${errors.fullName ? 'border-red-500' : 'border-line-300'}`}
            />
            {errors.fullName && (
              <p id="fullName-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-semibold text-navy-900">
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
              className={`${inputBase} border-line-300`}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-navy-900">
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
              aria-describedby={errors.email ? 'email-error' : undefined}
              placeholder="name@organisation.com"
              className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-line-300'}`}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-navy-900">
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
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              placeholder="+91 98XXXXXXXX"
              className={`${inputBase} ${errors.phone ? 'border-red-500' : 'border-line-300'}`}
            />
            {errors.phone && (
              <p id="phone-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="propertyType" className="block text-sm font-semibold text-navy-900">
              Property / Industry Type <span className="text-red-600">*</span>
            </label>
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
              aria-describedby={errors.propertyType ? 'propertyType-error' : undefined}
              className={`${inputBase} ${errors.propertyType ? 'border-red-500' : 'border-line-300'}`}
            >
              <option value="">Select property type</option>
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.propertyType && (
              <p id="propertyType-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.propertyType}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="siteLocation" className="block text-sm font-semibold text-navy-900">
              Site Location <span className="text-red-600">*</span>
            </label>
            <input
              id="siteLocation"
              name="siteLocation"
              type="text"
              required
              value={form.siteLocation}
              onChange={(e) => {
                setForm({ ...form, siteLocation: e.target.value });
                if (errors.siteLocation) setErrors({ ...errors, siteLocation: undefined });
              }}
              aria-invalid={Boolean(errors.siteLocation)}
              aria-describedby={errors.siteLocation ? 'siteLocation-error' : undefined}
              placeholder="e.g., K R Puram, Whitefield, Bengaluru"
              className={`${inputBase} ${errors.siteLocation ? 'border-red-500' : 'border-line-300'}`}
            />
            {errors.siteLocation && (
              <p id="siteLocation-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.siteLocation}
              </p>
            )}
          </div>
        </div>

        {/* Multi-select services */}
        <fieldset>
          <legend className="block text-sm font-semibold text-navy-900">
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
                      : 'border-line-200 bg-surface-bg text-ink-700 hover:border-line-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleService(service)}
                    className="h-4 w-4 rounded border-line-300 text-navy-900 accent-navy-900"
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
          <label htmlFor="message" className="block text-sm font-semibold text-navy-900">
            Message / Site Details
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share approximate staffing needs, shift preferences, number of gates/towers, or preferred visit time."
            className={`${inputBase} resize-y border-line-300`}
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-bold text-navy-950 transition-all duration-200 hover:bg-gold-400 active:scale-[0.99] sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Prepare Email Enquiry</span>
        </button>
      </form>

      {/* Transparent email-fallback handoff panel (never pretends to submit to a server) */}
      {preparedMailto && (
        <div
          role="status"
          className="mt-7 rounded-2xl border border-brand-blue/25 bg-brand-blue-soft p-5 text-navy-900"
        >
          <p className="flex items-center gap-2 text-sm font-bold text-navy-900">
            <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
            Enquiry Draft Ready in Your Email Client
          </p>
          <p className="mt-2 text-xs leading-relaxed text-ink-700">
            Because this website does not use a server-side form backend, your enquiry has{' '}
            <strong>not</strong> been submitted automatically. Please send the prepared email
            from your email app—or copy the formatted details below and send them to{' '}
            <span className="font-semibold">{COMPANY.email}</span> or call{' '}
            <a href={COMPANY.phoneHref} className="font-semibold underline">
              {COMPANY.phoneDisplay}
            </a>
            .
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={preparedMailto}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-navy-800"
            >
              <Mail className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              Open Email App Again
            </a>
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-navy-900/20 bg-white px-4 py-2 text-xs font-bold text-navy-900 transition-colors hover:border-navy-900"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  Copied Details
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Enquiry Details
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
