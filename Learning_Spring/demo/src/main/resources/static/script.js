let pageNumber = 1;
const movies = [];
const container = document.querySelector(".container");
const message = document.querySelector(".message");
const loadMore = document.querySelector(".loadMore");
const searchBox = document.querySelector("#search-box");

loadMore.addEventListener("click", () => {
    apiToDom();
    pageNumber++;
})
function addFunctionalities() {
    const functionalitiesDiv = document.querySelector(".functionalities");
    const retryBtn = document.createElement("button");
    retryBtn.classList.add("btn");
    retryBtn.textContent = "Retry";
    retryBtn.addEventListener("click", () => {
        xyz();
    })
    const shuffleBtn = document.createElement("button");
    shuffleBtn.classList.add("btn");
    shuffleBtn.textContent = "Shuffle Truffle";
    shuffleBtn.addEventListener("click", () => {
        shuffleTruffle();
    })
    const sortBtn = document.createElement("select");
    sortBtn.classList.add("btn");
    const sortText = document.createElement("option");
    sortText.textContent = "Sorty sort";
    const sortAZ = document.createElement("option");
    sortAZ.textContent = "Names A-Z";
    const sortZA = document.createElement("option");
    sortZA.textContent = "Names Z-A";
    const sortMVR = document.createElement("option");
    sortMVR.textContent = "Most Vote Ratings";
    sortBtn.append(sortText, sortAZ, sortZA, sortMVR);
    sortBtn.addEventListener("change", (e) => {
        sortySort(e);
    })
    const randomMovieBtn = document.createElement("button");
    randomMovieBtn.classList.add("btn");
    randomMovieBtn.textContent = "Arbitrary Movie";
    randomMovieBtn.addEventListener("click",()=>{
        randomMovie();
    })
    functionalitiesDiv.append(retryBtn, shuffleBtn,sortBtn, randomMovieBtn);
}
async function getData() {
    const response = await fetch(`https://jsonfakery.com/movies/paginated?page=${pageNumber}`);
    if (!response.ok) {
        throw new Error();
    }
    const object = await response.json();
    return object;
}
async function apiToDom() {
    message.classList.remove("none");
    message.textContent = "Loading...";
    loadMore.classList.add("none");

    const object = await getData();

    console.log(object);


    updateMovies(object.data);
    message.classList.add("none");
    updateDom(object.data);
    loadMore.classList.remove("none");
}

function updateMovies(data) {
    data.forEach(movie => {
        movies.push(movie);
    });
    // const obc = {
    //     poster_path: "https://image.tmdb.org/t/p/original"
    // }
    // const obdc = {
    //     original_title: "Gopi Khush"
    // }
    // movies.push(obc);
    // movies.push(obdc);
}
function updateDom(movies) {
    movies.forEach((movie) => {
        addMovieToDom(createCard(movie));

    })
}
function addMovieToDom(movieCard) {
    container.insertAdjacentElement("beforeend", movieCard);
    // loadMore.insertAdjacentElement("beforebegin",movieCard);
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

    createFrontCard(card, movie);
    createBackCard(card, movie);
    card.addEventListener("click", () => {
        addDetails(card);
    })
    return card;
}
// Motion reduced preference
function createFrontCard(card, movie) {
    const heart = document.createElement("button");
    heart.classList.add("heartIcon");
    // heart.src = "images/heart.svg";
    // heart.alt = "heart";
    // heart.height = 20;
    // heart.fill= "blue";
    // heart.textContent="♡";
    heart.textContent = "🤍"
    // heart.src = "images/heart.jpg"
    heart.addEventListener("click", () => {
        changeHeart(heart);
    })
    card.append(heart);

    const movieName = document.createElement("h3");
    movieName.textContent = (movie.original_title) ? ` ${movie.original_title}` : `Unknown`;
    movieName.classList.add("movieName");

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
}
function createBackCard(card, movie) {
    const moviePopularity = document.createElement("div");
    moviePopularity.textContent = "Popularity: "+ (movie.popularity)? `${movie.popularity}`: "None";

}
// function addDetails(card){
//     const movie = movies.find((a) => a.movie_id === Number(card.dataset.id));
//     console.log(movie);
//     card.classList.toggle("cardOnClick");
//     if(card.classList.contains("cardOnClick")){
//         card.innerHTML = "";
//         const moviePopularity = document.createElement("div");
//         moviePopularity.textContent = (movie.popularity)? `Popularity: ${movie.popularity}`: "None";


