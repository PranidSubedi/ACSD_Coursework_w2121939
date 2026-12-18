import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { readPriorityWatchlist, writePriorityWatchlist } from "../services/mockWatchlistApi";
import type { Movie } from "../types/movie";
import { useAuth } from "../components/AuthProvider";

//This used to use useState and useEffect. it was under the assumption that a custom hook will return the same state everywhere
//However, this was wrong, so the data from the cache was used as the source of truth.

export function usePriorityWatchlist() {
    const {currentUser} = useAuth();
    const user = currentUser?.name;
    const queryClient = useQueryClient();
    const { data: priorityWatchlist , isLoading} = useQuery({
        queryKey: [`${user}'sPriorityWatchlist`],
        queryFn: () => readPriorityWatchlist(`${user}'sPriorityWatchlist`)
    });
    const { mutate } = useMutation({
        mutationFn: (updatedPriorityWatchlist: Movie[]) => {
            return writePriorityWatchlist(`${user}'sPriorityWatchlist`, updatedPriorityWatchlist)
        },
        onSuccess: (_, updatedPriorityWatchlist) => {
            queryClient.setQueryData([`${user}'sPriorityWatchlist`], updatedPriorityWatchlist)
        }
    });

    function setPriorityWatchlist(updatedPriorityWatchlist: Movie[]) {
        mutate(updatedPriorityWatchlist);
    }


    return [priorityWatchlist, setPriorityWatchlist, isLoading] as const;

}