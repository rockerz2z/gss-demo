import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react';

interface NavTarget {
  label: string;
  to: string;
  caption?: string;
}

interface PageNavigatorProps {
  prev?: NavTarget;
  center?: NavTarget;
  next?: NavTarget;
}

export function PageNavigator({ prev, center, next }: PageNavigatorProps) {
  return (
    <nav
      aria-label="Page navigation"
      className="border-t border-navy-900/10 bg-surface-bg py-8"
    >
      <div className="site-container grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
        {/* Previous */}
        <div className="flex justify-start">
          {prev && (
            <Link
              to={prev.to}
              className="group flex w-full items-center gap-3 rounded-2xl border border-navy-900/10 bg-white px-5 py-3.5 text-left transition-colors hover:border-brand-blue hover:bg-brand-blue-soft sm:w-auto sm:min-w-[210px]"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-brand-blue transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">
                  {prev.caption ?? 'Previous Page'}
                </span>
                <span className="block truncate font-display text-sm font-bold text-navy-900">
                  {prev.label}
                </span>
              </span>
            </Link>
          )}
        </div>

        {/* Directory / Center */}
        <div className="flex justify-center">
          {center && (
            <Link
              to={center.to}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-navy-900/15 bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-gold-400"
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{center.label}</span>
            </Link>
          )}
        </div>

        {/* Next */}
        <div className="flex justify-end">
          {next && (
            <Link
              to={next.to}
              className="group flex w-full items-center justify-end gap-3 rounded-2xl border border-navy-900/10 bg-white px-5 py-3.5 text-right transition-colors hover:border-brand-blue hover:bg-brand-blue-soft sm:w-auto sm:min-w-[210px]"
            >
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">
                  {next.caption ?? 'Next Page'}
                </span>
                <span className="block truncate font-display text-sm font-bold text-navy-900">
                  {next.label}
                </span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-brand-blue transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
