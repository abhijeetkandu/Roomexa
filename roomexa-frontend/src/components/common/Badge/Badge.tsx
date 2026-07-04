import type { ReactNode } from 'react';
import './Badge.css';

/* ── Generic Badge ── */
type BadgeColor = 'success' | 'danger' | 'warning' | 'info' | 'neutral' | 'purple';
type BadgeSize = 'xs' | 'sm' | 'md';

interface BadgeProps {
  color?: BadgeColor;
  size?: BadgeSize;
  withDot?: boolean;
  children: ReactNode;
  className?: string;
}

export const Badge = ({
  color = 'neutral',
  size = 'sm',
  withDot = false,
  children,
  className = '',
}: BadgeProps) => (
  <span className={`badge badge--${color} badge--${size} ${className}`}>
    {withDot && <span className="badge__dot" aria-hidden="true" />}
    {children}
  </span>
);

/* ── Booking Status Badge ── */
export type BookingStatus = 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';

const bookingStatusLabel: Record<BookingStatus, string> = {
  CONFIRMED:   'Confirmed',
  CHECKED_IN:  'Checked In',
  CHECKED_OUT: 'Checked Out',
  CANCELLED:   'Cancelled',
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export const BookingStatusBadge = ({ status, className = '' }: StatusBadgeProps) => (
  <span className={`status-badge status-badge--${status} ${className}`}>
    <span className="status-badge__dot" aria-hidden="true" />
    {bookingStatusLabel[status as BookingStatus] ?? status}
  </span>
);

/* ── Room Status Badge ── */
export type RoomStatus = 'AVAILABLE' | 'BOOKED';

const roomStatusLabel: Record<RoomStatus, string> = {
  AVAILABLE: 'Available',
  BOOKED:    'Booked',
};

export const RoomStatusBadge = ({ status, className = '' }: StatusBadgeProps) => (
  <span className={`status-badge status-badge--${status} ${className}`}>
    <span className="status-badge__dot" aria-hidden="true" />
    {roomStatusLabel[status as RoomStatus] ?? status}
  </span>
);

/* ── Payment Status Badge ── */
export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'PAID' | 'FAILED' | 'REFUNDED';

const paymentStatusLabel: Record<PaymentStatus, string> = {
  PENDING:  'Pending',
  SUCCESS:  'Success',
  PAID:     'Paid',
  FAILED:   'Failed',
  REFUNDED: 'Refunded',
};

export const PaymentStatusBadge = ({ status, className = '' }: StatusBadgeProps) => (
  <span className={`status-badge status-badge--${status} ${className}`}>
    <span className="status-badge__dot" aria-hidden="true" />
    {paymentStatusLabel[status as PaymentStatus] ?? status}
  </span>
);

/* ── Star Rating ── */
interface StarRatingProps {
  value: number;   // 0–5
  max?: number;
  showValue?: boolean;
}

export const StarRating = ({ value, max = 5, showValue = true }: StarRatingProps) => {
  const stars = Array.from({ length: max }, (_, i) => i + 1);

  return (
    <span className="star-rating" aria-label={`Rating: ${value} out of ${max}`}>
      {stars.map((star) => (
        <span
          key={star}
          className={`star-rating__star ${star <= Math.round(value) ? '' : 'star-rating__star--empty'}`}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
      {showValue && (
        <span className="star-rating__value">{Number(value).toFixed(1)}</span>
      )}
    </span>
  );
};

export default Badge;
