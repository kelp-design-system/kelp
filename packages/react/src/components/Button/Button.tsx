import React from 'react';
import styles from './Button.module.css';

/** Visual treatment, independent of color */
export type ButtonVariant = 'filled' | 'outline' | 'ghost' | 'link';
/** Semantic color palette, independent of variant */
export type ButtonColor = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual treatment of the button (filled, outline, ghost, or link) */
  variant?: ButtonVariant;
  /** Semantic color of the button */
  color?: ButtonColor;
  /** Size of the button */
  size?: ButtonSize;
  /** Shows a spinner and disables interaction */
  loading?: boolean;
  /** Renders as full width */
  fullWidth?: boolean;
  /** Icon to show before the label */
  leftIcon?: React.ReactNode;
  /** Icon to show after the label */
  rightIcon?: React.ReactNode;
  /** Renders the button as an anchor pointing to this URL, instead of a <button> */
  href?: string;
  /** Anchor `target`, only applied when `href` is set */
  target?: string;
  /** Anchor `rel`, only applied when `href` is set */
  rel?: string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = 'filled',
      color = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      href,
      target,
      rel,
      disabled,
      children,
      className,
      style,
      onClick,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    const classes = [
      styles.button,
      styles[variant],
      styles[color],
      styles[size],
      loading ? styles.loading : '',
      fullWidth ? styles.fullWidth : '',
      className ?? '',
    ]
      .filter(Boolean)
      .join(' ');

    const content = (
      <>
        {loading && <span className={styles.spinner} aria-hidden="true" />}
        {!loading && leftIcon}
        {children}
        {!loading && rightIcon}
      </>
    );

    if (href) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={isDisabled ? undefined : href}
          target={target}
          rel={rel}
          className={classes}
          aria-disabled={isDisabled || undefined}
          aria-busy={loading || undefined}
          tabIndex={isDisabled ? -1 : undefined}
          style={style}
          onClick={
            isDisabled
              ? (e) => e.preventDefault()
              : (onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined)
          }
          {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        style={style}
        onClick={onClick}
        {...rest}
      >
        {content}
      </button>
    );
  },
);

Button.displayName = 'Button';
