import type { Movie } from "../types/movie";

interface MovieCardProps {
    movie : Movie;
} 

export default function HomePageMovieCard ( {movie} : MovieCardProps ) {
    return <> 
    <img src = {movie.posterUrl}/>
    <p>Name: {movie.title}</p>
    <p>Release Date: {movie.releaseDate}</p>
    <p>{movie.synopsis}</p>
    
    </>;
}