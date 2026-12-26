/**
 * The button's look, apart from the component, so a link in a server component
 * can wear it: `<Link className={getButtonClassName({ variant: 'secondary' })}>`.
 */

export type ButtonVariant =
  | 'primary'    // Solid ink — the one main action
  | 'secondary'  // Outlined — everything else that needs a button
  | 'tertiary'   // An underlined word
  | 'icon'       // Square, icon only
  | 'overlay';   // Paper with ink, for a button placed on a picture

export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonClassNameOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

// Sizes are anchored to a height; the smallest is 44px.
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-[var(--btn-height-sm)] px-[var(--btn-padding-inline-sm)] text-[length:var(--btn-font-size-sm)] gap-[var(--btn-gap-sm)] rounded-[var(--btn-radius-sm)] [--button-icon-size:var(--btn-content-icon-size-sm)]',
  md: 'h-[var(--btn-height-md)] px-[var(--btn-padding-inline-md)] text-[length:var(--btn-font-size-md)] gap-[var(--btn-gap-md)] rounded-[var(--btn-radius-md)] [--button-icon-size:var(--btn-content-icon-size-md)]',
  lg: 'h-[var(--btn-height-lg)] px-[var(--btn-padding-inline-lg)] text-[length:var(--btn-font-size-lg)] gap-[var(--btn-gap-lg)] rounded-[var(--btn-radius-lg)] [--button-icon-size:var(--btn-content-icon-size-lg)]',
};

// Icon buttons are square.
const iconSizeClasses: Record<ButtonSize, string> = {
  sm: 'h-[var(--btn-icon-box-size-sm)] w-[var(--btn-icon-box-size-sm)] rounded-[var(--btn-radius-sm)] [--button-icon-size:var(--btn-icon-only-icon-size-sm)]',
  md: 'h-[var(--btn-icon-box-size-md)] w-[var(--btn-icon-box-size-md)] rounded-[var(--btn-radius-md)] [--button-icon-size:var(--btn-icon-only-icon-size-md)]',
  lg: 'h-[var(--btn-icon-box-size-lg)] w-[var(--btn-icon-box-size-lg)] rounded-[var(--btn-radius-lg)] [--button-icon-size:var(--btn-icon-only-icon-size-lg)]',
};

const primary = [
  '[background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] font-semibold shadow-sm',
  'hover:[background:var(--btn-primary-gradient-hover)] hover:text-[var(--btn-primary-hover-text)]',
].join(' ');

const secondary = [
  'bg-transparent text-[var(--foreground)] font-semibold',
  'border-[length:var(--outline-width)] border-[var(--border-strong)]',
  'hover:bg-[var(--mark)] hover:text-[var(--mark-ink)]',
].join(' ');

// The underline comes from .ds-btn--tertiary in worlds/original.css; the other
// worlds and the app prototypes set the word plain.
const tertiary = [
  'bg-transparent text-[var(--foreground)] font-semibold',
  'hover:bg-[var(--mark)] hover:text-[var(--mark-ink)]',
].join(' ');

const overlay = [
  'bg-[var(--btn-overlay-bg)] text-[var(--btn-overlay-text)] font-semibold',
  'border border-[var(--btn-overlay-border)]',
  'hover:bg-[var(--mark)] hover:text-[var(--mark-ink)] hover:border-[var(--mark)]',
].join(' ');

const variantClasses: Record<ButtonVariant, string> = {
  primary,
  secondary,
  tertiary,
  icon: 'bg-transparent p-0 text-[var(--foreground)] hover:bg-[var(--mark)] hover:text-[var(--mark-ink)]',
  overlay,
};

export function getButtonClassName({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
}: ButtonClassNameOptions = {}) {
  const isIcon = variant === 'icon';

  return [
    `ds-btn ds-btn--${variant}`,
    'inline-flex items-center justify-center shrink-0',
    'transition-colors duration-150 ease-out',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
    'cursor-pointer select-none',
    isIcon ? iconSizeClasses[size] : sizeClasses[size],
    variantClasses[variant],
    disabled && 'opacity-50 pointer-events-none',
    loading && !disabled && 'pointer-events-none',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}
