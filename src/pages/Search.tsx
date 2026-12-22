import { useEffect, useState } from "react";
import { getAllMovies, searchMovie, writeFullMovieList, readFullMovies } from "../services/mockMoviesApi";
import type { Movie } from "../types/movie";
import SearchPageMovieCard from "../components/SearchPageMovieCard";

export function Search() {
    const [input, setInput] = useState("");
    const [searchedMovies, setSearchedMovies] = useState<Movie[]>([]);


    useEffect(() => {
        async function addMovie() {
            let movies = readFullMovies("AllMovies");
            if (movies.length === 0) {
                movies = await getAllMovies() as Movie[];
                await writeFullMovieList("AllMovies", movies);
            }
            setSearchedMovies(movies);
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

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setInput(e.target.value);
    }
    return <>
        <div>Search</div>
        <input type="text" value={input} onChange={handleChange} />
        {searchedMovies ? searchedMovies.map((movie) => <div key={movie.id}><SearchPageMovieCard movie={movie} /></div>) : <>Empty</>}
    </>;
}