//         card.append(moviePopularity);

//     }else{
//         card.innerHTML = "";
//             const heart = document.createElement("button");
//     heart.classList.add("heartIcon");
//     // heart.src = "images/heart.svg";
//     // heart.alt = "heart";
//     // heart.height = 20;
//     // heart.fill= "blue";
//     // heart.textContent="♡";
//     heart.textContent = "🤍"
//     // heart.src = "images/heart.jpg"
//     heart.addEventListener("click", () => {
//         changeHeart(heart);
//     })
//     card.append(heart);

//     const movieName = document.createElement("h3");
//     movieName.textContent = (movie.original_title) ? ` ${movie.original_title}` : `Unknown`;
//     movieName.classList.add("movieName");

//     const movieImage = document.createElement("div");
//     const poster = document.createElement("img");
//     poster.classList.add("moviePoster");
//     poster.src = movie.poster_path;
//     poster.alt = movieName.textContent;
//     movieImage.append(poster);
//     poster.addEventListener("error", () => {
//         poster.remove();
//         movieImage.textContent = imagePosterCreation(movie);
//         movieImage.classList.add("moviePoster");
//         movieImage.classList.add("movieFallBackPoster");
//     })


//     const movieOverview = document.createElement("div");
//     movieOverview.textContent = (movie.overview) ? `Overview: ${movie.overview}` : "";

//     card.append(movieName, movieImage, movieOverview);
//     }

// }

addFunctionalities();
function xyz() { // viable name
    clearDom(container, message);
    apiToDom().catch((e) => {
        // reset button?
        message.textContent = "Fail to Load! Retry?"
        console.log(e.message);
    })
};
function clearDom(container, message) {
    container.innerHTML = "";
    container.append(message);
}
xyz();
function changeHeart(heart) {
    heart.textContent = (heart.textContent === "🤍") ? "❤️" : "🤍";
}

function shuffleTruffle() {
    clearDom(container, message);
    updateDom(shuffleArray(movies));
}
// Fisher Yates Algorithm
function shuffleArray(array) {
    shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i+1));

        const elememt = shuffled[i];
        shuffled[i] = shuffled[j];
        shuffled[j] = elememt;
    }
    return shuffled;
}

function sortySort(e){
    // console.log(e.target);
    const value = e.target.value;
    // console.log(value);
    switch (value) {
        case "Names A-Z":{
            clearDom(container, message);
            updateDom([...movies].sort((a,b) => a.original_title.toLowerCase().localeCompare(b.original_title.toLowerCase())));
            break;
        }
        case "Names Z-A":{
            clearDom(container, message);
            updateDom([...movies].sort((a,b) => b.original_title.toLowerCase().localeCompare(a.original_title.toLowerCase())));
            break;
        }
        case "Most Vote Ratings":{
            clearDom(container, message);
            updateDom([...movies].sort((a,b) => b.vote_average - a.vote_average));
            break;
        }
        default: {
            clearDom(container, message);
            updateDom(movies);
        }
    }   
}
function randomMovie(){
    const selectedRandomMovie = getRandomMovie();
    // console.log(selectedRandomMovie.movie_id);
    // console.log(selectedRandomMovie.original_title);
    
    const randomCard = document.querySelector(`[data-id="${selectedRandomMovie.movie_id}"]`);
    randomCard.scrollIntoView({
        behavior: "smooth",
        block: "start"
    })
}
function getRandomMovie(){
    return movies[Math.floor(Math.random()*movies.length)];
}
// Search Function (Still under testing)
searchBox.addEventListener("selectionchange", (e) => {
    const searchValue = searchBox.value.toLowerCase().trim();
    clearDom(container, message);
    const filteredMovies = [...movies].filter((a) => a.original_title.toLowerCase().includes(searchValue));
    if (filteredMovies.length == 0) {
        message.classList.remove("none");
        message.textContent = "No matching results. Try anything else or Load More!"
    }
    else {
        message.classList.add("none");
        updateDom(filteredMovies);
    }
})
// error after successful? msg have none or not?