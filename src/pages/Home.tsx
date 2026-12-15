import HomePageMovieCard from "../components/HomePageMovieCard";
import { useWatchlist } from "../hooks/useWatchlist";
import type { Movie } from "../types/movie";

export function Home () {
    const movies = useWatchlist()[0];

    return (<> <div>Home</div> 
    { movies? movies.map((movie : Movie) => <HomePageMovieCard movie={movie}/>)
            : <h1>No movie in watchlist</h1>}</>); 
}