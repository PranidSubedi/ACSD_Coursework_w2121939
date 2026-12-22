import { z } from "zod";
import { useState } from "react";
import type { Movie } from "../types/movie";
import type { Genre } from "../types/genres";
import { useNavigate } from "react-router-dom";
import { addToMovieList } from "../services/mockMoviesApi";

const genres: Genre[] = [
    "Action",
    "Adventure",
    "Comedy",
    "Crime",
    "Drama",
    "Horror",
    "Romance",
    "Thriller"
];

export default function AddMovie() {
    const [title, setTitle] = useState<string>("");
    const [releaseDate, setReleaseDate] = useState<string>("");
    const [synopsis, setSynopsis] = useState<string>("");
    const [posterUrl, setPosterUrl] = useState<string>("");
    const [selectedGenre, setSelectedGenre] = useState<Genre[]>([]); //Select multiple wants to return an array, when i converted to string in onchange () => {}, it malfunctioned.
    const navigate = useNavigate();

    const addFormSchema = z.object({
        title: z.string()
            .trim()
            .min(3, "Title must be at least 3 characters.")
            .max(120, "Title must be no more than 120 characters."),
        releaseDate: z.string()
            .min(1, "Date is required."),
        synopsis: z.string()
            .trim()
            .min(10, "Synopsis must be at least 10 characters."),
        posterUrl: z.url()
            .trim()
            .refine(
                (value) => value === "" || isValidHttpUrl(value),
                "Enter a valid HTTP or HTTPS image URL."
            ),
    });

    function isValidHttpUrl(value: string): boolean {
        try {
            const url = new URL(value);
            return url.protocol === "http:" || url.protocol === "https:";
        } catch {
            return false;
        }
    }

    let newMovie: Movie = {
        id: 0,
        title,
        releaseDate,
        synopsis,
        posterUrl,
        genre: selectedGenre.toString(),
    };

    const isValid = addFormSchema.safeParse(newMovie);

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (isValid.success) {
            await addToMovieList(newMovie);
            await navigate("/search");
        }
    }

    return <div>
        <br />
        <br />
        <form onSubmit={handleSubmit}>

            <label htmlFor="title">
                Title
            </label>

            <input
                id="title"
                name="Title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <label htmlFor="date">
                Date
            </label>

            <input
                id="date"
                name="Date"
                type="date"
                required
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
            />

            <label htmlFor="synopsis">
                Synopsis
            </label>

            <input
                id="synopsis"
                name="Synopsis"
                type="text"
                required
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
            />
            <br/>
            <label htmlFor="genre">
                Genre
            </label>
            {genres.map ((genre) => <>
            <br/><label htmlFor= {genre}>
                <input type = "checkbox"
                id = {genre}
                checked = {selectedGenre.includes(genre)} //If the genre is included, it is checked
                onChange = {(e)=>{
                    if (e.target.checked){
                        setSelectedGenre([...selectedGenre, genre]);
                    }
                    else {
                        setSelectedGenre(selectedGenre.filter((selectedGenre)=>(selectedGenre !== genre)));
                    }
                }}
                /> {genre}
            </label></>)}
            <br/>
            <label htmlFor="poster">
                Poster
            </label>

            <input
                id="poster"
                name="Poster"
                type="url"
                required
                value={posterUrl}
                onChange={(e) => setPosterUrl(e.target.value)}
            />
            <button type="submit" >Submit</button>
        </form>
    </div>;

}