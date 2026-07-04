export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED' | 'REFUNDED';
export type PaymentMethod = 'CREDIT_CARD' | 'DEBIT_CARD' | 'PAYPAL' | 'CASH';

export interface PaymentResponse {
  id: number;
  bookingId: number;
  customerName: string;
  amount: number;
  paymentDate: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  transactionId: string;
}

export interface CreatePaymentRequest {
  bookingId: number;
  amount: number;
  paymentMethod: PaymentMethod;
}
