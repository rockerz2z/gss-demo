import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/ui/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | GSS"
        description="The requested page could not be found on GSS Security and Facility Management Services."
        canonicalPath="/404"
      />
      <section className="flex min-h-[75vh] items-center justify-center bg-surface-bg pt-28 pb-20">
        <div className="site-container max-w-xl text-center">
          <p className="font-display text-sm font-bold tracking-[0.2em] text-gold-600">
            ERROR 404
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-navy-900 sm:text-5xl">
            Page not found.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-500 sm:text-base">
            The page you are looking for may have moved or does not exist. Return to our
            homepage to explore GSS services.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-blue"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
