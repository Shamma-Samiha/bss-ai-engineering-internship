//setTimeout()- setTimeout() delay-er por ekbar function run kore.
/*console.log("First");

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");*/

//setInterval() - setInterval() exact time porpor function repeat 
/*let count = 0;

const timer = setInterval(() => {
    count++;

    console.log(count);

    if (count === 5) {
        clearInterval(timer);
    }
}, 1000);*/

//Promise — resolve() and reject() [Promise asynchronous operation-er future success/failure represent kore.]
/*const myPromise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Task completed!");
    } else {
        reject("Task failed!");
    }
});

myPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });*/


//Promise with setTimeout()
/*const myPromise = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Data received!");
    }, 2000);

});

myPromise.then((result) => {
    console.log(result);
});*/

//async / await - async/await Promise-er result handle korar easier syntax.
function getData() {
    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Data loaded!");
        }, 2000);

    });
}

async function showData() {
    console.log("Loading...");

    const result = await getData();

    console.log(result);
}

showData();