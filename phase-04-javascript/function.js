//-------------Arrow Function-----------
const calculate = (a, b) => {
    const sum = a + b;
    return sum * 2;
};

console.log(calculate(5, 3)); //16


//----------Recursive Function----------
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log(factorial(5)); //120


//--------------Callback Function----------
function greet(name) {
    console.log("Hello " + name);
}

function processUser(callback) {
    callback("Samiha");
}

processUser(greet); //Hello Samiha




