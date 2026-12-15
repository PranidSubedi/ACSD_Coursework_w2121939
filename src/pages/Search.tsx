import { useEffect, useState } from "react";
import { getAllMovies, searchMovie } from "../services/mockMoviesApi";
import type { Movie } from "../types/movie";
import MovieCard from "../components/MovieCard";

export function Search() {
    const [input, setInput] = useState("");
    const [searchedMovies, setSearchedMovies] = useState<Movie[]>([]);

    useEffect(() => {
        async function addMovie() {
            const allMovies = await getAllMovies() as Movie[];
            await setSearchedMovies(allMovies);
        }
        addMovie();
    }
        , []);

    useEffect(() => {
        async function addMovie() {
            const searchedMovie = await searchMovie(input) as Movie[];
            await setSearchedMovies(searchedMovie);
        }
        addMovie();
    }
        , [input]);
    
    function handleChange(e :  React.ChangeEvent<HTMLInputElement>){
        setInput(e.target.value);
    }
    return <> 
    <input type="text" value = {input} onChange={handleChange}/>
    {searchedMovies? searchedMovies.map((movie) => <MovieCard movie = {movie} />) : <>Empty </>}
    </>;
}