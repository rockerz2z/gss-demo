import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MagneticWrap } from './MotionPrimitives';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  magnetic?: boolean;
  external?: boolean;
  icon?: React.ReactNode;
  disabled?: boolean;
  ariaLabel?: string;
}

export function PrimaryButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  className = '',
  magnetic = true,
  external = false,
  icon,
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const baseClasses = `group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold tracking-[0.02em] text-navy-950 transition-all duration-200 hover:bg-gold-400 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon !== undefined ? (
        icon
      ) : (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  const inner = to ? (
    <Link to={to} className={baseClasses} aria-label={ariaLabel} onClick={onClick}>
      {content}
    </Link>
  ) : href ? (
    <a
      href={href}
      className={baseClasses}
      aria-label={ariaLabel}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {content}
    </button>
  );

  return magnetic ? (
    <MagneticWrap strength={0.14} className="w-full sm:w-auto">
      {inner}
    </MagneticWrap>
  ) : (
    inner
  );
}

export function SecondaryButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'light',
  className = '',
  external = false,
  ariaLabel,
  leadingIcon,
}: ButtonProps & { variant?: 'light' | 'dark'; leadingIcon?: React.ReactNode }) {
  const variantClasses =
    variant === 'dark'
      ? 'border border-white/25 bg-white/5 text-white hover:border-gold-400/70 hover:bg-white/10'
      : 'border border-navy-900/20 bg-white text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white';

  const baseClasses = `group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold tracking-[0.02em] transition-all duration-200 active:scale-[0.98] ${variantClasses} ${className}`;

  const content = (
    <>
      {leadingIcon}
      <span>{children}</span>
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        className={baseClasses}
        aria-label={ariaLabel}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={baseClasses}>
      {content}
    </button>
  );
}
