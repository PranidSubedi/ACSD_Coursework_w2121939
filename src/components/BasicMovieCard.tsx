import type { Movie } from "../types/movie";
interface MovieCardProps {
    movie: Movie;
}

export default function BasicMovieCard({ movie }: MovieCardProps){

    return <>
        <img src={movie.posterUrl} className="photo" />
        <p>Name: {movie.title}</p>
        <p>Release Date: {movie.releaseDate}</p>
        <p>{movie.synopsis}</p>
        </>;
}