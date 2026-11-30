const products = [
    { id: 1, name: "T-shirt", price: 500 },
    { id: 2, name: "Jeans", price: 1500 },
    { id: 3, name: "Shirt", price: 900 },
    { id: 4, name: "Jacket", price: 2500 }
];

//map()
products.map(product => product.name);
// ["T-shirt", "Jeans", "Shirt", "Jacket"]

//filter()
products.filter(product => product.price < 1000);
// T-shirt and Shirt objects

//find()
products.find(product => product.id === 2);
// { id: 2, name: "Jeans", price: 1500 }

//reduce()
products.reduce((total, product) => total + product.price, 0);
// 5400