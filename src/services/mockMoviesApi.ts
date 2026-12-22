import type { Movie } from "../types/movie";
import type { Genre } from "../types/genres";

// const movies: Movie[] = [
//   {
//     "id": 1,
//     "title": "Some Like It Hot",
//     "releaseDate": "1959-03-29",
//     "synopsis": "Two musicians disguise themselves as women and join an all-female band to escape gangsters.",
//     "posterUrl": "https://static1.srcdn.com/wordpress/wp-content/uploads/2023/11/some-like-it-hot-movie-poster.jpeg",
//     "genre": "Comedy, Romance, Crime"
//   },
//   {
//     "id": 2,
//     "title": "The Apartment",
//     "releaseDate": "1960-06-15",
//     "synopsis": "An office worker lends his apartment to executives and falls in love with an elevator operator.",
//     "posterUrl": "https://cdn.posteritati.com/posters/000/000/052/603/the-apartment-md-web.jpg",
//     "genre": "Comedy, Drama, Romance"
//   },
//   {
//     "id": 3,
//     "title": "Sunset Boulevard",
//     "releaseDate": "1950-08-10",
//     "synopsis": "A struggling screenwriter becomes involved with a forgotten silent-film star.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/4hSSLGp9e6d7KzqaRvq2edlnMGq.jpg",
//     "genre": "Drama, Film Noir"
//   },
//   {
//     "id": 4,
//     "title": "Double Indemnity",
//     "releaseDate": "1944-07-06",
//     "synopsis": "An insurance salesman becomes involved in a murder conspiracy with a seductive housewife.",
//     "posterUrl": "https://sothebys-md.brightspotcdn.com/dims4/default/c27a3e0/2147483647/strip/true/crop/1030x2000+0+0/resize/4096x7953!/quality/90/?url=http:%2F%2Fsothebys-brightspot.s3.amazonaws.com%2Fmedia-desk%2Fwebnative%2Fimages%2F41%2Fcb%2F2325ddfa40d49257a1260c9eed6a%2Fl26102-dlb56-1.jpg",
//     "genre": "Crime, Drama, Film Noir, Thriller"
//   },
//   {
//     "id": 5,
//     "title": "The Lost Weekend",
//     "releaseDate": "1945-11-16",
//     "synopsis": "A writer struggles with alcoholism during a devastating weekend.",
//     "posterUrl": "https://ilarge.lisimg.com/image/169635/740full-the-lost-weekend-poster.jpg",
//     "genre": "Drama"
//   },
//   {
//     "id": 6,
//     "title": "Chungking Express",
//     "releaseDate": "1994-07-14",
//     "synopsis": "Two lonely Hong Kong policemen experience unexpected romantic encounters.",
//     "posterUrl": "https://cdn.posteritati.com/posters/000/000/070/485/chungking-express-md-web.jpg",
//     "genre": "Romance, Drama, Crime"
//   },
//   {
//     "id": 7,
//     "title": "In the Mood for Love",
//     "releaseDate": "2000-05-20",
//     "synopsis": "Two neighbours discover their spouses' affair and develop an intimate emotional connection.",
//     "posterUrl": "https://images.justwatch.com/poster/120616451/s718/in-the-mood-for-love.jpg",
//     "genre": "Romance, Drama"
//   },
//   {
//     "id": 8,
//     "title": "Fallen Angels",
//     "releaseDate": "1995-09-06",
//     "synopsis": "Interconnected lives explore alienation, crime and romance in Hong Kong.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/yyM9BPdwttK5LKZSLvHae7QPKo1.jpg",
//     "genre": "Crime, Drama, Romance"
//   },
//   {
//     "id": 9,
//     "title": "Happy Together",
//     "releaseDate": "1997-05-30",
//     "synopsis": "Two Hong Kong men living in Argentina struggle through a turbulent relationship.",
//     "posterUrl": "https://cdn.posteritati.com/posters/000/000/067/887/happy-together-md-web.jpg",
//     "genre": "Romance, Drama"
//   },
//   {
//     "id": 10,
//     "title": "The Grand Budapest Hotel",
//     "releaseDate": "2014-03-28",
//     "synopsis": "A legendary hotel concierge and his lobby boy become involved in a murder mystery.",
//     "posterUrl": "https://static0.moviewebimages.com/wordpress/wp-content/uploads/sharedimages/2025/12/01394841_poster_w780.jpg?q=70&fit=contain&w=480&dpr=1",
//     "genre": "Comedy, Adventure, Crime"
//   },
//   {
//     "id": 11,
//     "title": "Rushmore",
//     "releaseDate": "1998-12-11",
//     "synopsis": "An ambitious schoolboy develops an unusual friendship with a wealthy businessman.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/dfSdVJRvye1npQYCHMD9hKfYhhy.jpg",
//     "genre": "Comedy, Drama"
//   },
//   {
//     "id": 12,
//     "title": "Moonrise Kingdom",
//     "releaseDate": "2012-05-25",
//     "synopsis": "Two young outsiders run away together, prompting an island-wide search.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/y4SXcbNl6CEF2t36icuzuBioj7K.jpg",
//     "genre": "Comedy, Drama, Romance, Adventure"
//   },
//   {
//     "id": 13,
//     "title": "Fantastic Mr. Fox",
//     "releaseDate": "2009-11-13",
//     "synopsis": "An adventurous fox risks everything when he returns to his thieving ways.",
//     "posterUrl": "https://www.deepfocusreview.com/wp-content/uploads/2024/07/Fantastic-Mr.-Fox-2009.jpg",
//     "genre": "Animation, Adventure, Comedy, Family"
//   },
//   {
//     "id": 14,
//     "title": "The Royal Tenenbaums",
//     "releaseDate": "2001-12-14",
//     "synopsis": "An eccentric family of former child prodigies reunites when their estranged father returns.",
//     "posterUrl": "https://filmartgallery.com/cdn/shop/files/The-Royal-Tenenbaums-Vintage-Movie-Poster-Original_3bc28364.jpg?v=1740799158&width=1200",
//     "genre": "Comedy, Drama"
//   },
//   {
//     "id": 15,
//     "title": "Golmaal: Fun Unlimited",
//     "releaseDate": "2006-07-14",
//     "synopsis": "Four mischievous friends get caught in a series of comic misunderstandings.",
//     "posterUrl": "https://stat4.bollywoodhungama.in/wp-content/uploads/2020/04/64-2.jpg",
//     "genre": "Comedy"
//   },
//   {
//     "id": 16,
//     "title": "Singham",
//     "releaseDate": "2011-07-22",
//     "synopsis": "An honest police officer takes on a corrupt and powerful politician.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/pggLRaurdWwjqX2vkhKIVQSBjXV.jpg",
//     "genre": "Action, Crime, Drama"
//   },
//   {
//     "id": 17,
//     "title": "Chennai Express",
//     "releaseDate": "2013-08-08",
//     "synopsis": "A man's journey becomes an adventure with a runaway bride.",
//     "posterUrl": "https://www.koimoi.com/wp-content/new-galleries/2013/06/Deepika-Padukone-And-Shah-Rukh-Kha-in-Chennai-Express-Movie-Poster-Pic-1.jpg",
//     "genre": "Action, Comedy, Romance"
//   },
//   {
//     "id": 18,
//     "title": "Hera Pheri",
//     "releaseDate": "2000-03-31",
//     "synopsis": "Three financially struggling men become entangled in a hilarious kidnapping scheme.",
//     "posterUrl": "https://m.media-amazon.com/images/M/MV5BZWY2MGUzM2QtZDljNy00ZTg5LTk0ODQtMjE1ODhjMzcyMDg1XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_.jpg",
//     "genre": "Comedy, Crime"
//   },
//   {
//     "id": 19,
//     "title": "Hungama",
//     "releaseDate": "2003-08-01",
//     "synopsis": "A series of mistaken identities and romantic misunderstandings creates chaos.",
//     "posterUrl": "https://duckduckgo.com/?q=hungama+poster&iar=images&atb=v521-1&iai=http%3A%2F%2Fwww.impawards.com%2Fintl%2Findia%2F2003%2Fposters%2Fhungama_ver5_xlg.jpg",
//     "genre": "Comedy, Romance"
//   },
//   {
//     "id": 20,
//     "title": "Bhool Bhulaiyaa",
//     "releaseDate": "2007-10-12",
//     "synopsis": "A psychiatrist investigates strange occurrences in an ancestral mansion.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/r5p19XzY9g3j3whIXHGL1NKRTJf.jpg",
//     "genre": "Comedy, Horror, Mystery, Thriller"
//   },
//   {
//     "id": 21,
//     "title": "Roman Holiday",
//     "releaseDate": "1953-08-27",
//     "synopsis": "A princess escapes royal responsibilities and explores Rome with an American journalist.",
//     "posterUrl": "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/249/2024/06/12162932/8lI9dmz1RH20FAqltkGelY1v4BE-scaled.jpg",
//     "genre": "Comedy, Romance"
//   },
//   {
//     "id": 22,
//     "title": "Ben-Hur",
//     "releaseDate": "1959-11-18",
//     "synopsis": "A Jewish prince seeks revenge after being betrayed by a childhood friend.",
//     "posterUrl": "https://filmartgallery.com/cdn/shop/products/Ben-Hur-Vintage-Movie-Poster-Original_fef33e79_5000x.jpg?v=1741721344",
//     "genre": "Adventure, Drama, History"
//   },
//   {
//     "id": 23,
//     "title": "The Best Years of Our Lives",
//     "releaseDate": "1946-11-21",
//     "synopsis": "Three veterans struggle to adjust to civilian life after World War II.",
//     "posterUrl": "https://c8.alamy.com/comp/DT66E0/movie-poster-the-best-years-of-our-lives-1946-DT66E0.jpg",
//     "genre": "Drama, Romance, War"
//   },
//   {
//     "id": 24,
//     "title": "Pather Panchali",
//     "releaseDate": "1955-08-26",
//     "synopsis": "A young boy grows up in a poor Bengali village surrounded by family struggles and small joys.",
//     "posterUrl": "https://images.firstpost.com/wp-content/uploads/2022/03/pather-panchali_11zon.jpg",
//     "genre": "Drama"
//   },
//   {
//     "id": 25,
//     "title": "Charulata",
//     "releaseDate": "1964-04-17",
//     "synopsis": "A lonely housewife develops an emotional bond with her husband's younger cousin.",
//     "posterUrl": "https://s3.amazonaws.com/criterion-production/films/b9bbbcd50d8262d2bd069bdac193e5c7/vHOndyO4VUAr6wtDznPWHLjsdqJszf_large.jpg",
//     "genre": "Drama, Romance"
//   },
//   {
//     "id": 26,
//     "title": "The Godfather",
//     "releaseDate": "1972-03-24",
//     "synopsis": "The youngest son of a powerful crime family becomes involved in its affairs.",
//     "posterUrl": "https://static1.srcdn.com/wordpress/wp-content/uploads/2023/05/the-godfather-poster.jpeg",
//     "genre": "Crime, Drama"
//   },
//   {
//     "id": 27,
//     "title": "Taxi Driver",
//     "releaseDate": "1976-02-08",
//     "synopsis": "A lonely New York taxi driver becomes increasingly alienated from society.",
//     "posterUrl": "https://filmartgallery.com/cdn/shop/products/Taxi-Driver-Vintage-Movie-Poster-Original-40x60.jpg?v=1679979737",
//     "genre": "Crime, Drama, Thriller"
//   },
//   {
//     "id": 28,
//     "title": "Goodfellas",
//     "releaseDate": "1990-09-19",
//     "synopsis": "A young man rises through the ranks of organised crime.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/6QMSLvU5ziIL2T6VrkaKzN2YkxK.jpg",
//     "genre": "Crime, Drama"
//   },
//   {
//     "id": 29,
//     "title": "Pulp Fiction",
//     "releaseDate": "1994-10-14",
//     "synopsis": "Interconnected stories of criminals unfold through unexpected encounters and dark humour.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/wZbnRMarWnO4DJRisOaK4QEg1tl.jpg",
//     "genre": "Crime, Drama, Thriller"
//   },
//   {
//     "id": 30,
//     "title": "Amélie",
//     "releaseDate": "2001-04-25",
//     "synopsis": "A shy Parisian waitress secretly changes the lives of people around her.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/vZ9NhNbQQ3yhtiC5sbhpy5KTXns.jpg",
//     "genre": "Comedy, Romance"
//   },
//   {
//     "id": 31,
//     "title": "Oldboy",
//     "releaseDate": "2003-11-21",
//     "synopsis": "A man seeks answers after being imprisoned for years without explanation.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/7fORin7liRDkgFBslrT4ZYWi6AN.jpg",
//     "genre": "Action, Mystery, Thriller, Drama"
//   },
//   {
//     "id": 32,
//     "title": "The Shawshank Redemption",
//     "releaseDate": "1994-09-23",
//     "synopsis": "A banker imprisoned for murder builds an enduring friendship while holding on to hope.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
//     "genre": "Drama"
//   },
//   {
//     "id": 33,
//     "title": "The Social Network",
//     "releaseDate": "2010-10-01",
//     "synopsis": "The creation of Facebook transforms a Harvard student while fracturing friendships.",
//     "posterUrl": "https://i.pinimg.com/736x/d2/3f/3d/d23f3d1e64f6ba409f16cefe3002de31.jpg",
//     "genre": "Biography, Drama"
//   },
//   {
//     "id": 34,
//     "title": "Her",
//     "releaseDate": "2013-12-18",
//     "synopsis": "A lonely writer develops a romantic connection with an artificial intelligence.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/jpWcLPddK2gZEl09HBY17zeZtdC.jpg",
//     "genre": "Drama, Romance, Science Fiction"
//   },
//   {
//     "id": 35,
//     "title": "Whiplash",
//     "releaseDate": "2014-10-10",
//     "synopsis": "An ambitious drummer endures the relentless demands of an abusive instructor.",
//     "posterUrl": "https://image.tmdb.org/t/p/original/mh6vEkev7d2F5uirRN8BGrfmOy7.jpg",
//     "genre": "Drama, Music"
//   },
//   {
//     "id": 36,
//     "title": "Parasite",
//     "releaseDate": "2019-05-30",
//     "synopsis": "A poor family gradually infiltrates the household of a wealthy family.",
//     "posterUrl": "https://filmartgallery.com/cdn/shop/files/Parasite-Vintage-Movie-Poster-Original_b97b1ea1.jpg?v=1755054244&width=1200",
//     "genre": "Thriller, Drama, Comedy"
//   },
//   {
//     "id": 37,
//     "title": "La La Land",
//     "releaseDate": "2016-12-09",
//     "synopsis": "An aspiring actress and a jazz musician fall in love while pursuing their dreams.",
//     "posterUrl": "https://cdn.posteritati.com/posters/000/000/068/608/la-la-land-md-web.jpg",
//     "genre": "Romance, Drama, Musical"
//   },
//   {
//     "id": 38,
//     "title": "Everything Everywhere All at Once",
//     "releaseDate": "2022-03-25",
//     "synopsis": "A laundromat owner discovers multiple universes and must confront an extraordinary threat.",
//     "posterUrl": "https://i.pinimg.com/originals/3e/4b/ca/3e4bcac3c4352f07eda2a0fe784384b7.jpg",
//     "genre": "Action, Adventure, Comedy, Science Fiction"
//   }
// ];

