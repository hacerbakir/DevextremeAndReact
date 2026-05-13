import type { Airport } from './flight';

export type CrewRole =
  | 'captain' | 'first_officer'
  | 'cabin_chief' | 'cabin_crew' | 'ground_crew';

export type CrewStatus = 'active' | 'on_leave' | 'suspended' | 'retired';

export interface CrewMember {
  id: string;
  employeeId: string;
  fullName: string;
  email: string;
  phone: string;
  role: CrewRole;
  status: CrewStatus;
  licenseNumber?: string;
  licenseExpiry?: string;
  baseAirport: Airport;
  joinedAt: string;
}