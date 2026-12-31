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

type ActionButtonVariant = 'card' | 'accent' | 'outline' | 'gold';
type ActionButtonSize = 'sm' | 'md';

interface ActionButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: ActionButtonVariant;
  size?: ActionButtonSize;
  className?: string;
  external?: boolean;
  icon?: React.ReactNode;
  ariaLabel?: string;
  fullWidth?: boolean;
}

const ACTION_VARIANT_STYLES: Record<
  ActionButtonVariant,
  { wrapper: string; badge: string }
> = {
  card: {
    wrapper:
      'border border-navy-900 bg-navy-900 text-white shadow-sm hover:border-brand-blue hover:bg-brand-blue hover:shadow-md',
    badge:
      'bg-gold-500 text-navy-950 group-hover:bg-white group-hover:text-navy-900',
  },
  accent: {
    wrapper:
      'border border-navy-900 bg-navy-900 text-white shadow-sm hover:border-brand-blue hover:bg-brand-blue hover:shadow-md',
    badge:
      'bg-gold-500 text-navy-950 group-hover:bg-white group-hover:text-navy-900',
  },
  outline: {
    wrapper:
      'border border-navy-900 bg-navy-900 text-white shadow-sm hover:border-brand-blue hover:bg-brand-blue hover:shadow-md',
    badge:
      'bg-gold-500 text-navy-950 group-hover:bg-white group-hover:text-navy-900',
  },
  gold: {
    wrapper:
      'border border-gold-500 bg-gold-500 text-navy-950 shadow-sm hover:border-gold-400 hover:bg-gold-400 hover:shadow-md',
    badge:
      'bg-navy-950 text-gold-400 group-hover:bg-navy-900',
  },
};

export function ActionButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'card',
  size = 'md',
  className = '',
  external = false,
  icon,
  ariaLabel,
  fullWidth = false,
}: ActionButtonProps) {
  const styles = ACTION_VARIANT_STYLES[variant];
  const sizeClasses =
    size === 'sm'
      ? 'min-h-[38px] gap-2.5 py-1 pl-4 pr-1 text-xs sm:text-[13px]'
      : 'min-h-[44px] gap-3 py-1.5 pl-5 pr-1.5 text-sm';
  const badgeSizeClasses = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const iconSizeClasses = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  const baseClasses = `group inline-flex shrink-0 items-center ${
    fullWidth ? 'w-full justify-between' : 'w-fit justify-center'
  } whitespace-nowrap rounded-full font-bold leading-none tracking-[0.01em] transition-all duration-200 active:scale-[0.98] ${sizeClasses} ${styles.wrapper} ${className}`;

  const content = (
    <>
      <span className="inline-flex items-center leading-none">{children}</span>
      <span
        className={`flex shrink-0 items-center justify-center rounded-full transition-all duration-200 ${badgeSizeClasses} ${styles.badge}`}
        aria-hidden="true"
      >
        {icon !== undefined ? (
          <span className="inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
            {icon}
          </span>
        ) : (
          <ArrowRight
            className={`${iconSizeClasses} transition-transform duration-200 group-hover:translate-x-0.5`}
          />
        )}
      </span>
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
