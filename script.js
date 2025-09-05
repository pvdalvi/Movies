const ALL_URL = "http://localhost:3001/movies";
const FAV_URL = "http://localhost:3001/favMovies";

const allMoviesContainer = document.getElementById("allMovies");
const favMoviesContainer = document.getElementById("favMovies");

let allMovies = [];
let favMovies = [];

// Fetch movies and favMovies
function fetchData() {
  fetch(FAV_URL)
    .then(res => res.json())
    .then(data => {
      favMovies = data;
      fetch(ALL_URL)
        .then(res => res.json())
        .then(data => {
          // Filter out movies already in favorites
          allMovies = data.filter(m => !favMovies.some(f => f.id === m.id));
          renderAllMovies();
          renderFavMovies();
        });
    });
}

// Render All Movies
function renderAllMovies() {
  allMoviesContainer.innerHTML = "";
  allMovies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card", "card");
    card.innerHTML = `
      <img src="${movie.posterPath}" alt="${movie.title}" class="card-img-top">
      <div class="card-body">
        <h5 class="card-title">${movie.title}</h5>
        <p class="card-text">Release Year: ${movie.releaseYear}</p>
        <button class="btn btn-primary btn-sm">Add</button>
      </div>
    `;
    const btn = card.querySelector("button");
    btn.addEventListener("click", () => addToFav(movie));
    allMoviesContainer.appendChild(card);
  });
}

// Render Favorite Movies
function renderFavMovies() {
  favMoviesContainer.innerHTML = "";
  favMovies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card", "card");
    card.innerHTML = `
      <img src="${movie.posterPath}" alt="${movie.title}" class="card-img-top">
      <div class="card-body">
        <h5 class="card-title">${movie.title}</h5>
        <p class="card-text">Release Year: ${movie.releaseYear}</p>
        <button class="btn btn-danger btn-sm">Delete</button>
      </div>
    `;
    const btn = card.querySelector("button");
    btn.addEventListener("click", () => removeFromFav(movie));
    favMoviesContainer.appendChild(card);
  });
}

// Add to favorites
function addToFav(movie) {
  fetch(FAV_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie)
  })
    .then(res => res.json())
    .then(data => {
      favMovies.push(data);
      allMovies = allMovies.filter(m => m.id !== movie.id);
      renderAllMovies();
      renderFavMovies();
    });
}

// Remove from favorites
function removeFromFav(movie) {
  fetch(`${FAV_URL}/${movie.id}`, { method: "DELETE" })
    .then(() => {
      favMovies = favMovies.filter(m => m.id !== movie.id);
      allMovies.push(movie);
      renderAllMovies();
      renderFavMovies();
    });
}

// Initial fetch
fetchData();
