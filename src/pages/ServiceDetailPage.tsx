import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/gssData';
import { SeoHead } from '../components/ui/SeoHead';
import { PageNavigator } from '../components/ui/PageNavigator';
import { CTASection } from '../components/sections/CTASection';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { ActionButton } from '../components/ui/Buttons';
import {
  AmenitiesServiceView,
  ApartmentServiceView,
  HousekeepingServiceView,
  QrtServiceView,
  SecurityServiceView,
  TechnicalServiceView,
} from '../components/services/ServiceBespokeViews';

export function ServiceDetailPage({ service }: { service: ServiceItem }) {
  const currentIdx = SERVICES.findIndex((s) => s.id === service.id);
  const prevService = SERVICES[(currentIdx - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIdx + 1) % SERVICES.length];
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: {
      '@type': 'LocalBusiness',
      name: 'GSS Security and Facility Management Services',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    areaServed: 'Bengaluru, Karnataka',
  };

  const renderBespokeView = () => {
    switch (service.id) {
      case 'security':
        return <SecurityServiceView service={service} />;
      case 'facility':
        return <HousekeepingServiceView service={service} />;
      case 'apartment':
        return <ApartmentServiceView service={service} />;
      case 'technical':
        return <TechnicalServiceView service={service} />;
      case 'qrt':
        return <QrtServiceView service={service} />;
      case 'amenities':
        return <AmenitiesServiceView service={service} />;
      default:
        return <SecurityServiceView service={service} />;
    }
  };

  return (
    <>
      <SeoHead
        title={`${service.title} | GSS Bengaluru`}
        description={service.summary}
        canonicalPath={service.path}
        ogImage={service.image}
        jsonLd={serviceSchema}
      />

      {renderBespokeView()}

      {/* Quick 6-Service Switcher Bar */}
      <section className="border-t border-navy-900/10 bg-white py-14">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Explore Other GSS Services
            </h2>
            <ActionButton to="/services" variant="accent" size="sm">
              Compare All 6 Services
            </ActionButton>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={other.path}
                className="group flex flex-col justify-between rounded-2xl border border-navy-900/10 bg-surface-bg p-5 transition-colors hover:border-brand-blue hover:bg-white"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-400 group-hover:bg-brand-blue group-hover:text-white">
                    <ServiceIcon name={other.iconName} className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3.5 font-display text-sm font-bold text-navy-900">
                    {other.shortTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-ink-500">{other.tagline}</p>
                </div>
                <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-navy-900 bg-navy-900 py-1 pl-3.5 pr-1 text-xs font-bold leading-none text-white shadow-sm transition-all duration-200 group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:shadow-md">
                  <span>Open</span>
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition-colors duration-200 group-hover:bg-white group-hover:text-navy-900"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageNavigator
        prev={{
          label: prevService.shortTitle,
          to: prevService.path,
          caption: `Service ${prevService.number}`,
        }}
        center={{ label: 'All 6 Services', to: '/services' }}
        next={{
          label: nextService.shortTitle,
          to: nextService.path,
          caption: `Service ${nextService.number}`,
        }}
      />

      <CTASection />
    </>
  );
}
