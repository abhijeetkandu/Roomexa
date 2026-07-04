// Common UI component barrel export
// Import everything from here — never import directly from component subfolders

export { default as Button }       from './Button/Button';
export { default as Input }        from './Input/Input';
export { default as Card }         from './Card/Card';
export { default as Modal }        from './Modal/Modal';
export { default as Table }        from './Table/Table';
export type { Column }             from './Table/Table';
export { default as Spinner, Skeleton, SkeletonCard, SkeletonTableRow } from './Loader/Loader';
export { default as EmptyState }   from './EmptyState/EmptyState';

export {
  default as Badge,
  BookingStatusBadge,
  RoomStatusBadge,
  PaymentStatusBadge,
  StarRating,
} from './Badge/Badge';

export type { BookingStatus, RoomStatus, PaymentStatus } from './Badge/Badge';
