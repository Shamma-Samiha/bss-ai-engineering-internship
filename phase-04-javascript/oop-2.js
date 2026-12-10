class Product {
    #price;

    constructor(name, price) {
        this.name = name;
        this.#price = price;
    }

    getPrice() {
        return this.#price;
    }

    showDetails() {
        console.log("Product: " + this.name);
        console.log("Price: " + this.#price);
    }
}

class Furniture extends Product {
    constructor(name, price, material) {
        super(name, price);
        this.material = material;
    }

    showDetails() {
        super.showDetails();
        console.log("Material: " + this.material);
    }

    static category() {
        return "Furniture";
    }
}

const chair = new Furniture("Chair", 5000, "Wood");

chair.showDetails();

console.log(chair instanceof Product);

console.log(Furniture.category());