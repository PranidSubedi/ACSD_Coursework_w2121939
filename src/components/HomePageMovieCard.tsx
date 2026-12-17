import type { Movie } from "../types/movie";
import { usePriorityWatchlist } from "../hooks/usePriorityWatchlist";
import { useWatchlist } from "../hooks/useWatchlist";

interface MovieCardProps {
    movie: Movie;
}

export default function HomePageMovieCard({ movie }: MovieCardProps) {
    const priorityWatchlist = usePriorityWatchlist()[0];
    const setPriorityWatchlist = usePriorityWatchlist()[1];
    const watchlist = useWatchlist()[0];
    const setWatchlist = useWatchlist()[1];

    const idsOfMoviesInPriorityWatchlist: number[] = priorityWatchlist ?
        priorityWatchlist.map((watchlistedMovie: Movie) => (watchlistedMovie.id))
        : [];

    function addToPriorityWatchlist(movie: Movie) {
        if (idsOfMoviesInPriorityWatchlist.includes(movie.id)) {
            return;
        }
        if (priorityWatchlist) {
            setPriorityWatchlist([
                ...priorityWatchlist,
                movie
            ]);
        } else {
            setPriorityWatchlist([movie]);
        }
    }
    function removeFromPriorityWatchList(movie: Movie) {
        if (priorityWatchlist) {
            const alteredPriorityWatchlist = priorityWatchlist.filter((prioritizedMovie: Movie) =>
            (!(
                (prioritizedMovie.id) === (movie.id)
            ))
            ); //made a list nnot including that value. filter only makes the list of those whose id doesn't match
            setPriorityWatchlist(alteredPriorityWatchlist);
        }
    }
    function removeFromWatchlist(movie: Movie) {
        if (watchlist) {
            removeFromPriorityWatchList(movie)
            const alteredWatchlist = watchlist.filter((watchlistedMovie: Movie) =>
            (!(
                (watchlistedMovie.id) === (movie.id)
            ))
            ); //made a list nnot including that value. 
            //filter only makes the list of those whose id doesn't match
            setWatchlist(alteredWatchlist);

        }
    }

    return <>
        <img src={movie.posterUrl} className="photo" />
        <p>Name: {movie.title}</p>
        <p>Release Date: {movie.releaseDate}</p>
        <p>{movie.synopsis}</p>
        {idsOfMoviesInPriorityWatchlist.includes(movie.id) ?
            <button onClick={() => removeFromPriorityWatchList(movie)}>Remove Priority</button>
            : <button onClick={() => addToPriorityWatchlist(movie)}>Prioritize</button>}
        <button onClick={() => removeFromWatchlist(movie)}>Remove from Watchlist</button>
    </>;
}