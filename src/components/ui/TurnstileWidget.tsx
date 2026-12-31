import { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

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
          'error-callback'?: () => void;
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

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire: () => void;
  onError?: () => void;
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
          callback: (token: string) => callbacksRef.current.onVerify(token),
          'expired-callback': () => callbacksRef.current.onExpire(),
          'error-callback': () => {
            callbacksRef.current.onExpire();
            callbacksRef.current.onError?.();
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
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // ignore reset error if widget not mounted
      }
    }
  }, [resetSignal]);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-500">
        <ShieldCheck className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
        <span>Spam Protection</span>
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

      {errorMessage && (
        <p className="text-xs font-medium text-red-600" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
