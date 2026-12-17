import HomePageMovieCard from "../components/HomePageMovieCard";
import { useWatchlist } from "../hooks/useWatchlist";
import type { Movie } from "../types/movie";
import { sortMovies } from "../services/mockMoviesApi";
import { useState, useEffect } from "react";
import { filterByGenre } from "../services/mockMoviesApi";
import { GenreFilters } from "../components/GenreFilters";
import type { Genre } from "../types/genres";

export function Home () {
    const [movies, setMovies] = useState <Movie[]>([]);
    const watchlist = useWatchlist()[0];

    useEffect (()=>{
        setMovies(watchlist)
    }, [watchlist]);

    function sortAlphabetically (){
        setMovies(sortMovies(movies));
    }
    function handleGenreChange(genre: Genre | "") {
        if (genre === "") {
            setMovies(watchlist);
        } else {
            setMovies(filterByGenre(watchlist, genre));
        }
    }
    
    return (<> <div>Home</div>
    <button onClick={sortAlphabetically}>Sort Alphabetically</button>
    <GenreFilters onGenreChange={handleGenreChange}/>
    { movies? movies.map((movie : Movie) => <HomePageMovieCard movie={movie}/>)
            : <h1>No movie in watchlist</h1>}</>); 
}