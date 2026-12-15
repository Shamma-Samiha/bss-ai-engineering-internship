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





async function callAllTasks(){ // eta diye synchronous sustem e asynchhronous kaaj kora hoy

    try{
        const t1 = await taskOne(); // jar shamne ami await diyechi shei promise ta jotokkhon porjonto print na hobe she just ekhane thakbe, poroborti stage e jabena
    console.log(t1);

    const t2 = await taskTwo();
    console.log(t2);
  
    // Task 1 theke task 2 te data transfer korle "const t2 = await taskTwo(t1);"

    const t3 = await taskThree();
    console.log(t3);

    const t4 = await taskFour();
    console.log(t4);
    }
    
    catch(error){
        console.log(error.message);
    }
};

callAllTasks();

