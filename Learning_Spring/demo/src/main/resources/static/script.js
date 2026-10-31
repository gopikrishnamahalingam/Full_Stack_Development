let pageNumber = 1;
const movies = [];
const container = document.querySelector(".container");


async function getData() {
    const response = await fetch(`https://jsonfakery.com/movies/paginated?page=${pageNumber}`);
    if (!response.ok) {
        throw new Error();
    }
    const object = await response.json();
    // console.log(data);
    updateMovies(object.data);
    updateDom(movies);
}

function updateMovies(data) {
    // console.log(data);

    data.forEach(movie => {
        movies.push(movie);
    });

    // container.style.backgroundColor = "red";
}
function updateDom(movies) {
    // console.log(movies);
    movies.forEach((movie) => {
        addMovieToDom(createCard(movie));
        // console.log(movie);

    })
    // console.log("1234");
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
        return movie.original_title.toUpperCase().slice(0,1);
    } else {
        return "Un";
    }
}
function createCard(movie) {
    const card = document.createElement("div");
    card.dataset.id = movie.movie_id || 0;
    card.classList.add("card");
    const movieName = document.createElement("h3");
    movieName.textContent = (movie.original_title) ? ` ${movie.original_title}` : `Unknown`;
    const movieImage = document.createElement("div");
    let imageAvailable = false;
    if(movie.poster_path){
        try{
            const poster = document.createElement("img");
            poster.classList.add("moviePoster");
            poster.src = movie.poster_path;
            movieImage.append(poster);
            imageAvailable = true;
        }catch(e){
            console.log(e.message);
        }
    }
    if(!imageAvailable){
        movieImage.textContent = imagePosterCreation(movie);
        movieImage.classList.add("moviePoster");
    }
    const movieOverview = document.createElement("div");
    movieOverview.textContent = (movie.overview) ? `Overview: ${movie.overview}` : "";
    // console.log(movie.movie_id)
    // console.log(movie.original_title)
    // console.log(movie.poster_path)
    // console.log(movie.overview)
    card.append(movieName, movieImage, movieOverview);
    // console.log(card);
    return card;
}

getData().catch((e) => {
    console.log(e.message);
})