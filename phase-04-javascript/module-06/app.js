const startGameBtn = document.getElementById('start-game-btn');


// [Function k variable er moddhe store korle it's called function expression.]
// const start = function() {
//   console.log('Game is starting...');
// };



// [Function k object er moddhe store korle it's called method.]
// const person = {
//   name: 'Max',
//   greet: function greet() {
//     console.log('Hello there!');
//   }
// };

// person.greet();


// [Function is also an object. So we can use console.dir() to see the properties of a function.]
// console.dir(startGame);

startGameBtn.addEventListener('click', function() {
  console.log('Game is starting...');
});
