
// set
/* const ids = new Set(['Hi', 'from', 'set!']);
ids.add(2);

  ids.delete('Hi');

for (const entry of ids.entries()) {
  console.log(entry[0]);
}*/


// Map

/*const student = new Map();

student.set("name", "Rahim");
student.set("age", 22);
student.set("department", "SWE");

console.log(student.get("name"));
console.log(student.get("age"));*/


// Notun Map create korchi
const student = new Map();

// Student-er information storing
student.set("name", "Fatima");
student.set("age", 24);
student.set("subject", "Software Engineering");

// 1. Name access 
console.log(student.get("name"));

// 2. Age update 
student.set("age", 25);

// 3. Subject key ache kina checking
console.log(student.has("subject"));

// 4. Total entries count korchi
console.log(student.size);

// 5. Subject delete 
student.delete("subject");

// 6. Map-er shob entries printing
for (const [key, value] of student) {
    console.log(key + ": " + value);
}
