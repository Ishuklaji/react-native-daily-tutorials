// Day 4 · Exercise 1 solution: one destructuring statement.
// Run with: node solutions/exercise-1.js

const movie = {
  title: 'Inception',
  year: 2010,
  ratings: { imdb: 8.8 },
  genres: ['sci-fi', 'thriller'],
};

const {
  title,
  ratings: { imdb }, // nested object destructuring
  genres: [mainGenre], // array destructuring inside object destructuring
  director = 'Unknown', // default used because movie.director is undefined
} = movie;

console.log(`${title} (IMDb ${imdb}) is a ${mainGenre} film directed by ${director}.`);
// → Inception (IMDb 8.8) is a sci-fi film directed by Unknown.
