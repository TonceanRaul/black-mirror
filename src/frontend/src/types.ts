export interface Barber {
  id: number;
  name: string;
  specialty: string;
  bio: string;
}

export interface Service {
  id: number;
  name: string;
  price: number;
  durationMinutes: number;
}

export type AppointmentStatus = { active: null } | { cancelled: null };

export interface Appointment {
  id: number;
  barberId: number;
  serviceId: number;
  customerName: string;
  customerContact: string;
  date: string;
  hour: string;
  status: AppointmentStatus;
  createdAt: bigint;
}

export interface BookRequest {
  barberId: number;
  serviceId: number;
  customerName: string;
  customerContact: string;
  date: string;
  hour: string;
}

export type BookResult =
  | { ok: Appointment }
  | { conflict: string }
  | { invalidBarber: string }
  | { invalidService: string };

export type CancelResult = { ok: null } | { notFound: string };

export function isAppointmentActive(status: AppointmentStatus): boolean {
  return "active" in status;
}
