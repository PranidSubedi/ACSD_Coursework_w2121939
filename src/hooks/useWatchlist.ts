import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { readWatchlist, writeWatchlist } from "../services/mockWatchlistApi";
import type { Movie } from "../types/movie";

//This used to use useState and useEffect. it was under the assumption that a custom hook will return the same state everywhere
//However, this was wrong, so the data from the cache was used as the source of truth.

export function useWatchlist() {

    const queryClient = useQueryClient();
    const { data: watchlist , isLoading} = useQuery({
        queryKey: ["watchlist"],
        queryFn: () => readWatchlist("watchlist")
    });
    const { mutate } = useMutation({
        mutationFn: (updatedWatchlist: Movie[]) => {
            return writeWatchlist("watchlist", updatedWatchlist)
        },
        onSuccess: (_, updatedWatchlist) => {
            queryClient.setQueryData(["watchlist"], updatedWatchlist)
        }
    });

    function setWatchlist(updatedWatchlist: Movie[]) {
        mutate(updatedWatchlist);
    }


    return [watchlist, setWatchlist, isLoading] as const;

}