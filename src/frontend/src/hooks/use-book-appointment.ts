import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AppointmentStatus, createActor } from "../backend";
import type { Appointment, BookRequest, BookResult } from "../types";

export function useBookAppointment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<BookResult, Error, BookRequest>({
    mutationFn: async (req: BookRequest): Promise<BookResult> => {
      if (!actor) throw new Error("Backend not available");
      const result = await actor.bookAppointment({
        customerName: req.customerName,
        customerContact: req.customerContact,
        date: req.date,
        hour: req.hour,
        serviceId: BigInt(req.serviceId),
        barberId: BigInt(req.barberId),
      });
      if (result.__kind__ === "ok") {
        const a = result.ok;
        const appt: Appointment = {
          id: Number(a.id),
          barberId: Number(a.barberId),
          serviceId: Number(a.serviceId),
          customerName: a.customerName,
          customerContact: a.customerContact,
          date: a.date,
          hour: a.hour,
          status:
            a.status === AppointmentStatus.active
              ? { active: null }
              : { cancelled: null },
          createdAt: a.createdAt,
        };
        return { ok: appt };
      }
      if (result.__kind__ === "conflict") {
        return { conflict: result.conflict };
      }
      if (result.__kind__ === "invalidBarber") {
        return { invalidBarber: result.invalidBarber };
      }
      return { invalidService: result.invalidService };
    },
    onSuccess: (_, req) => {
      queryClient.invalidateQueries({
        queryKey: ["available-slots", req.barberId, req.date],
      });
      queryClient.invalidateQueries({ queryKey: ["my-appointments"] });
    },
  });
}
