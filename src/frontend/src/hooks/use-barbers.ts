import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Barber } from "../types";

export function useBarbers() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Barber[]>({
    queryKey: ["barbers"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await actor.getBarbers();
      return results.map((b) => ({
        id: Number(b.id),
        name: b.name,
        specialty: b.specialty,
        bio: b.bio,
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 10 * 60 * 1000,
  });
}
