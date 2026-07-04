import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react';
import './Button.css';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline-primary';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  iconOnly?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
}

type ButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    as?: 'button';
    href?: never;
  };

type AnchorProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    as: 'a';
    href: string;
  };

type Props = ButtonProps | AnchorProps;

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      iconOnly = false,
      leftIcon,
      rightIcon,
      children,
      className = '',
      as: Tag = 'button',
      ...rest
    },
    ref
  ) => {
    const disabled = Tag === 'button' ? (rest as ButtonHTMLAttributes<HTMLButtonElement>).disabled : false;
    const isDisabled = disabled || loading;
    const classes = [
      'btn',
      `btn--${variant}`,
      `btn--${size}`,
      loading ? 'btn--loading' : '',
      fullWidth ? 'btn--full' : '',
      iconOnly ? 'btn--icon' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const content = (
      <>
        {loading && <span className="btn__spinner" aria-hidden="true" />}
        {!loading && leftIcon && <span className="btn__icon-left" aria-hidden="true">{leftIcon}</span>}
        {children && <span className="btn__label">{children}</span>}
        {!loading && rightIcon && <span className="btn__icon-right" aria-hidden="true">{rightIcon}</span>}
      </>
    );

    if (Tag === 'a') {
      const { href, ...anchorRest } = rest as AnchorProps;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={classes}
          href={href}
          {...anchorRest}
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
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
