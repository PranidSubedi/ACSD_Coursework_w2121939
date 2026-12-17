import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { readPriorityWatchlist, writePriorityWatchlist } from "../services/mockWatchlistApi";
import type { Movie } from "../types/movie";

//This used to use useState and useEffect. it was under the assumption that a custom hook will return the same state everywhere
//However, this was wrong, so the data from the cache was used as the source of truth.

export function usePriorityWatchlist() {

    const queryClient = useQueryClient();
    const { data: priorityWatchlist , isLoading} = useQuery({
        queryKey: ["priorityWatchlist"],
        queryFn: () => readPriorityWatchlist("priorityWatchlist")
    });
    const { mutate } = useMutation({
        mutationFn: (updatedPriorityWatchlist: Movie[]) => {
            return writePriorityWatchlist("priorityWatchlist", updatedPriorityWatchlist)
        },
        onSuccess: (_, updatedPriorityWatchlist) => {
            queryClient.setQueryData(["priorityWatchlist"], updatedPriorityWatchlist)
        }
    });

    function setPriorityWatchlist(updatedPriorityWatchlist: Movie[]) {
        mutate(updatedPriorityWatchlist);
    }


    return [priorityWatchlist, setPriorityWatchlist, isLoading] as const;

}