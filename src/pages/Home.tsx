import MovieCard from "../components/MovieCard";
import { useWatchlist } from "../hooks/useWatchlist";

export function Home () {
    const movies = useWatchlist()[0];

    return (<> <div>Home</div> 
    { movies? movies.map((movie) => <MovieCard movie={movie}/>): <h1>No movie in watchlist</h1>}</>); 
}