const addMovieBtn = document.getElementById('add-movie-btn');
const searchBtn = dpcument.getElementById('search-btn');

const movies= [];

// To show added movies on page

const renderMovies = () => {

  const movieList = document.getElementById('movie-list');

  if (movies.length === 0) {
    movieList.classList.remove('visible');
  }
  else {
    movieList.classList.add('visible');
  }

  movieList.innerHTML = ''; // will clear existing movie

  movies.forEach((movie) => {
    const movieEl = document.createElement('li');
    movieEl.textContent = movie.info.title;
    movieList.append(movieEl);

  });


};



// function to add movie

const addMovieHandler = () => {

  const title= document.getElementById('title').value; // ekhane value input niye stor korbe karone .value nilam.
  const extraName = document.getElementById('extra-name').value;
  const extraValue = document.getElementById('extra-value').value;

  if (title.trim() === '' || extraName.trim() === '' || extraValue.trim() === '') {
    return;
  }

  const newMovie = {
    info: {
      title: title,
      [extraName]: extraValue
    },
    id: Math.random()

  };

  movies.push(newMovie);
  renderMovies();

};

addMovieBtn.addEventListener('click', addMovieHandler);












































































































/*const userKeyname = 'Level';

const person = {
  'first name': 'Max',
  'last name': 'Squichtz',
  age: 30,
  [userKeyname]: 'Tomato',  // meaning- Level: 'Tomato',
  hobbies: ['Sports', 'Cooking'],
  greet: function() {
    alert('Hi there!');
  },
  1.5: 'Hi'
};


// Adding new property & deleting 

delete person.age;

person.isAdmin = true;

console.log (person);

// ................

const keyName = 'first name';
console.log (person[keyName]); 

console.log (person['last name']);
console.log (person)[1.5];*/

