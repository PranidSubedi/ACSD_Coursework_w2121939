import type { Genre } from "../types/genres";
interface GenreFiltersProps {
    onGenreChange: (genre : Genre | "") => void;
}

export function GenreFilters({ onGenreChange }: GenreFiltersProps) {
    return (
        <select onChange={(e) => onGenreChange(e.target.value as Genre)}>
            <option value="">None</option>
            <option value="Action">Action</option>
            <option value="Adventure">Adventure</option>
            <option value="Comedy">Comedy</option>
            <option value="Crime">Crime</option>
            <option value="Drama">Drama</option>
            <option value="Horror">Horror</option>
            <option value="Romance">Romance</option>
            <option value="Thriller">Thriller</option>
        </select>
    );
}