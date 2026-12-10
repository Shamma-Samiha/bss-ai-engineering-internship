
const person = {
    name: "Rahim"
};

function showInfo(age, city) {
    return `${this.name}, ${age}, ${city}`;
}

// 1. call() immediately execute korche
const result1 = showInfo.call(person, 22, "Dhaka");

console.log("Call:", result1);


// 2. apply() immediately execute korche
const result2 = showInfo.apply(person, [22, "Dhaka"]);

console.log("Apply:", result2);


// 3. bind() new function return korche
const boundFunction = showInfo.bind(person, 22);

// Ekhane boundFunction call korar por execute hocche
const result3 = boundFunction("Dhaka");

console.log("Bind:", result3);
