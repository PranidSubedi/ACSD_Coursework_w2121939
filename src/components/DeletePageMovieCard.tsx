import type { Movie } from "../types/movie";
import "../styles/SearchPageMovieCard.css";
import BasicMovieCard from "./BasicMovieCard";


interface DeleteMovieCardProps {
    movie: Movie;
    handleDelete: (movie: Movie) => void;
}

export default function DeletePageMovieCard({ movie, handleDelete }: DeleteMovieCardProps) {

    return <>
        <BasicMovieCard movie={movie} />
        <button onClick={() => handleDelete(movie)}>Delete</button>

    </>;
}