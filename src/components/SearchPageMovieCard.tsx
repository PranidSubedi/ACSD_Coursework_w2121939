import type { Movie } from "../types/movie";
import { useWatchlist } from "../hooks/useWatchlist";

interface SearchMovieCardProps {
    movie: Movie;
}

export default function SearchPageMovieCard({ movie }: SearchMovieCardProps) {
    
    const [watchlist, setWatchlist] = useWatchlist();
    function addToWatchlist (movie : Movie) {
    if (watchlist){
    setWatchlist([...watchlist, movie]);}
    else{
        setWatchlist([movie]);
    }
}

    return <>
        <img src={movie.posterUrl} />
        <p>Name: {movie.title}</p>
        <p>Release Date: {movie.releaseDate}</p>
        <p>{movie.synopsis}</p>
        <button onClick={()=>addToWatchlist(movie)}>+</button>
    </>;
}