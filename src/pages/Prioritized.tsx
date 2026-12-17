import PrioritizedPageMovieCard from "../components/PrioritizedPageMoviecard";
import { usePriorityWatchlist } from "../hooks/usePriorityWatchlist";
import type { Movie } from "../types/movie";

export function Prioritized () {
    const priorityWatchlist = usePriorityWatchlist()[0];

    return <> 
    {priorityWatchlist? priorityWatchlist.map((movie : Movie) => (<PrioritizedPageMovieCard movie={movie}/>)): <div>Prioritize Something</div>}
    </>;
}