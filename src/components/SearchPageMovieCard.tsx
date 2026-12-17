import type { Movie }
    from "../types/movie";
import { useWatchlist } from "../hooks/useWatchlist";
import "../styles/SearchPageMovieCard.css";

interface SearchMovieCardProps {
    movie: Movie;
}

export default function SearchPageMovieCard({ movie }: SearchMovieCardProps) {

    const watchlist = useWatchlist()[0];
    const setWatchlist = useWatchlist()[1];
    const idsOfMoviesInWatchlist: number[] = watchlist ? 
                                                        watchlist.map((watchlistedMovie: Movie) => (watchlistedMovie.id)) 
                                                        :[];

    function addToWatchlist(movie: Movie) {
        if (idsOfMoviesInWatchlist.includes(movie.id)) {
            return;
        }
        if (watchlist) {
            setWatchlist([
                ...watchlist,
                movie
            ]);
        } else {
            setWatchlist([movie]);
        }
    }

    return <> < img src={
        movie.posterUrl
    }
        className="photo" /> <p>Name: {movie.title}</p>
        <p>Release Date: {movie.releaseDate}</p>
        <p>{movie.synopsis}</p>
        {idsOfMoviesInWatchlist.includes(movie.id) ?
            <div>Already in watchlist</div>
            : <button onClick={() => addToWatchlist(movie)}>+</button>}

    </>;
}