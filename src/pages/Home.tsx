import HomePageMovieCard from "../components/HomePageMovieCard";
import { useWatchlist } from "../hooks/useWatchlist";
import type { Movie } from "../types/movie";
import { sortMovies } from "../services/mockMoviesApi";
import { useState, useEffect } from "react";
import { filterByGenre } from "../services/mockMoviesApi";
import { GenreFilters } from "../components/GenreFilters";
import type { Genre } from "../types/genres";

export function getPage (currentPage : number , movies : Movie[]) {
    const moviesPerPage = 10;

    const lastIndexOfPage = currentPage * moviesPerPage; //For first page it will be 1 * 10, for second 2*10 and so on
    const firstIndexOfPage = lastIndexOfPage - moviesPerPage;

    return movies.slice (firstIndexOfPage, lastIndexOfPage);
}

export function Home () {
    const [movies, setMovies] = useState <Movie[]>([]);
    const watchlist = useWatchlist()[0];
    // const currentPage = useState(1);
    

    useEffect (()=>{
        setMovies(watchlist)
    }, [watchlist]);

    // useEffect (()=>{

    //     }
    //           ,[currentPage]);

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
    { movies? movies.map((movie : Movie) => <div key = {movie.id}><HomePageMovieCard  movie={movie}/></div>)
            : <h1>No movie in watchlist</h1>}</>); 
}