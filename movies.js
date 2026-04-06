class Movie {
  // Private properties
  #title
  #cast
  #description
  #rating

  // Constructor to initialize the movie properties
  constructor(title, cast, description, rating) {
    this.#title = title
    this.#cast = cast
    this.#description = description
    this.#rating = rating
  }

  // Method to update the rating of the movie
  updateRating(newRating) {
    this.#rating = newRating
  }

  // Method to display the movie's information
  displayInfo() {
    const div = document.getElementById('movie-info')

    div.innerHTML += `<p>${this.#title}</p>`
    div.innerHTML += `<p>Cast: ${this.#cast.join(', ')}</p>`
    div.innerHTML += `<p>Description: ${this.#description}</p>`
    div.innerHTML += `<p>Rating: ${this.#rating}</p>`
  }

  //need to get title variable
  getTitle() {
    return this.#title
  }
}

// Test your implementation
const movie1 = new Movie("The Shawshank Redemption", ["Tim Robbins", "Morgan Freeman"], "Two imprisoned men bond over a number of years", 9.3)

// Display the initial information of the movie
movie1.displayInfo() //when using a method, it uses dot notation to call the method on the movie1 instance

//store all movies in an array
const movies = []
movies.push(movie1) //add the movie1 instance to the movies array

// Update the rating of the movie
function updateMovieRating(movieTitle, newRating) {
  for (let movie of movies) {
    if (movie.getTitle() === movieTitle) {
      movie.updateRating(newRating);
      
      document.getElementById('movie-info').innerHTML += `<h3><strong>Updated Rating:</strong></h3>`;

      movie.displayInfo();

    }
  }
};

updateMovieRating("The Shawshank Redemption", 9.5);

// Display the updated information of the movie
