
import type { Movie } from '../types/movie';

export function readWatchlist(key: string) {

        try {
                const item = window.localStorage.getItem(key);
                return item? JSON.parse(item) : [] ; 
        }
        catch (error){
                console.log(error);
                return [];
        }

}

export async function writeWatchlist(key: string, updatedWatchlist: Movie[] | undefined) {
        try {
                const data = JSON.stringify(updatedWatchlist);
                window.localStorage.setItem(key, data) 
        } catch (error) {
                console.log(error);
        }
}
export function readPriorityWatchlist(key: string) {

        try {
                const item = window.localStorage.getItem(key);
                return item? JSON.parse(item) : [] ; 
        }
        catch (error){
                console.log(error);
                return [];
        }

}

export async function writePriorityWatchlist(key: string, updatedPriorityWatchlist: Movie[] | undefined) {
        try {
                const data = JSON.stringify(updatedPriorityWatchlist);
                window.localStorage.setItem(key, data) 
        } catch (error) {
                console.log(error);
        }
}