import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ServiceId = bigint;
export type Timestamp = bigint;
export type BarberId = bigint;
export interface Barber {
    id: BarberId;
    bio: string;
    name: string;
    specialty: string;
}
export interface Service {
    id: ServiceId;
    name: string;
    durationMinutes: bigint;
    price: bigint;
}
export type CancelResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "notFound";
    notFound: string;
};
export type BookResult = {
    __kind__: "ok";
    ok: Appointment;
} | {
    __kind__: "conflict";
    conflict: string;
} | {
    __kind__: "invalidBarber";
    invalidBarber: string;
} | {
    __kind__: "invalidService";
    invalidService: string;
};
export interface BookRequest {
    customerName: string;
    customerContact: string;
    date: string;
    hour: string;
    serviceId: ServiceId;
    barberId: BarberId;
}
export type AppointmentId = bigint;
export interface Appointment {
    id: AppointmentId;
    customerName: string;
    status: AppointmentStatus;
    customerContact: string;
    date: string;
    hour: string;
    createdAt: Timestamp;
    serviceId: ServiceId;
    barberId: BarberId;
}
export enum AppointmentStatus {
    active = "active",
    cancelled = "cancelled"
}
export interface backendInterface {
    bookAppointment(req: BookRequest): Promise<BookResult>;
    cancelAppointment(id: AppointmentId): Promise<CancelResult>;
    getAppointmentsByCustomer(customerContact: string): Promise<Array<Appointment>>;
    getAvailableSlots(barberId: BarberId, date: string): Promise<Array<string>>;
    getBarbers(): Promise<Array<Barber>>;
    getServices(): Promise<Array<Service>>;
}
