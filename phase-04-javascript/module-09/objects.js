
const userKeyname = 'Level';


const person = {
  'first name': 'Max',
  'last name': 'Squichtz',
  age: 30,
  [userKeyname]: 'Tomato',  // meaning- Level: 'Tomato',
  hobbies: ['Sports', 'Cooking'],
  greet: function() {
    alert('Hi there!');
  },
  1.5: 'Hi'
};


// Adding new property & deleting 

delete person.age;

person.isAdmin = true;

console.log (person);

// ................

const keyName = 'first name';
console.log (person[keyName]); 

console.log (person['last name']);
console.log (person)[1.5];
