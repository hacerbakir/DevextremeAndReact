import type { Flight } from './flight';

export type CompensationStatus =
  | 'draft' | 'submitted' | 'under_review'
  | 'approved' | 'rejected' | 'paid';

export type CompensationReason =
  | 'flight_delay' | 'flight_cancellation' | 'overbooking'
  | 'baggage_loss' | 'baggage_damage' | 'downgrade' | 'denied_boarding';

export interface Passenger {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passportNumber?: string;
  nationalId?: string;
}

export interface CompensationItem {
  id: string;
  description: string;
  amount: number;
  currency: string;
  category: 'cash' | 'voucher' | 'miles' | 'refund';
}

export interface CompensationClaim {
  id: string;
  claimNumber: string;
  status: CompensationStatus;
  reason: CompensationReason;
  flight: Pick<Flight, 'id' | 'flightNumber' | 'origin' | 'destination' | 'scheduledDeparture'>;
  passenger: Passenger;
  items: CompensationItem[];
  totalAmount: number;
  currency: string;
  submittedAt?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  approvedAt?: string;
  paidAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}