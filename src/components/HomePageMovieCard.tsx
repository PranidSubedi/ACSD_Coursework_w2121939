import type { Movie } from "../types/movie";
import { usePriorityWatchlist } from "../hooks/usePriorityWatchlist";

interface MovieCardProps {
    movie : Movie;
} 

export default function HomePageMovieCard ( {movie} : MovieCardProps ) {
    const priorityWatchlist = usePriorityWatchlist()[0];
    const setPriorityWatchlist = usePriorityWatchlist()[1];
    const idsOfMoviesInPriorityWatchlist: number[] = priorityWatchlist ? 
                                                        priorityWatchlist.map((watchlistedMovie: Movie) => (watchlistedMovie.id)) 
                                                        :[];

    function addToPriorityWatchlist (movie: Movie) {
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

    return <> 
    <img src = {movie.posterUrl} className = "photo"/>
    <p>Name: {movie.title}</p>
    <p>Release Date: {movie.releaseDate}</p>
    <p>{movie.synopsis}</p>
    {idsOfMoviesInPriorityWatchlist.includes(movie.id) ?
            <div>Already Prioritized</div>
            : <button onClick={() => addToPriorityWatchlist(movie)}>Prioritize</button>}

    </>;
}