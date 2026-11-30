//Spred Operator

//merge 2 arrays
const fruits1 = ["Apple", "Banana"];
const fruits2 = ["Mango", "Orange"];

const allFruits = [...fruits1, ...fruits2];

console.log(allFruits);
//[ 'Apple', 'Banana', 'Mango', 'Orange' ]


//Copy an Object and Update
const student = {
    name: "Rahim",
    age: 22
};

const updatedStudent = {
    ...student,
    age: 23
};

console.log(student);
console.log(updatedStudent);
/*{ name: 'Rahim', age: 22 }
{ name: 'Rahim', age: 23 }*/



//REst
//Add Multiple Numbers
function add(...numbers) {
    let total = 0;

    for (let num of numbers) {
        total = total + num;
    }

    return total;
}

console.log(add(10, 20));
console.log(add(10, 20, 30));
console.log(add(10, 20, 30, 40));





//-------------------------------COPY----------------------------

//Shallow Copy
const numbers = [10, 20, 30];

const copiedNumbers = [...numbers];

copiedNumbers.push(40);

console.log(numbers);
console.log(copiedNumbers);
/*[ 10, 20, 30 ]
[ 10, 20, 30, 40 ]*/


//Deep Copy
const student = {
    name: "Rahim",
    address: {
        city: "Dhaka"
    }
};

const copiedStudent = structuredClone(student);

copiedStudent.address.city = "Khulna";

console.log(student.address.city);
console.log(copiedStudent.address.city);
/*Dhaka
Khulna*/