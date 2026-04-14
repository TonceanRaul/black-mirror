import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CancelResult } from "../types";

export function useCancelAppointment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<CancelResult, Error, number>({
    mutationFn: async (id: number): Promise<CancelResult> => {
      if (!actor) throw new Error("Backend not available");
      const result = await actor.cancelAppointment(BigInt(id));
      if (result.__kind__ === "ok") {
        return { ok: null };
      }
      return { notFound: result.notFound };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-appointments"] });
      queryClient.invalidateQueries({ queryKey: ["available-slots"] });
    },
  });
}
