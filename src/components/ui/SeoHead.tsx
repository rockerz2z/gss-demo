import { useEffect } from 'react';
import { COMPANY } from '../../data/gssData';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function SeoHead({
  title,
  description,
  canonicalPath = '/',
  ogImage = '/assets/hero/hero-security.webp',
  noIndex = false,
  jsonLd,
}: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes('GSS')
      ? title
      : `${title} | GSS Security & Facility Management Services`;
    document.title = fullTitle;

    const setMeta = (selector: string, attribute: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) el.setAttribute('property', prop);
        } else {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attribute, value);
    };

    const canonicalUrl = `https://www.gsssecurityindia.com${canonicalPath === '/' ? '/' : canonicalPath}`;
    const absImage = ogImage.startsWith('http')
      ? ogImage
      : `https://www.gsssecurityindia.com${ogImage}`;

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="robots"]', 'content', noIndex ? 'noindex, follow' : 'index, follow');
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:image"]', 'content', absImage);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', absImage);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // Structured Data (Organization / LocalBusiness + page-specific schemas)
    const scriptId = 'gss-json-ld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://www.gsssecurityindia.com/#organization',
      name: COMPANY.name,
      url: COMPANY.website,
      logo: 'https://www.gsssecurityindia.com/assets/brand/gss-logo.webp',
      image: absImage,
      telephone: '+91-84313-80657',
      email: COMPANY.email,
      description:
        'Integrated security services, Quick Response Team coordination, apartment management, housekeeping, technical maintenance and amenity care in Bengaluru, Karnataka.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'No 20, Ground Floor, S R Layout, Basavanapura Main Road, K R Puram',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560036',
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'State',
        name: 'Karnataka',
      },
    };

    const payload = jsonLd
      ? Array.isArray(jsonLd)
        ? [orgSchema, ...jsonLd]
        : [orgSchema, jsonLd]
      : [orgSchema];

    script.textContent = JSON.stringify(payload);
  }, [title, description, canonicalPath, ogImage, noIndex, jsonLd]);

  return null;
}
