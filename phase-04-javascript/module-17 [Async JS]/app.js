// Promise

const promise1 = new Promise ((resolve,reject) => { // creating promise

  let completedPromise = true;

  if (completedPromise) {
    resolve("Completed promise 1");
  }
  else {
    reject("Not completed promise 1");
  }
});


const promise2 = new Promise ((resolve,reject) => { // creating promise

  let completedPromise = true;

  if (completedPromise) {
    resolve("Completed promise 2");
  }
  else {
    reject("Not completed promise 2");
  }
});

// Promise Chainning

Promise.all([promise1,promise2])
.then((response) => console.log(response));


// Promise.all([promise1,promise2])
// .then(([response1,response2]) => console.log(response1,response2));


/* promise1.then ((reponse) => {  // Using promise
  console.log(res);
})

.catch(error => {
  console.log(error.message);
});

console.log("End"); */


// using race()

const promise3 = new Promise ((resolve,reject) => { // creating promise

  setTimeout(() => {
    resolve ("Completed promise3.");
  },2000);
});

const promise4 = new Promise ((resolve,reject) => { // creating promise

  setTimeout(() => {
    resolve ("Completed promise4.");
  },1000);
});

promise1.race ((reponse) => {  // age promise 4 show kore
  console.log(res); });

















/* const button = document.querySelector('button');
const output = document.querySelector('p');



const getPosition = opts => {
  const promise = new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      success => {
        resolve(success);
      },
      error => {},
      opts
    );
  });
  return promise;
};

const setTimer = duration => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Done!');
    }, duration);
  });
  return promise;
};

function trackUserHandler() {
  let positionData;
  getPosition()
    .then(posData => {
      positionData = posData;
      return setTimer(2000);
    })
    .then(data => {
      console.log(data, positionData);
    });
  setTimer(1000).then(() => {
    console.log('Timer done!');
  });
  console.log('Getting position...');
}

button.addEventListener('click', trackUserHandler);*/




















/* function trackUserHandler() {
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

button.addEventListener('click', trackUserHandler); */



/* let result = 0;

for (let i = 0; i < 100000000; i++) {
  result += i;
}

console.log(result); */