export type FlightStatus =
  | 'scheduled' | 'boarding' | 'departed'
  | 'arrived'   | 'delayed'  | 'cancelled';

export interface Airport {
  iata: string;
  name: string;
  city: string;
  country: string;
}

export interface Flight {
  id: string;
  flightNumber: string;
  origin: Airport;
  destination: Airport;
  scheduledDeparture: string;
  scheduledArrival: string;
  actualDeparture?: string;
  actualArrival?: string;
  status: FlightStatus;
  aircraft: string;
  delayMinutes?: number;
  createdAt: string;
  updatedAt: string;
}