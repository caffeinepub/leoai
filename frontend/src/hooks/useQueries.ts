import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetDescription() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['description'],
    queryFn: async () => {
      if (!actor) return '';
      try {
        return await actor.getDescription();
      } catch {
        return '';
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveDescription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (description: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.saveDescription(description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['description'] });
    },
  });
}
