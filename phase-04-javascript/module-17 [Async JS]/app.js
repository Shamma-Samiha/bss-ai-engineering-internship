const button = document.querySelector('button');
const output = document.querySelector('p');

function trackUserHandler() {
  navigator.geolocation.getCurrentPosition(  // built-in API that allows us to reach out tp browser to get the user location with the help of getCurrentPosition() 
    posData => {
      console.log(posData);
    },
    error => {
      console.log(error);
    }
  );
  console.log('Getting position...');
}

button.addEventListener('click', trackUserHandler);



/* let result = 0;

for (let i = 0; i < 100000000; i++) {
  result += i;
}

console.log(result); */