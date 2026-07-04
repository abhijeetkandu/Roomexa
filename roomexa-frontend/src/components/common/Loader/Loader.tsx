import type { CSSProperties } from 'react';
import './Loader.css';

type SpinnerSize = 'sm' | 'md' | 'lg';
type WrapperMode = 'inline' | 'overlay' | 'fullscreen';

interface SpinnerProps {
  size?: SpinnerSize;
  label?: string;
  mode?: WrapperMode;
}

/* ── Spinner ── */
export const Spinner = ({ size = 'md', label, mode = 'inline' }: SpinnerProps) => {
  const wrapperClass = [
    'spinner-wrapper',
    mode === 'overlay'    ? 'spinner-wrapper--overlay'    : '',
    mode === 'fullscreen' ? 'spinner-wrapper--fullscreen' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClass} role="status" aria-live="polite">
      <div className={`spinner spinner--${size}`} />
      {label && <p className="spinner-label">{label}</p>}
      <span className="sr-only">{label ?? 'Loading…'}</span>
    </div>
  );
};

/* ── Skeleton ── */
type SkeletonShape = 'text' | 'title' | 'circle' | 'rect' | 'card';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  shape?: SkeletonShape;
  style?: CSSProperties;
  className?: string;
}

export const Skeleton = ({
  width = '100%',
  height,
  shape = 'rect',
  style,
  className = '',
}: SkeletonProps) => {
  const classes = [
    'skeleton',
    `skeleton--${shape}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inlineStyle: CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    ...(height ? { height: typeof height === 'number' ? `${height}px` : height } : {}),
    ...style,
  };

  return (
    <span
      className={classes}
      style={inlineStyle}
      aria-hidden="true"
    />
  );
};

/* ── Skeleton Card Preset ── */
export const SkeletonCard = () => (
  <div className="skeleton-card-preset" aria-hidden="true">
    <Skeleton className="skeleton-card-preset__image" shape="rect" height="auto" />
    <div className="skeleton-card-preset__body">
      <Skeleton shape="title" width="60%" />
      <Skeleton shape="text" width="80%" />
      <Skeleton shape="text" width="40%" />
    </div>
  </div>
);

/* ── Skeleton Table Row Preset ── */
export const SkeletonTableRow = () => (
  <div className="skeleton-row-preset" aria-hidden="true">
    <Skeleton shape="circle" width={36} height={36} style={{ flexShrink: 0 }} />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Skeleton shape="text" width="50%" />
      <Skeleton shape="text" width="30%" />
    </div>
    <Skeleton shape="rect" width={64} height={28} />
  </div>
);

export default Spinner;
