import PrioritizedPageMovieCard from "../components/PrioritizedPageMoviecard";
import { usePriorityWatchlist } from "../hooks/usePriorityWatchlist";
import { GenreFilters } from "../components/GenreFilters";
import type { Movie } from "../types/movie";
import type { Genre } from "../types/genres";
import { useEffect, useState } from "react";
import { filterByGenre } from "../services/mockMoviesApi";

export function Prioritized () {
    const [priorityMovies, setPriorityMovies] = useState<Movie[]> ([]);
    const priorityWatchlist = usePriorityWatchlist()[0];
    useEffect(()=>{
        setPriorityMovies(priorityWatchlist);
    },[priorityWatchlist])
    function handleGenreChange(genre: Genre | "") {
            if (genre === "") {
                setPriorityMovies(priorityWatchlist);
            } else {
                setPriorityMovies(filterByGenre(priorityWatchlist, genre));
            }
        }
        
    return <> 
    <div>Prioritized</div>
    <GenreFilters onGenreChange={handleGenreChange}/>
    {priorityMovies? priorityMovies.map((movie : Movie) => (<div key = {movie.id}><PrioritizedPageMovieCard movie={movie}/></div>)): <div>Prioritize Something</div>}
    </>;
}