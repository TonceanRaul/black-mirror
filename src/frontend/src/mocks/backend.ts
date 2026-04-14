import type { backendInterface } from "../backend";
import { AppointmentStatus } from "../backend";

export const mockBackend: backendInterface = {
  getBarbers: async () => [
    { id: BigInt(1), name: "Marcus", specialty: "Classic Cuts", bio: "Master of timeless cuts with over 10 years of experience." },
    { id: BigInt(2), name: "DeShawn", specialty: "Fade Specialist", bio: "Precision fades and sharp lines are his signature." },
    { id: BigInt(3), name: "Valentina", specialty: "Beard Artistry", bio: "Transforms beards into works of art." },
    { id: BigInt(4), name: "Kai", specialty: "Modern Styles", bio: "Cutting-edge techniques for the contemporary look." },
  ],

  getServices: async () => [
    { id: BigInt(1), name: "Classic Haircut", price: BigInt(25), durationMinutes: BigInt(30) },
    { id: BigInt(2), name: "Beard Trim & Shape", price: BigInt(20), durationMinutes: BigInt(20) },
    { id: BigInt(3), name: "Wash + Cut", price: BigInt(40), durationMinutes: BigInt(50) },
    { id: BigInt(4), name: "Specialty Style", price: BigInt(55), durationMinutes: BigInt(60) },
  ],

  getAvailableSlots: async (_barberId, _date) => [
    "9:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
  ],

  bookAppointment: async (req) => ({
    __kind__: "ok",
    ok: {
      id: BigInt(1),
      customerName: req.customerName,
      customerContact: req.customerContact,
      date: req.date,
      hour: req.hour,
      serviceId: req.serviceId,
      barberId: req.barberId,
      status: AppointmentStatus.active,
      createdAt: BigInt(Date.now()),
    },
  }),

  cancelAppointment: async (_id) => ({ __kind__: "ok", ok: null }),

  getAppointmentsByCustomer: async (_customerContact) => [
    {
      id: BigInt(1),
      customerName: "John Doe",
      customerContact: "john@example.com",
      date: "2026-04-15",
      hour: "10:00",
      serviceId: BigInt(1),
      barberId: BigInt(1),
      status: AppointmentStatus.active,
      createdAt: BigInt(Date.now()),
    },
  ],
};
