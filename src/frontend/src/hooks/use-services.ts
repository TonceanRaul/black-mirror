import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Service } from "../types";

export function useServices() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await actor.getServices();
      return results.map((s) => ({
        id: Number(s.id),
        name: s.name,
        price: Number(s.price),
        durationMinutes: Number(s.durationMinutes),
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 10 * 60 * 1000,
  });
}