export async function getAllMovies() {
        const rawMovies = await fetch("/data/allMovies.json");
        const movies: Movie[] = await rawMovies.json();
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Empty promise resolves in one second
        return sortMovies(movies);
}

export async function searchMovie(searchedElement: string) {
        const movies: Movie[] = readFullMovies("AllMovies");
        const alteredMovies = movies.map((movie: Movie) => {
                movie.title = movie.title.toLowerCase().trim();
                return movie;
        });
        return sortMovies(alteredMovies.filter((movie: Movie) => (movie.title.includes(searchedElement.toLowerCase()))));
}

export function sortMovies(moviesToBeSorted: Movie[]) {
        return moviesToBeSorted.toSorted((a, b) => (a.title.localeCompare(b.title)))
}

export function filterByGenre(listOfMovies: Movie[], genre: Genre) {
        return listOfMovies.filter((movie) => (movie.genre.includes(genre)));
}

export function readFullMovies(key: string) {

        try {
                const item = window.localStorage.getItem(key);
                return item ? JSON.parse(item) : [];
        }
        catch (error) {
                console.log(error);
                return [];
        }

}

export async function writeFullMovieList(key: string, updatedMovieList: Movie[] | undefined) {
        try {
                const data = JSON.stringify(updatedMovieList);
                window.localStorage.setItem(key, data)
        } catch (error) {
                console.log(error);
        }
}

export async function addToMovieList(movie: Movie) {
        try {
                const allMovies = readFullMovies("AllMovies");

                const nextId = allMovies.length > 0
                        ? Math.max(...(allMovies.map((movie: Movie) => movie.id))) + 1
                        : 1;//Spreading out the list of ids for max.
                const newMovie = { ...movie, "id": nextId };
                const updatedMovies = [...allMovies, newMovie];
                await writeFullMovieList("AllMovies", updatedMovies);
                return;

        }
        catch (error) {
                console.log(error);
        }
}

export async function deleteFromMovieList(movieToRemove: Movie) {
        const allMovies = readFullMovies("AllMovies");
        if (allMovies) {
                const updatedMovies = allMovies.filter((movie: Movie) =>
                (!(
                        (movie.id) === (movieToRemove.id)
                ))
                ); //made a list nnot including that value. filter only makes the list of those whose id doesn't match
                await writeFullMovieList("AllMovies", updatedMovies);
        }
}

