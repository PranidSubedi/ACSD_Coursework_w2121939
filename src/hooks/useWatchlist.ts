import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {readWatchlist, writeWatchlist} from "../services/mockWatchlistApi";
import {useEffect, useState} from "react";
import type {Movie} from "../types/movie";

export function useWatchlist() {

    const queryClient = useQueryClient();
    const {data, isSuccess} = useQuery({
        queryKey: ["watchlist"],
        queryFn: () => readWatchlist("watchlist")
    });
    const {mutate} = useMutation({
        mutationFn: (updatedWatchlist : Movie[]) => {
            return writeWatchlist("watchlist", updatedWatchlist)
        },
        onSuccess: () => {
            queryClient.setQueryData(["watchlist"], watchlist)
        }
    });
    const [watchlist, setWatchlist] = useState < Movie[] | undefined > ();

    useEffect(() => {
        if (isSuccess) {
            setWatchlist(data);
        }
    }, [data, isSuccess])
    useEffect(() => {
        if (isSuccess && watchlist !== undefined) {
            mutate(watchlist as Movie[]);
        }
    }, [watchlist, isSuccess]);

    return [watchlist, setWatchlist];

}