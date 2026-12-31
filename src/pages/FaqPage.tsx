import { useMemo, useState } from 'react';
import { ChevronDown, HelpCircle, Mail, Phone, Search, X } from 'lucide-react';
import { COMPANY, FAQS } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PageNavigator } from '../components/ui/PageNavigator';
import { CTASection } from '../components/sections/CTASection';
import { PrimaryButton } from '../components/ui/Buttons';
import { RevealText } from '../components/ui/MotionPrimitives';

type FaqCategory = 'All' | 'Security' | 'Facilities' | 'Process';

const FAQ_CATEGORIES: Record<number, Exclude<FaqCategory, 'All'>> = {
  0: 'Security',   // What security services does GSS provide?
  1: 'Facilities', // Does GSS provide security and facility management together?
  2: 'Facilities', // Does GSS offer apartment and gated community management?
  3: 'Facilities', // Can GSS provide housekeeping services?
  4: 'Facilities', // Does GSS provide technical maintenance support?
  5: 'Security',   // What is the Quick Response Team service?
  6: 'Security',   // Does GSS support industrial and commercial facilities?
  7: 'Process',    // How can we request a site assessment?
  8: 'Process',    // How is the service scope and staffing decided?
  9: 'Process',    // Does GSS provide customised service proposals?
};

const FILTER_TABS: { key: FaqCategory; label: string }[] = [
  { key: 'All', label: 'All Questions' },
  { key: 'Security', label: 'Security & QRT' },
  { key: 'Facilities', label: 'Apartments & Facility' },
  { key: 'Process', label: 'Assessment & Scope' },
];

export function FaqPage() {
  const [category, setCategory] = useState<FaqCategory>('All');
  const [query, setQuery] = useState('');
  const [openQuestion, setOpenQuestion] = useState<string>(FAQS[0].question);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((faq, idx) => {
      const catOk = category === 'All' || FAQ_CATEGORIES[idx] === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions (FAQ) | GSS Bengaluru"
        description="Answers to common questions about GSS security guard services, Quick Response Team support, apartment management, housekeeping, technical upkeep, and site assessments in Bengaluru."
        canonicalPath="/faq"
        jsonLd={faqSchema}
      />

      {/* UNIQUE SEARCHABLE HELP-CENTER MASTHEAD */}
      <section className="border-b border-navy-900/10 bg-[#EBF3FA] pt-28 pb-12 sm:pt-32 lg:pt-36 lg:pb-16">
        <div className="site-container">
          <Breadcrumbs items={[{ label: 'FAQ' }]} tone="light" currentPath="/faq" />

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-blue shadow-sm">
                <HelpCircle className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                Help Center &bull; {FAQS.length} Common Questions
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.04] text-navy-900 sm:text-5xl lg:text-[3.75rem]">
                <RevealText immediate>Frequently Asked</RevealText>
                <RevealText immediate delay={0.08} className="text-brand-blue">
                  Questions.
                </RevealText>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
                Straight answers about how GSS plans manned guarding, Quick Response Team support,
                apartment management, housekeeping, technical maintenance and customised proposals.
              </p>
            </div>

            <div className="lg:col-span-5">
              <label htmlFor="faq-search" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
                Search Questions
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
                  aria-hidden="true"
                />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try: QRT, housekeeping, STP, proposal..."
                  className="min-h-[50px] w-full rounded-2xl border border-navy-900/15 bg-white pl-11 pr-10 text-sm text-navy-900 shadow-sm outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-400 hover:bg-surface-bg hover:text-navy-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
            {FILTER_TABS.map((t) => {
              const active = category === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(t.key)}
                  className={`min-h-[42px] rounded-full border px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? 'border-navy-900 bg-navy-900 text-gold-400'
                      : 'border-navy-900/15 bg-white text-ink-700 hover:border-brand-blue'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accordion + Right-Side QRT Officer Support Card */}
      <section className="bg-surface-bg py-16 lg:py-24">
        <div className="site-container grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-3xl border border-navy-900/10 bg-white p-10 text-center">
                <p className="font-display text-xl font-bold text-navy-900">
                  No matching questions found.
                </p>
                <p className="mt-2 text-sm text-ink-500">
                  Try clearing your search or contact our Bengaluru office directly.
                </p>
                <div className="mt-5 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setCategory('All');
                    }}
                    className="rounded-full border border-navy-900/20 px-5 py-2.5 text-sm font-bold text-navy-900 hover:bg-brand-blue-soft"
                  >
                    Reset Filters
                  </button>
                  <PrimaryButton to="/contact">Ask Our Team</PrimaryButton>
                </div>
              </div>
            ) : (
              filteredFaqs.map((item, idx) => {
                const isOpen = openQuestion === item.question;
                return (
                  <div
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                      isOpen ? 'border-brand-blue shadow-sm' : 'border-navy-900/10'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenQuestion(isOpen ? '' : item.question)}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                          isOpen
                            ? 'bg-navy-900 text-gold-400'
                            : 'bg-brand-blue-soft text-brand-blue'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 font-display text-base font-bold text-navy-900 sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-brand-blue transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-ink-500 sm:px-6 sm:pl-[4.5rem] sm:text-base">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-lg">
              <img
                src="/assets/services/core-qrt.webp"
                alt="Two uniformed GSS QRT officers coordinating via radio and CCTV monitors"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <div className="space-y-4 p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                  Direct Assistance
                </p>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Have a site-specific question?
                </h2>
                <p className="text-sm leading-relaxed text-ink-500">
                  Speak directly with our K R Puram, Bengaluru office to discuss staffing, shifts,
                  post orders, or integrated facility care for your property.
                </p>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-bold text-white hover:bg-brand-blue"
                  >
                    <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    <span>Call GSS</span>
                  </a>
                  <a
                    href={COMPANY.emailHref}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-navy-900/15 px-4 text-sm font-bold text-navy-900 hover:bg-brand-blue-soft"
                  >
                    <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                    <span>Email Us</span>
                  </a>
                </div>
                <PrimaryButton to="/contact" className="w-full justify-center">
                  Request Site Assessment
                </PrimaryButton>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <PageNavigator
        prev={{ label: 'Quality & Compliance', to: '/quality-compliance' }}
        center={{ label: 'All 6 Services', to: '/services' }}
        next={{ label: 'Contact Us', to: '/contact' }}
      />

      <CTASection />
    </>
  );
}
