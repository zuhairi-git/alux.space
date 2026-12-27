/**
 * The button's classes, apart from the component, so a link in a server component
 * can wear them: `<Link className={getButtonClassName({ variant: 'primary' })}>`.
 * The sizes are here; the look is in src/design-system/controls.css.
 *
 * A link that leads somewhere else on the site is usually an <ArrowLink>.
 */

export type ButtonVariant =
  | 'primary'    // Solid, in the accent colour: the one main action
  | 'secondary'  // Words on a hairline: everything else
  | 'tertiary'   // Words; the hairline comes when you point at them
  | 'icon'       // Icon only
  | 'overlay';   // A piece of wall with words on it, for a button on a picture

export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonClassNameOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

// Sizes are anchored to a height; the smallest is 44px.
// On a phone a long label may take a second line, so there it is a least height.
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-[var(--btn-height-sm)] max-sm:h-auto text-[length:var(--btn-font-size-sm)] gap-[var(--btn-gap-sm)] rounded-[var(--btn-radius-sm)] [--button-icon-size:var(--btn-content-icon-size-sm)]',
  md: 'h-[var(--btn-height-md)] max-sm:h-auto text-[length:var(--btn-font-size-md)] gap-[var(--btn-gap-md)] rounded-[var(--btn-radius-md)] [--button-icon-size:var(--btn-content-icon-size-md)]',
  lg: 'h-[var(--btn-height-lg)] max-sm:h-auto max-sm:min-h-[var(--btn-height-lg)] text-[length:var(--btn-font-size-lg)] gap-[var(--btn-gap-lg)] rounded-[var(--btn-radius-lg)] [--button-icon-size:var(--btn-content-icon-size-lg)]',
};

const paddingClasses: Record<ButtonSize, string> = {
  sm: 'px-[var(--btn-padding-inline-sm)]',
  md: 'px-[var(--btn-padding-inline-md)]',
  lg: 'px-[var(--btn-padding-inline-lg)]',
};

// Icon buttons are square.
const iconSizeClasses: Record<ButtonSize, string> = {
  sm: 'h-[var(--btn-icon-box-size-sm)] w-[var(--btn-icon-box-size-sm)] rounded-[var(--btn-radius-sm)] [--button-icon-size:var(--btn-icon-only-icon-size-sm)]',
  md: 'h-[var(--btn-icon-box-size-md)] w-[var(--btn-icon-box-size-md)] rounded-[var(--btn-radius-md)] [--button-icon-size:var(--btn-icon-only-icon-size-md)]',
  lg: 'h-[var(--btn-icon-box-size-lg)] w-[var(--btn-icon-box-size-lg)] rounded-[var(--btn-radius-lg)] [--button-icon-size:var(--btn-icon-only-icon-size-lg)]',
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
    'cursor-pointer select-none',
    isIcon ? iconSizeClasses[size] : sizeClasses[size],
    // The words of a quiet button begin where the line begins.
    (variant === 'primary' || variant === 'overlay') && paddingClasses[size],
    disabled && 'opacity-50 pointer-events-none',
    loading && !disabled && 'pointer-events-none',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}
