/*const numbers = [1, 2, 3]; // most used
console.log(numbers);*/


// egulao exist kore, eta jene rakha
/* const moreNumbers = Array(1, 2);
 console.log(moreNumbers); 

 const yetMoreNumbers = Array.of(1, 2);
 console.log(yetMoreNumbers); */

/*const listItems = document.querySelectorAll('li');
console.log(listItems);

const arrayListItems = Array.from(listItems); // iterable or array like object dite hoy
console.log(arrayListItems);

const hobbies = ['cooking', 'sports'];
const personData= [30, 'max', 'moreDetails: [}]'];
const analytics = [[1,1.6],[4,5]];

for (const data of analyticsData) {
    for (const dataPoint of data) {
        console.log(dataPoint);
    }
}

console.log(personData[0]);*/




/* const hobbies = ['Sports', 'Cooking'];
 hobbies.unshift('Coding');
 hobbies.push('Reading');
 const poppedValue = hobbies.pop();
 hobbies.shift();
 console.log(hobbies);

 hobbies[1] = 'Coding';
 // hobbies[5] = 'Reading'; // rarely used
 console.log(hobbies, hobbies[4]);

 hobbies.splice(1, 0, 'Good Food');
 console.log(hobbies);

 const removedElements = hobbies.splice(0, 1);
 console.log(hobbies);*/





/* const testResults = [1, 5.3, 1.5, 10.99, 1.5, -5, 10];
 // const storedResults = testResults.slice(2);

 const storedResults = testResults.concat([3.99, 2]);

 testResults.push(5.91);

 console.log(storedResults, testResults);
 console.log(testResults.indexOf(1.5));

 console.log(testResults.includes(10.99));

 const personData = [{ name: 'Max' }, { name: 'Manuel' }];
 console.log(personData.indexOf({ name: 'Manuel' }));

 const manuel = personData.find((person, idx, persons) => {
   return person.name === 'Manuel';
 });

 manuel.name = 'Anna';

 console.log(manuel, personData);

 const maxIndex = personData.findIndex((person, idx, persons) => {
   return person.name === 'Max';
 });

 console.log(maxIndex);*/






// Easier to understand foreach
/*const prices = [100, 200, 50];
let total = 0;

prices.forEach((price) => {
  total += price;
});

console.log(total);*/

// map() , sort(), filter(), reduce()

const prices = [10.99, 5.99, 3.99, 6.59];
const tax = 0.19;

const taxAdjustedPrices = prices.map((price, idx, prices) => {
  const priceObj = { index: idx, taxAdjPrice: price * (1 + tax) };
  return priceObj;
});

// console.log(prices, taxAdjustedPrices);


const sortedPrices = prices.sort((a, b) => {
  if (a > b) {
    return 1;
  } else if (a === b) {
    return 0;
  } else {
    return -1;
  }
});
console.log(sortedPrices.reverse());
console.log(sortedPrices);


// filter()
const filteredArray = prices.filter(p => p > 6);

console.log(filteredArray);



// reduce()
const sum = prices.reduce((prevValue, curValue) => prevValue + curValue, 0);

console.log(sum);


// split(), join()
const data = 'new york;10.99;2000';

const transformedData = data.split(';');
transformedData[1] = +transformedData[1];
console.log(transformedData);

const nameFragements = ['Max', 'Schwarz'];
const name = nameFragements.join(' ');
console.log(name);

//spread operator

const original = [10, 20, 30];

// Spread diye new array create korchi
const copy = [...original];

copy.push(40);

console.log(original);
console.log(copy);

