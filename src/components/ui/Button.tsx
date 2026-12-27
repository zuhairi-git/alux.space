'use client';

import React, { forwardRef } from 'react';
import Icon, { type IconProps, type IconSize, type IconTone } from './Icon';
import BrandLoader from './BrandLoader';
import { getButtonClassName, type ButtonSize, type ButtonVariant } from './button-classes';

export type { ButtonSize, ButtonVariant } from './button-classes';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export interface ButtonIconProps extends Omit<IconProps, 'size'> {
  buttonSize?: ButtonSize;
  emphasis?: 'inline' | 'icon-only';
  size?: IconSize;
  tone?: IconTone;
}

const contentIconSizeMap: Record<ButtonSize, IconSize> = {
  sm: 'sm',
  md: 'sm',
  lg: 'md',
};

const iconOnlyIconSizeMap: Record<ButtonSize, IconSize> = {
  sm: 'sm',
  md: 'md',
  lg: 'lg',
};

function getButtonIconSize(buttonSize: ButtonSize, emphasis: 'inline' | 'icon-only') {
  return emphasis === 'icon-only' ? iconOnlyIconSizeMap[buttonSize] : contentIconSizeMap[buttonSize];
}

export function ButtonIcon({
  buttonSize = 'md',
  emphasis = 'inline',
  tone = 'current',
  size,
  ...props
}: ButtonIconProps) {
  return <Icon {...props} size={size ?? getButtonIconSize(buttonSize, emphasis)} tone={tone} />;
}

const buttonIconSlotClassName = [
  'inline-flex shrink-0 items-center justify-center leading-none text-current',
  '[&_svg]:h-[var(--button-icon-size)]',
  '[&_svg]:w-[var(--button-icon-size)]',
  '[&_svg]:shrink-0',
].join(' ');

function ButtonIconSlot({ children }: { children: React.ReactNode }) {
  if (!children) return null;

  // The inner span keeps the underline of a tertiary button to its words.
  return (
    <span className="shrink-0">
      <span className={buttonIconSlotClassName}>{children}</span>
    </span>
  );
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      children,
      className = '',
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled;
    const isIcon = variant === 'icon';
    const iconOnlyContent = children ?? leftIcon ?? rightIcon;

    return (
      <button
        ref={ref}
        disabled={isDisabled || loading}
        aria-disabled={isDisabled || loading}
        aria-busy={loading}
        className={getButtonClassName({ variant, size, loading, disabled: isDisabled, className })}
        {...props}
      >
        {isIcon ? (
          loading ? <ButtonIconSlot><BrandLoader size="inline" /></ButtonIconSlot> : <ButtonIconSlot>{iconOnlyContent}</ButtonIconSlot>
        ) : (
          <>
            {loading ? <ButtonIconSlot><BrandLoader size="inline" /></ButtonIconSlot> : <ButtonIconSlot>{leftIcon}</ButtonIconSlot>}
            {children}
            {!loading && <ButtonIconSlot>{rightIcon}</ButtonIconSlot>}
          </>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
export default Button;
