/* const person = {
    firstName: "Rahim",
    lastName: "Ahmed",

    get fullName() {
        return this.firstName + " " + this.lastName;
    },

    set fullName(value) {
        const parts = value.split(" ");

        this.firstName = parts[0];
        this.lastName = parts[1];
    }
};

console.log(person.fullName);

person.fullName = "Karim Hasan";

console.log(person.fullName); */





// Validation with Setter & Getter


const student = {
    _age: 18,

    // Getter diye age read korchi
    get age() {
        return this._age;
    },

    // Setter diye age validate korchi
    set age(value) {

        if (value < 0) {
            console.log("Invalid age!");
            return;
        }

        this._age = value;
    }
};

// Valid age
student.age = 24;
console.log(student.age);

// Invalid age
student.age = -5;
console.log(student.age);
