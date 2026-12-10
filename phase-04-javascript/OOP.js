// 1. CLASS

/*class Person {

    // Constructor - object create hole call hoy
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    // Method
    introduce() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}


// 2. INHERITANCE

class Student extends Person {

    // Private property eita - Encapsulation
    #marks;

    constructor(name, age, department, marks) {

        // Parent constructor call korlam
        super(name, age);

        this.department = department;
        this.#marks = marks;
    }

    // 3. ENCAPSULATION - Private marks directly access kora jabe na

    getMarks() {
        return this.#marks;
    }

    setMarks(newMarks) {
        if (newMarks >= 0 && newMarks <= 100) {
            this.#marks = newMarks;
        } else {
            console.log("Invalid marks!");
        }
    }

    // 4. ABSTRACTION - Internal logic private method-e rakha

    #calculateGrade() {
        if (this.#marks >= 80) {
            return "A+";
        } else if (this.#marks >= 70) {
            return "A";
        } else if (this.#marks >= 60) {
            return "A-";
        } else {
            return "F";
        }
    }

    // Public method
    showResult() {
        this.introduce(); //'this' Current object refer kore

        console.log("Department:", this.department);
        console.log("Marks:", this.#marks);
        console.log("Grade:", this.#calculateGrade());
    }
}

// 5. OBJECT CREATION

const student1 = new Student(
    "Rahim",
    22,
    "Software Engineering",
    85
);

console.log("----- Student Result -----");

student1.showResult();

// 6. UPDATE MARKS (Encapsulation)

console.log("----- Updated Result -----");

student1.setMarks(75);

student1.showResult();

// 7. ACCESS PRIVATE PROPERTY

console.log("Marks:", student1.getMarks());*/





//---Normal vs Static Method----

/* class Student {
    introduce() {
        console.log("I am a student");
    }

    static schoolName() {
        console.log("ABC University");
    }
}

// Normal method
const s1 = new Student();
s1.introduce();

// Static method
Student.schoolName(); */



// Private

class BankAccount {
    #balance = 0;

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
        }
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
        }
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount();

account.deposit(5000);
account.withdraw(2000);

console.log(account.getBalance());




// Getter & Setter

/* class Product {
    #price = 0;

    get price() {
        return this.#price;
    }

    set price(value) {
        if (value > 0) {
            this.#price = value;
        }
    }
}

const product = new Product();

product.price = 5000;

console.log(product.price); */