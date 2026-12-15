import MovieCard from "../components/MovieCard";
import { getAllMovies } from "../services/mockMoviesApi";
import type { Movie } from "../types/movie";
import { useEffect, useState } from "react";

export function Home () {
    const [movies, setMovies] = useState<Movie[]> ([]);
    useEffect ( () => {
        async function loadMovies() {
            const fetchedMovies = await getAllMovies();
            
            setMovies(fetchedMovies);
        } 
        loadMovies(); }
        ,[]);
    return (<> <div>Home</div>
    {movies.map((movie) => <MovieCard movie={movie}/>)}</>); 
}