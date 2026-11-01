let pageNumber = 1;
const movies = [];
const container = document.querySelector(".container");


async function getData() {
    const response = await fetch(`https://jsonfakery.com/movies/paginated?page=${pageNumber}`);
    if (!response.ok) {
        throw new Error();
    }
    const object = await response.json();
    updateMovies(object.data);
    updateDom(movies);
}

function updateMovies(data) {
    data.forEach(movie => {
        movies.push(movie);
    });
    const obc = {
        poster_path: "https://image.tmdb.org/t/p/original"
    }
    const obdc = {
        original_title: "Gopi Khush"
    }
    movies.push(obc);
    movies.push(obdc);

}
function updateDom(movies) {
    movies.forEach((movie) => {
        addMovieToDom(createCard(movie));

    })
}
function addMovieToDom(movieCard) {
    container.append(movieCard);
}
function imagePosterCreation(movie) { // Fallback for Image 
    if (movie.original_title) {
        // if (movie.original_title.split(" ").length == 1) {
        //     return (movie.original_title.slice(0, 1));
        // }
        // else {
        //     let a = "";
        //     let b = movie.original_title.split(" ");
        //     for (let i = 0; i < 2; i++) {
        //         a += b[i].toUpperCase().slice(0, 1);
        //     }
        //     return a;
        // }
        return movie.original_title.toUpperCase().slice(0, 1);
    } else {
        return "?";
    }
}
function createCard(movie) {
    const card = document.createElement("div");
    card.dataset.id = movie.movie_id || 0;
    card.classList.add("card");

    const heart = document.createElement("div");
    // heart.src = "images/heart.svg";
    // heart.alt = "heart";
    // heart.height = 20;
    // heart.fill= "blue";
    heart.textContent="♡";
    heart.addEventListener("click",()=>{
        changeHeart(heart);
    })
    card.append(heart);

    const movieName = document.createElement("h3");
    movieName.textContent = (movie.original_title) ? ` ${movie.original_title}` : `Unknown`;

    const movieImage = document.createElement("div");
    const poster = document.createElement("img");
    poster.classList.add("moviePoster");
    poster.src = movie.poster_path;
    poster.alt = movieName.textContent;
    movieImage.append(poster);
    poster.addEventListener("error", () => {
        poster.remove();
        movieImage.textContent = imagePosterCreation(movie);
        movieImage.classList.add("moviePoster");
        movieImage.classList.add("movieFallBackPoster");
    })

    const movieOverview = document.createElement("div");
    movieOverview.textContent = (movie.overview) ? `Overview: ${movie.overview}` : "";

    card.append(movieName, movieImage, movieOverview);
    return card;
}


getData().catch((e) => {
    // reset button?
    console.log(e.message);
})
function changeHeart(heart){
    heart.textContent = (heart.textContent === "♡")? "❤️" : "♡";
}