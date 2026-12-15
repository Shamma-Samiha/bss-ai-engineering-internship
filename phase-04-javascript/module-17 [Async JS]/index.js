// Promise Chainning
const taskOne = () => {
    return new Promise((resolve,reject) => {
        resolve("Task 1 is completed");
    })
}

const taskTwo = () => {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve("Task 2 is completed");
        },2000);
    })
}

const taskThree = () => {
    return new Promise((resolve,reject) => {
        resolve("Task 3 is completed");
    })
}

const taskFour = () => {
    return new Promise((resolve,reject) => {
        resolve("Task 4 is completed");
    })
}

taskOne().then((response) => console.log(response)).taskTwo.then((response) => console.log(response))
.taskThree.then((response) => console.log(response)).taskFour.then((response) => console.log(response))
.catch((error) => console.log(error.message));