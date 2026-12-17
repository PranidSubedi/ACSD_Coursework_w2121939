import HomePageMovieCard from "../components/HomePageMovieCard";
import { useWatchlist } from "../hooks/useWatchlist";
import type { Movie } from "../types/movie";
import { sortMovies } from "../services/mockMoviesApi";
import { useState, useEffect } from "react";

export function Home () {
    const [movies, setMovies] = useState <Movie[]>([]);
    const watchlist = useWatchlist()[0];

    useEffect (()=>{
        setMovies(watchlist)
    }, [watchlist]);

    function sortAlphabetically (){
        setMovies(sortMovies(movies));
    }
    return (<> <div>Home</div>
    <button onClick={sortAlphabetically}>Sort Alphabetically</button>
    { movies? movies.map((movie : Movie) => <HomePageMovieCard movie={movie}/>)
            : <h1>No movie in watchlist</h1>}</>); 
}