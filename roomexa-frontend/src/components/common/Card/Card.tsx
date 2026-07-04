import { type HTMLAttributes, type ReactNode } from 'react';
import './Card.css';

type CardVariant = 'default' | 'flat' | 'elevated' | 'outlined' | 'accent';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  hoverable?: boolean;
  children: ReactNode;
}

interface CardImageProps {
  src: string;
  alt: string;
}

interface CardHeaderProps {
  title?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
}

interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/* ── Root ── */
function Card({ variant = 'default', hoverable = false, className = '', children, ...rest }: CardProps) {
  const classes = [
    'card',
    `card--${variant}`,
    hoverable ? 'card--hoverable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

/* ── Sub-components ── */
function CardImageWrapper({ src, alt }: CardImageProps) {
  return (
    <div className="card__image-wrapper">
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

function CardHeader({ title, action, children }: CardHeaderProps) {
  return (
    <div className="card__header">
      {title && <h3 className="card__header-title">{title}</h3>}
      {children}
      {action && <div className="card__header-action">{action}</div>}
    </div>
  );
}

function CardBody({ size = 'md', className = '', children, ...rest }: CardBodyProps) {
  const cls = [
    'card__body',
    size !== 'md' ? `card__body--${size}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
}

function CardFooter({ className = '', children, ...rest }: CardFooterProps) {
  return (
    <div className={`card__footer ${className}`} {...rest}>
      {children}
    </div>
  );
}

function CardTitle({ children, className = '', style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return <h3 className={`card__title ${className}`} style={style}>{children}</h3>;
}

function CardSubtitle({ children, className = '', style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return <p className={`card__subtitle ${className}`} style={style}>{children}</p>;
}

function CardDescription({ children, className = '', style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return <p className={`card__description ${className}`} style={style}>{children}</p>;
}

/* ── Attach sub-components ── */
Card.Image   = CardImageWrapper;
Card.Header  = CardHeader;
Card.Body    = CardBody;
Card.Footer  = CardFooter;
Card.Title   = CardTitle;
Card.Subtitle = CardSubtitle;
Card.Description = CardDescription;

export default Card;
