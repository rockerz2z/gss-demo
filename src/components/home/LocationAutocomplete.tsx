import { useEffect, useRef, useState } from 'react';
import { Loader2, MapPin } from 'lucide-react';
import { INDIA_LOCATIONS } from '../../data/indiaLocations';

interface LocationAutocompleteProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  variant?: 'finder' | 'form';
  className?: string;
}

interface Suggestion {
  label: string;
  source: 'local' | 'live' | 'pin';
}

// Lightweight session cache to avoid redundant network requests
const LIVE_CACHE = new Map<string, Suggestion[]>();

function formatPhotonFeature(props: Record<string, string | undefined>): string | null {
  if (props.countrycode && props.countrycode.toUpperCase() !== 'IN') return null;
  const parts = [
    props.name,
    props.district && props.district !== props.name ? props.district : undefined,
    props.city && props.city !== props.name && props.city !== props.district
      ? props.city
      : props.county && props.county !== props.name && props.county !== props.district
        ? props.county
        : undefined,
    props.state,
  ].filter(Boolean) as string[];
  if (parts.length === 0) return null;
  const base = parts.slice(0, 4).join(', ');
  return props.postcode ? `${base} - ${props.postcode}` : base;
}

export function LocationAutocomplete({
  id = 'qf-location',
  label = 'Location',
  value,
  onChange,
  placeholder = 'District, area or 6-digit PIN...',
  variant = 'finder',
  className = '',
}: LocationAutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const [liveResults, setLiveResults] = useState<Suggestion[]>([]);
  const [searching, setSearching] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const trimmed = value.trim();
  const lowQuery = trimmed.toLowerCase();
  const isPincode = /^\d{6}$/.test(trimmed);

  // Instant local match from 1st/2nd letter across all 800+ districts & curated localities
  const localMatches: Suggestion[] = (() => {
    if (lowQuery.length < 1) {
      return INDIA_LOCATIONS.slice(0, 8).map((l) => ({ label: l, source: 'local' }));
    }
    const prefix: string[] = [];
    const contains: string[] = [];
    for (const loc of INDIA_LOCATIONS) {
      const low = loc.toLowerCase();
      if (low.startsWith(lowQuery)) {
        prefix.push(loc);
      } else if (low.includes(lowQuery)) {
        contains.push(loc);
      }
      if (prefix.length >= 8) break;
    }
    return [...prefix, ...contains].slice(0, 8).map((l) => ({ label: l, source: 'local' }));
  })();

  // Free live area lookup (Photon OSM for India + official India Post API for 6-digit PIN codes)
  useEffect(() => {
    if (!open || trimmed.length < 3) {
      setLiveResults([]);
      setSearching(false);
      return;
    }

    const cacheKey = isPincode ? `pin:${trimmed}` : `q:${lowQuery}`;
    const cached = LIVE_CACHE.get(cacheKey);
    if (cached) {
      setLiveResults(cached);
      setSearching(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setSearching(true);
      try {
        if (isPincode) {
          const res = await fetch(`https://api.postalpincode.in/pincode/${trimmed}`, {
            signal: controller.signal,
          });
          const data = await res.json();
          const offices = Array.isArray(data) ? data[0]?.PostOffice : null;
          const mapped: Suggestion[] = Array.isArray(offices)
            ? offices.slice(0, 8).map((po: Record<string, string>) => ({
                label: `${po.Name}, ${po.District}, ${po.State} - ${po.Pincode}`,
                source: 'pin' as const,
              }))
            : [];
          LIVE_CACHE.set(cacheKey, mapped);
          setLiveResults(mapped);
        } else {
          const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(trimmed)}&limit=8&bbox=68.1,6.5,97.4,37.1&lang=en`;
          const res = await fetch(url, { signal: controller.signal });
          const data = await res.json();
          const feats = Array.isArray(data?.features) ? data.features : [];
          const seen = new Set<string>();
          const mapped: Suggestion[] = [];
          for (const f of feats) {
            const label = formatPhotonFeature(f?.properties ?? {});
            if (!label) continue;
            const norm = label.toLowerCase();
            if (seen.has(norm)) continue;
            seen.add(norm);
            mapped.push({ label, source: 'live' });
          }
          LIVE_CACHE.set(cacheKey, mapped);
          setLiveResults(mapped);
        }
      } catch {
        // Silent graceful fallback to instant local All-India districts list
        setLiveResults([]);
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, isPincode ? 150 : 320);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [open, trimmed, lowQuery, isPincode]);

  // Merge local + live results without duplicates
  const combined: Suggestion[] = (() => {
    const seen = new Set<string>();
    const out: Suggestion[] = [];
    const primary = isPincode ? [...liveResults, ...localMatches] : [...localMatches, ...liveResults];
    for (const item of primary) {
      const k = item.label.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      if (!seen.has(k)) {
        seen.add(k);
        out.push(item);
      }
    }
    return out.slice(0, 12);
  })();

  useEffect(() => {
    setHighlightIdx(0);
  }, [lowQuery]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const selectItem = (loc: string) => {
    onChange(loc);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIdx((prev) => (prev + 1) % Math.max(combined.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx((prev) => (prev - 1 + Math.max(combined.length, 1)) % Math.max(combined.length, 1));
    } else if (e.key === 'Enter' && open && combined[highlightIdx]) {
      e.preventDefault();
      selectItem(combined[highlightIdx].label);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const dropdownList = open && (combined.length > 0 || searching) && (
    <ul
      role="listbox"
      className={`absolute left-0 top-full z-50 max-h-72 w-full min-w-[280px] overflow-y-auto rounded-xl border border-navy-900/15 bg-white py-1.5 shadow-2xl sm:min-w-[340px] ${
        variant === 'finder' ? 'mt-2' : 'mt-1.5'
      }`}
    >
      <li className="flex items-center justify-between px-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-ink-400">
        <span>
          {trimmed.length === 0
            ? 'All India Districts & Popular Areas'
            : isPincode
              ? `India Post Areas for PIN ${trimmed}`
              : `India Matches for "${trimmed}"`}
        </span>
        {searching && (
          <span className="inline-flex items-center gap-1 text-brand-blue">
            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
            Areas...
          </span>
        )}
      </li>
      {combined.map((item, idx) => (
        <li key={`${item.source}-${item.label}`} role="option" aria-selected={idx === highlightIdx}>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => selectItem(item.label)}
            className={`flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm transition-colors ${
              idx === highlightIdx
                ? 'bg-brand-blue-soft font-bold text-navy-900'
                : 'text-ink-700 hover:bg-surface-bg'
            }`}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-blue" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </span>
            {item.source !== 'local' && (
              <span className="shrink-0 rounded bg-brand-blue-soft px-1.5 py-0.5 text-[9px] font-bold uppercase text-brand-blue">
                {item.source === 'pin' ? 'PIN' : 'Area'}
              </span>
            )}
          </button>
        </li>
      ))}
      {!searching && combined.length === 0 && (
        <li className="px-4 py-2.5 text-xs text-ink-500">
          Keep typing any area or press Enter to use &ldquo;{trimmed}&rdquo;.
        </li>
      )}
    </ul>
  );

  if (variant === 'form') {
    return (
      <div ref={wrapRef} className={`relative ${className}`}>
        <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
          {label}
        </label>
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          className="h-[46px] w-full rounded-xl border border-slate-300 bg-surface-bg px-4 text-sm text-ink-900 outline-none focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15"
        />
        {dropdownList}
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={`relative flex items-center gap-3 rounded-xl border border-slate-200 bg-surface-bg px-3.5 py-2.5 transition-colors focus-within:border-brand-blue focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-blue/20 ${className}`}
    >
      <MapPin className="h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
      <div className="w-full min-w-0">
        <label
          htmlFor={id}
          className="block text-[11px] font-bold uppercase tracking-wider text-ink-500"
        >
          {label}
        </label>
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full truncate bg-transparent text-sm font-semibold text-navy-900 outline-none placeholder:font-normal placeholder:text-ink-400 sm:text-base"
        />
      </div>
      {dropdownList}
    </div>
  );
}
