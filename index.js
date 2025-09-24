// ===========================
// Movie Recommendation App
// ===========================

// ---- Global Scope ----
let movies = []; // global array to store movies

// ---- Hoisting Demo ----
console.log("Hoisted var rating:", rating); // undefined
var rating = 9;

// Calling hoisted function before declaration
recommendMovies("Action");

// ---- Functions ----

// 1. Add Movie
function addMovie(name, genre, rating = 5) {
    const movie = { name, genre, rating };
    movies.push(movie); // push() array method
    console.log(`🎬 Movie added: ${name} | Genre: ${genre} | Rating: ${rating}`);
}

// 2. Rate Movie
function rateMovie(name, newRating) {
    const index = movies.findIndex(m => m.name === name); // findIndex() array method
    if (index !== -1) {
        movies[index].rating = newRating;
        console.log(`⭐ Movie ${name} rated ${newRating}`);
    } else {
        console.log("❌ Movie not found");
    }
}

// 3. Recommend Movies (Arrow function)
const recommendMovies = (genre) => {
    const recommendations = movies.filter(m => m.genre === genre) // filter() array method
                                  .map(m => m.name);              // map() array method
    console.log(`\n🎯 Recommended ${genre} Movies: ${recommendations.join(", ")}`); // join()
};

// Additional Array Method Examples
const averageRating = () => movies.reduce((sum, m) => sum + m.rating, 0) / movies.length; // reduce()
const topRatedExists = () => movies.some(m => m.rating > 9); // some()
const sortedMovies = () => movies.sort((a, b) => b.rating - a.rating).map(m => m.name); // sort() + map()

// ---- Example Usage ----
addMovie("Inception", "Action", 9);
addMovie("The Dark Knight", "Action", 9.5);
addMovie("Interstellar", "Sci-Fi", 8.8);
addMovie("Parasite", "Thriller", 9.2);

rateMovie("Interstellar", 9);

recommendMovies("Action");

console.log("\nAverage Rating:", averageRating().toFixed(2));
console.log("Any movie with rating > 9?", topRatedExists());
console.log("Top Rated Movies:", sortedMovies());
