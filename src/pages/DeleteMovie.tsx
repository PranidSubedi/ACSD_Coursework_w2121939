import { useEffect, useState } from "react";
import { getAllMovies, searchMovie, writeFullMovieList } from "../services/mockMoviesApi";
import type { Movie } from "../types/movie";
import { readFullMovies, deleteFromMovieList } from "../services/mockMoviesApi";
import DeletePageMovieCard from "../components/DeletePageMovieCard";
import { usePriorityWatchlist } from "../hooks/usePriorityWatchlist";
import { useWatchlist } from "../hooks/useWatchlist";

export default function DeleteMovie() {
    const [input, setInput] = useState("");
    const [searchedMovies, setSearchedMovies] = useState<Movie[]>([]);
    const priorityWatchlist = usePriorityWatchlist()[0];
    const setPriorityWatchlist = usePriorityWatchlist()[1];
    const watchlist = useWatchlist()[0];
    const setWatchlist = useWatchlist()[1];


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
    function removeFromPriorityWatchList(movie: Movie) {
        if (priorityWatchlist) {
            const alteredPriorityWatchlist = priorityWatchlist.filter((prioritizedMovie: Movie) =>
            (!(
                (prioritizedMovie.id) === (movie.id)
            ))
            ); 
            setPriorityWatchlist(alteredPriorityWatchlist);
        }
    }
    function removeFromWatchlist(movie: Movie) {
        if (watchlist) {
            removeFromPriorityWatchList(movie)
            const alteredWatchlist = watchlist.filter((watchlistedMovie: Movie) =>
            (!(
                (watchlistedMovie.id) === (movie.id)
            ))
            ); 
            setWatchlist(alteredWatchlist);

        }
    }
    async function remove(movie: Movie) {
        await deleteFromMovieList(movie);
        removeFromWatchlist(movie);
        await setSearchedMovies((prev) =>
            prev.filter((m) => (m.id !== movie.id))
        ); //This was done to refresh the page when something is deleted. We added to different page earlier so we just added in the movie card component, but here
        //the page itself has to change.
    }
    return <>
        <div>Delete</div>
        <input type="text" value={input} onChange={handleChange} />
        {searchedMovies ? searchedMovies.map((movie) => <div key={movie.id}><DeletePageMovieCard movie={movie} handleDelete={remove} /></div>) : <>Empty</>}
    </>;
}
