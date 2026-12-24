import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { INDIA_LOCATIONS } from '../../data/indiaLocations';

interface LocationAutocompleteProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  variant?: 'finder' | 'form';
}

export function LocationAutocomplete({
  id = 'qf-location',
  label = 'Location',
  value,
  onChange,
  placeholder = 'Type city or area (India)...',
  variant = 'finder',
}: LocationAutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  const trimmed = value.trim().toLowerCase();

  // Instant smart match from 1st/2nd letter: prefix matches first, then substring matches
  const matches = (() => {
    if (trimmed.length < 1) return INDIA_LOCATIONS.slice(0, 8);
    const prefix: string[] = [];
    const contains: string[] = [];
    for (const loc of INDIA_LOCATIONS) {
      const low = loc.toLowerCase();
      if (low.startsWith(trimmed)) {
        prefix.push(loc);
      } else if (low.includes(trimmed)) {
        contains.push(loc);
      }
      if (prefix.length >= 10) break;
    }
    return [...prefix, ...contains].slice(0, 10);
  })();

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
      setHighlightIdx((prev) => (prev + 1) % Math.max(matches.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx((prev) => (prev - 1 + Math.max(matches.length, 1)) % Math.max(matches.length, 1));
    } else if (e.key === 'Enter' && open && matches[highlightIdx]) {
      e.preventDefault();
      selectItem(matches[highlightIdx]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const dropdownList = open && matches.length > 0 && (
    <ul
      role="listbox"
      className={`absolute inset-x-0 top-full z-40 max-h-64 overflow-y-auto rounded-xl border border-navy-900/15 bg-white py-1.5 shadow-2xl ${
        variant === 'finder' ? 'mt-2' : 'mt-1.5'
      }`}
    >
      <li className="px-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-ink-400">
        {trimmed.length === 0 ? 'Popular Locations (All India)' : `Matches for "${value.trim()}"`}
      </li>
      {matches.map((loc, idx) => (
        <li key={loc} role="option" aria-selected={idx === highlightIdx}>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => selectItem(loc)}
            className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors ${
              idx === highlightIdx
                ? 'bg-brand-blue-soft font-bold text-navy-900'
                : 'text-ink-700 hover:bg-surface-bg'
            }`}
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-blue" aria-hidden="true" />
            <span className="truncate">{loc}</span>
          </button>
        </li>
      ))}
    </ul>
  );

  if (variant === 'form') {
    return (
      <div ref={wrapRef} className="relative">
        <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900">
          {label}
        </label>
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          autoComplete="off"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setHighlightIdx(0);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-300 bg-surface-bg px-4 py-3 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 sm:text-base"
        />
        {dropdownList}
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className="relative flex items-center gap-3 rounded-xl border border-slate-200 bg-surface-bg px-3.5 py-2.5 focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/20 md:col-span-3"
    >
      <MapPin className="h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
      <div className="w-full min-w-0">
        <label htmlFor={id} className="block text-[11px] font-bold uppercase tracking-wider text-ink-500">
          {label}
        </label>
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          autoComplete="off"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setHighlightIdx(0);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm font-semibold text-navy-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
        />
      </div>
      {dropdownList}
    </div>
  );
}
