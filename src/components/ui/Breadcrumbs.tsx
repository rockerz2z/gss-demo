import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: 'dark' | 'light';
  className?: string;
  currentPath?: string;
}

export function Breadcrumbs({
  items,
  tone = 'light',
  className = '',
  currentPath,
}: BreadcrumbsProps) {
  const isDark = tone === 'dark';

  // Emit Schema.org BreadcrumbList JSON-LD for rich search results
  useEffect(() => {
    const scriptId = 'gss-breadcrumb-ld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const origin = 'https://www.gsssecurityindia.com';
    const elementList = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${origin}/`,
      },
      ...items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        const path = item.to ?? (isLast && currentPath ? currentPath : undefined);
        return {
          '@type': 'ListItem',
          position: idx + 2,
          name: item.label,
          ...(path ? { item: `${origin}${path === '/' ? '/' : path}` } : {}),
        };
      }),
    ];

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: elementList,
    });

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [items, currentPath]);

  return (
    <nav
      aria-label="Breadcrumb"
      className={`mb-5 ${className}`}
    >
      <ol
        className={`inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium ${
          isDark
            ? 'border-white/15 bg-white/8 text-slate-300'
            : 'border-navy-900/12 bg-surface-bg text-ink-500'
        }`}
      >
        <li className="inline-flex items-center">
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 rounded-full px-1.5 py-0.5 transition-colors ${
              isDark
                ? 'hover:bg-white/10 hover:text-gold-400'
                : 'hover:bg-brand-blue-soft hover:text-navy-900'
            }`}
          >
            <Home
              className={`h-3.5 w-3.5 shrink-0 ${isDark ? 'text-gold-400' : 'text-brand-blue'}`}
              aria-hidden="true"
            />
            <span>Home</span>
          </Link>
        </li>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex min-w-0 items-center gap-1">
              <ChevronRight
                className={`h-3.5 w-3.5 shrink-0 ${isDark ? 'text-white/35' : 'text-ink-400'}`}
                aria-hidden="true"
              />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`rounded-full px-1.5 py-0.5 transition-colors ${
                    isDark
                      ? 'hover:bg-white/10 hover:text-gold-400'
                      : 'hover:bg-brand-blue-soft hover:text-navy-900'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`truncate px-1.5 py-0.5 font-bold ${
                    isDark ? 'text-gold-400' : 'text-navy-900'
                  }`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
