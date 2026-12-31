import { useEffect, useRef, useState } from 'react';
import { RefreshCw, ShieldCheck } from 'lucide-react';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          size?: 'normal' | 'flexible' | 'compact';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: (errorCode?: string) => boolean | void;
        },
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const DEFAULT_SITE_KEY = '0x4AAAAAAG3FHR2vjWLC9OY_';
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let scriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_SRC}"]`,
    );
    if (existing) {
      if (window.turnstile) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('TURNSTILE_LOAD_ERROR')), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener('load', () => resolve(), { once: true });
    script.addEventListener('error', () => reject(new Error('TURNSTILE_LOAD_ERROR')), {
      once: true,
    });
    document.head.appendChild(script);
  });

  return scriptPromise;
}

export function formatTurnstileError(errorCode?: string): string {
  const code = String(errorCode ?? '').trim();
  if (code === '110200') {
    const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
    return `Domain "${host}" is not authorized for this Turnstile key (Error 110200). Add "${host}" in Cloudflare Dashboard → Turnstile → Hostname Management.`;
  }
  if (code === '110100' || code === '110110' || code === '400020') {
    return `Turnstile site key is invalid or inactive (Error ${code}). Verify the Site Key in Cloudflare Dashboard → Turnstile.`;
  }
  if (code === '200500') {
    return 'Security verification iframe failed to load (Error 200500). Check browser extensions or network filters.';
  }
  if (code) {
    return `Verification could not complete (Error ${code}). Please retry or contact GSS directly.`;
  }
  return 'Verification expired or encountered an error. Please retry.';
}

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire: () => void;
  onError?: (errorCode?: string) => void;
  resetSignal?: number;
  theme?: 'light' | 'dark';
  errorMessage?: string;
}

export function TurnstileWidget({
  onVerify,
  onExpire,
  onError,
  resetSignal = 0,
  theme = 'light',
  errorMessage,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const callbacksRef = useRef({ onVerify, onExpire, onError });
  callbacksRef.current = { onVerify, onExpire, onError };

  const [loadFailed, setLoadFailed] = useState(false);
  const [internalErrorCode, setInternalErrorCode] = useState<string | null>(null);

  const siteKey =
    (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() ||
    DEFAULT_SITE_KEY;

  useEffect(() => {
    let active = true;

    loadTurnstileScript()
      .then(() => {
        if (!active || !containerRef.current || !window.turnstile) return;
        if (widgetIdRef.current !== null) return;

        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme,
          size: 'flexible',
          callback: (token: string) => {
            setInternalErrorCode(null);
            callbacksRef.current.onVerify(token);
          },
          'expired-callback': () => {
            callbacksRef.current.onExpire();
          },
          'error-callback': (errorCode?: string) => {
            const code = errorCode ? String(errorCode) : '';
            setInternalErrorCode(code || 'unknown');
            callbacksRef.current.onExpire();
            callbacksRef.current.onError?.(code || undefined);
          },
        });
      })
      .catch(() => {
        if (active) setLoadFailed(true);
      });

    return () => {
      active = false;
      if (widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore cleanup errors if DOM already detached
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, theme]);

  useEffect(() => {
    if (resetSignal > 0 && widgetIdRef.current !== null && window.turnstile) {
      setInternalErrorCode(null);
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // ignore reset error if widget not mounted
      }
    }
  }, [resetSignal]);

  const handleRetry = () => {
    setInternalErrorCode(null);
    callbacksRef.current.onExpire();
    callbacksRef.current.onError?.(undefined);
    if (widgetIdRef.current !== null && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // ignore reset error
      }
    }
  };

  const displayError =
    internalErrorCode !== null
      ? formatTurnstileError(internalErrorCode === 'unknown' ? undefined : internalErrorCode)
      : errorMessage;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-500">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
          <span>Spam Protection</span>
        </div>
        {internalErrorCode !== null && !loadFailed && (
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-1 rounded-full bg-brand-blue-soft px-2.5 py-1 text-[11px] font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            <span>Retry</span>
          </button>
        )}
      </div>

      {loadFailed ? (
        <p className="rounded-xl border border-amber-500/40 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-navy-900">
          Security verification could not load (it may be blocked by a browser extension or
          network filter). Disable the blocker to submit online, or contact GSS directly via
          email or phone.
        </p>
      ) : (
        <div
          ref={containerRef}
          className="min-h-[65px] w-full max-w-full overflow-hidden rounded-xl"
        />
      )}

      {displayError && (
        <p className="text-xs font-medium leading-relaxed text-red-600" role="alert">
          {displayError}
        </p>
      )}
    </div>
  );
}
