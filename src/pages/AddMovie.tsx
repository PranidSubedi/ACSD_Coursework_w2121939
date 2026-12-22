import { z } from "zod";
import { useState } from "react";
import type { Movie } from "../types/movie";
import type { Genre } from "../types/genres";
import { useNavigate } from "react-router-dom";
import { addToMovieList } from "../services/mockMoviesApi";

export default function AddMovie() {
    const [title, setTitle] = useState <string> ("");
    const [releaseDate, setReleaseDate] = useState <string> ("");
    const [synopsis, setSynopsis] = useState <string>("");
    const [posterUrl, setPosterUrl] = useState <string> ("");
    const [genre, setGenre] = useState <Genre[]> ([]);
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

    let newMovie : Movie = {
        id : 0,
        title,
        releaseDate,
        synopsis,
        posterUrl,
        genre : "" // To Fix
    };
    
    const isValid = addFormSchema.safeParse(newMovie);

async function handleSubmit (e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (isValid.success){
            await addToMovieList(newMovie);
            await navigate ("/search");
        }
    }
    // releaseDate : string;
// synopsis : string;
// posterUrl : string;
// genre : string;
    return <div>
        <br/>
        <br/>
        <form onSubmit={handleSubmit}>

        <label htmlFor="title">
          Title
        </label>

        <input
          id="title"
          name = "Title"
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
          type= "date"
          required
          value={releaseDate}
          onChange={(e) => setReleaseDate(e.target.value)}
        />

        <label htmlFor="synopsis">
          Synopsis
        </label>

        <input
          id="synopsis"
          name = "Synopsis"
          type="text"
          required
          value={synopsis}
          onChange={(e) => setSynopsis(e.target.value)}
        />
{/* 
        <label htmlFor="genre">
          Genre
        </label>

        <select id = "genre" onChange={(e) => setGenre(e.target.value as Genre)} required>
            <option value="None">None</option>
            <option value="Action">Action</option>
            <option value="Adventure">Adventure</option>
            <option value="Comedy">Comedy</option>
            <option value="Crime">Crime</option>
            <option value="Drama">Drama</option>
            <option value="Horror">Horror</option>
            <option value="Romance">Romance</option>
            <option value="Thriller">Thriller</option>
        </select> */}

        <label htmlFor="poster">
          Poster
        </label>

        <input
          id="poster"
          name ="Poster"
          type="url"
          required
          value={posterUrl}
          onChange={(e) => setPosterUrl(e.target.value)}
        />
        <button type="submit" >Submit</button>
        </form>
    </div>;

}