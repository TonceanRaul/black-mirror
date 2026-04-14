import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { AppointmentStatus, createActor } from "../backend";
import type { Appointment } from "../types";

function mapStatus(
  status: AppointmentStatus,
): { active: null } | { cancelled: null } {
  return status === AppointmentStatus.active
    ? { active: null }
    : { cancelled: null };
}

export function useMyAppointments(contact: string) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Appointment[]>({
    queryKey: ["my-appointments", contact],
    queryFn: async () => {
      if (!actor || !contact.trim()) return [];
      const results = await actor.getAppointmentsByCustomer(contact);
      return results.map((a) => ({
        id: Number(a.id),
        barberId: Number(a.barberId),
        serviceId: Number(a.serviceId),
        customerName: a.customerName,
        customerContact: a.customerContact,
        date: a.date,
        hour: a.hour,
        status: mapStatus(a.status),
        createdAt: a.createdAt,
      }));
    },
    enabled: !!actor && !isFetching && contact.trim().length > 0,
    staleTime: 0,
  });
}
