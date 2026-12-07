// let carCount = 0;
// carCount += 1;
// console.log(carCount);
//
//
// const firstName = "Alex";
// const message = `Hello, ${firstName}!`;
//
// console.log(message);
//
//   const age = 25;
//
//   console.log(typeof age);
//
// const user = {
//   name: "Alex",
//   age: 25,
//   email: "example@gmail.com",
// };
//
// console.log(user.email);
//
// console.log(typeof "Alex");


// console.log(typeof NaN);
//
//
// console.log(Boolean(NaN));
//
//
// console.log(Boolean(0));
//
//
// const products = [];
//
// if (products.length === 0) {
//   console.log("Products Exists");
// }
//
// console.log(parseInt("25px"));
//
//
// console.log(Number("100"));
// console.log(Number("10.5"));
// console.log(Number("hello"));
// console.log(Number(""));
// console.log(Number(true));
// console.log(Number(false));
//
//
// console.log(Boolean(0));
// console.log(Boolean(1));
// console.log(Boolean(""));
// console.log(Boolean("hello"));
// console.log(Boolean("false"));
// console.log(Boolean(null));
// console.log(Boolean(undefined));
// console.log(Boolean([]));
// console.log(Boolean({}));
//
//
// const productPrice = Number("150");
// const quantity = Number("3");
//
//
// if (Number.isNaN(productPrice) || Number.isNaN(quantity)) {
//   console.log("Input is invalid");
// } else {
//   const total = productPrice * quantity;
//
//
// console.log(total);
// console.log(typeof total);
// }



// function example() {
//
//   console.log(name);
//
//   var name = "Peter";
// }
// example();
//
// console.log(typeof name);



//Loops
// for(let i = 0; i <= 10; i++) {
//   console.log(i);
// }


// const products =[
//     "Monstera",
//     "Ficus",
//     "Aleo Vera",
//     "Hibiscus",
//     "Sunflower",
//     "Rose",
//     "Catalya"
// ];
//
// for (let i = 0; i < products.length; i++) {
//   console.log(products[i]);
// }

//write a for loop that prints :

// for (let i = 0; i <= 5; i++) {
//   console.log(i);
// }
//
// for (let i = 5; i >= 0; i--) {
//   console.log(i);
// }
//
//
// //Calculate the total
// const prices = [100, 200, 150, 300];
//
// let total = 0;
//
// for (let i = 0; i < prices.length; i++) {
//   total += prices[i];
// }
//
// console.log(total);
// //

//Find how many products cost more than 100
// const products = [
//   { name: "Snake Plant", price: 150, category: "Outdoor"},
//   { name: "Aloe Vera", price: 80, category: "Succulent"},
//   { name: "Monstera", price: 250, category: "Classic"},
//   { name: "Peace Lily", price: 120, category: "Indoor"}
// ];
//
//  let product = 0;
//
// for (let i = 0; i < products.length; i++) {
//   if (products[i].price > 100){
//     product++;
//   }
// }
//
// console.log(product);

//Forward and backkward iteration

// const products = [
//   { name: "Snake Plant", price: 150, category: "Outdoor"},
//   { name: "Aloe Vera", price: 80, category: "Succulent"},
//   { name: "Monstera", price: 250, category: "Classic"},
//   { name: "Peace Lily", price: 120, category: "Indoor"}
// ];
//
// for ( let i = 0; i < products.length; i++) {
//   console.log(products[i].name);
//   console.log(products[i].price);
//   console.log(products[i].category);
// }


//Backward iteration


// const products = [
//   { name: "Snake Plant", price: 150, category: "Outdoor"},
//   { name: "Aloe Vera", price: 80, category: "Succulent"},
//   { name: "Monstera", price: 250, category: "Classic"},
//   { name: "Peace Lily", price: 120, category: "Indoor"}
// ];
//
// for ( let i = products.length - 1; i >= 0; i--) {
//   console.log(products[i].name);
//   console.log(products[i].price);
//   console.log(products[i].category);
// }


// for (let i = 0, j = 10; i < 5; i++, j--) {
//   console.log(i, j);
// }


// calculate total price
// const prices = [20, 50, 200,79, 90, 156]
//
// let total = 0;
//
//  for ( let i = 0; i < prices.length; i++) {
//    total += prices[i];
//  }
//
// console.log(total);
//
//
// //Print Everything
// const fruits = ["Apple", "Banana", "Orange", "Manngo"];
//
// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }
//

//Calculate the cart total

// const cart = [
//   { name: "Snake Plant", price: 150, quantity: 2 },
//   { name: "Aloe Vera", price: 80, quantity: 3 },
//   { name: "Monstera", price: 250, quantity: 1 }
// ];
//
// let cartTotal = 0;
//
// for (let i = 0; i < cart.length; i++) {
//
//   cartTotal += (cart[i].price * cart[i].quantity);
// }
//
// console.log(cartTotal);



// While loop
// let count = 5;
//
// while (count >= 0) {
//   console.log(`Before update ${count}`);
//
//   count--;
//
//   console.log(`During update ${count}`);
// }
//
// console.log(`After update ${count}`);

//While loop reverse iteration

// let count = 10;
//
// while  (count >= 1) {
//   console.log(count);
//
//   count--;
// }


//Withdraw while there is enough balance

// let balance = 1000;
// let withdrawal = 200;
//
// while (balance >= withdrawal) {
//   console.log(balance);
//   balance -= withdrawal;
// }
// console.log(balance);
//
// // Retry Logic
// let attempts = 0;
// let success = false;
//
// while (attempts < 3 && !success) {
//   attempts++;
//
//   success = attempts === 2;
//
// console.log(`Attempt ${attempts}: success = ${success}`);
// }
//

// //Do while Loops
//
// let count = 0;
//
// do {
//   console.log(count);
//   count++;
// } while (count <= 5);
//
//
// //Reverse printing
// let number = 5;
//
// do {
//   console.log(number);
//   number--;
// } while (number >= 0);


// Retry Logic with do while
// let retries = 0;
// let successful = false;
//
// do {
//   retries++;
//
//   successful = retries === 2;
//
//   console.log(`Retry ${retries}: successful = ${successful}`);
//
// } while (retries < 3 && !successful);
//
// //Break
//
// for (let i = 0; i < 10; i++) {
//   if (i === 6) {
//     break;
//   }
//   console.log(i);
// }
//
// //Searching for expensive products
// const items = [
//   { name: "Snake Plant", price: 150 },
//   { name: "Aloe Vera", price: 80 },
//   { name: "Monstera", price: 250 },
//   { name: "Peace Lily", price: 120 }
// ];
//
// let expensiveProduct = null;
//
// for (let i = 0; i < items.length; i++) {
//   if(items[i].price > 200) {
//     expensiveProduct = items[i];
//     break;
//   }
// }
//
// console.log(expensiveProduct);
//

// break

// for (let row = 1; row <= 3; row++) {
//   for (let column = 1; column <= 3; column++) {
//     if (column === 2) {
//       break;
//     }
//     console.log(row, column);
//   }
// }


//Write a for loop that counts from 1 to 10, but stops when it reaches 6

// for ( let count = 1; count <= 10; count++) {
//   if (count === 6) {
//     break;
//   }
//   console.log(count);
// }


//Break after number is found
// const numbers = [4, 8, 15, 16, 23, 42];
//
// let number = 20;
//
// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] > number) {
//     number =  numbers[i];
//     break;
//   }
// }
// console.log(number);

// checking whether a particular product exists.


// Continue

// for (let i = 1; i <= 5; i++) {
//   console.log(`Start:`, i);
//
//   if (i === 3) {
//     continue;
//   }
//   console.log(`End:`, i);
// }
//
// let count = 0;
//
// while (count < 5) {
//   count++;
//
//   if (count === 3) {
//     continue;
//   }
//
//   console.log(count);
// }

//Print validd prices


// const prices = [150, -20, 80, 0, 250, -10, 120];
//
// for (let i = 0; i < prices.length; i++) {
//   if (prices[i] <= 0) {
//     continue;
//   }
//   console.log(prices[i]);
// }

//Practical Challenge

// const products = [
//   { id: 1, name: "Snake Plant", price: 150, stock: 4 },
//   { id: 2, name: "Aloe Vera", price: 80, stock: 0 },
//   { id: 3, name: "Monstera", price: 250, stock: 7 },
//   { id: 4, name: "Peace Lily", price: 120, stock: 0 },
//   { id: 5, name: "Spider Plant", price: 100, stock: 5 }
// ];
//
// const targetId = 3;
// let foundProduct= null;
//
// for (let i = 0; i < products.length; i++) {
//     if (products[i].stock <= 0) {
//       continue;
//
//     } else if (targetId === products[i].id) {
//       foundProduct = products[i];
//       break;
//     }
// }
// console.log(foundProduct);

//Nested Loop


//First challenge

// const categories = [
//   {
//     name: "Indoor",
//     products: [
//       { name: "Snake Plant", price: 150 },
//       { name: "Monstera", price: 250 }
//     ]
//   },
//   {
//     name: "Outdoor",
//     products: [
//       { name: "Rose", price: 100 },
//       { name: "Hibiscus", price: 120 }
//     ]
//   }
// ];
//
// for (let i = 0; i < categories.length; i++) {
//   const category = categories[i];
//
// for (let j = 0; j < category.products.length; j++) {
//   const product = category.products[j];
//
//   console.log(`${category.name}: ${product.name} - ${product.price}`)
//   }
// }

//Challenge 2

// const products = [
//   { id: 1, name: "Snake Plant", price: 150 },
//   { id: 2, name: "Aloe Vera", price: 80 },
//   { id: 3, name: "Monstera", price: 250 }
// ];
//
// const cart = [
//   { productId: 1, quantity: 2 },
//   { productId: 3, quantity: 1 }
// ];
//
// for (let i = 0; i < products.length; i++) {
//   const product = products[i];
//
//   for (let c = 0; c < cart.length; c++) {
//     const cartItem = cart[c];
//
//     if (product.id === cartItem.productId) {
//       const subTotal = product.price * cartItem.quantity;
//
//       console.log(`${product.name} --> ${product.price} x ${cartItem.quantity} = ${subTotal}`)
//     }
//   }
// }
//

//for....of Loop

// const numbers = [4, 8, 15, 16, 23, 42];
//  for (const number of numbers) {
//   if (number > 20){
//     console.log(`Found: ${number}`);
//
//     break;
//   }
//  }
//
// //First for..of Challenge
//
// const prices = [150, 80, 250, 120];
//
// let total = 0;
// for (const price of prices) {
//   total+= price;
// }
// console.log("The total is", total);
//

//Second Challenge

// const plants = [
//   { id: 1, name: "Snake Plant", price: 150, stock: 4 },
//   { id: 2, name: "Aloe Vera", price: 80, stock: 0 },
//   { id: 3, name: "Monstera", price: 250, stock: 7 },
//   { id: 4, name: "Peace Lily", price: 120, stock: 3 }
// ];
//
// const targetId = 3;
//
// for (const plant of plants) {
//   if (plant.stock === 0) {
//
//     continue;
//   }
//
//   if (plant.id === targetId) {
//     console.log("Found:", plant.name);
//
//     break;
//   }
// }
//
// //For...in
//
// const user = {
//   name: "Peter",
//   role: "Deeveloper",
//   country: "Ghana"
// };
//
// for (const key in user) {
//   console.log(key, ":", user[key]);
// }
//

//for...in Challenge

// const catalogue = {
//   name: "Monstera",
//   price: 250,
//   stock: 7
// };
//
// const property = "price";
//
// for (const key in catalogue) {
//   console.log(catalogue[property]);
// }

//forEach

// const products = [
//     { name: "Snake Plant", price: 150 },
//     { name: "Monstera", price: 250 }
//   ];
//
//   const result  = products.forEach((plant) => {
//     console.log(plant.name);
//   });

  //second chaallenge

//   const items = [
//     { id: 1, name: "Snake Plant", price: 150, stock: 4 },
//     { id: 2, name: "Aloe Vera", price: 80, stock: 0 },
//     { id: 3, name: "Monstera", price: 250, stock: 7 },
//     { id: 4, name: "Peace Lily", price: 120, stock: 3 }
// ];
//
//
// // for (const item of items) {
//   if (item.stock > 0) {
//     console.log(item.name);
//   }
// }
// let totalItems = 0;
//
// for (const item of items) {
//    const total = item.price * item.stock;
//    totalItems+= total;
//     console.log(`${item.name} -> ${item.price} x ${item.stock} = ${total}`);
//     console.log(totalItems);

// }


//Functions

function greet(name) {
  console.log(`Hello, ${name}.`);
}

greet("King");


function add(a,b) {
  return a + b ;
}

console.log(add(3,5));

function sum(x,y) {
  return x + y;
}

const totalAll = sum(10, 30);
console.log(totalAll);

//Function challenge
// const product = {
//   name: "Monstera",
//   stock: 5
// };

// function isInStock(product) {
//
//   return product.stock > 0;
// }

// console.log(isInStock(product));

// const plantList = [
//     { id: 1, name: "Snake Plant" },
//     { id: 2, name: "Monstera Deliciosa" },
//     { id: 3, name: "Aloe Vera" },
//     { id: 4, name: "Snake Plant Laurentii" },
//     { id: 5, name: "Peace Lily" }
// ];
//
//
//
// function searchProduct(products, normalizedQuery) {
//     if (normalizedQuery.length === 0) {
//       return [];
//     }
//
//         const  matchedProducts = products.filter(product =>
//           product.name.trim().toLowerCase().includes(normalizedQuery)
//         );
//
//     return matchedProducts;
// }
//
// console.log(searchProduct(plantList, "monstera"));
//

//function declaration

function greet(name) {
  return `Welcome to Jungle House, ${name}`;
}

const message = greet("Adam");
console.log(message);

// //Return values
// function calculateSubtotal(price, quantity) {
//     return price * quantity;
// }
//
// const subtotal = calculateSubtotal(3, 6);
// console.log(subtotal);


// //Lesson 4 challenge 1
//  function calculateTotal(price, quantity) {
//    return price * quantity;
//  }
//
// console.log(calculateTotal(120, 3));
//
// //Lesson 4 challenge 2
//  function isInStock(product){
//    return product.stock > 0;
//  }
//
//  //Lesson 4 challenge 3
//
//  function findProductById(products, id) {
//    for (const product of products) {
//      if(id === id) {
//        return product;
//      }
//    }
//  }
//
//  //Lesson 4 challenge 4
//
//  function calculateDiscountPrice(price, discountRate) {
//    const discount = price * discountRate;
//    return price - discount;
//  }
//

 //Lesson Jungle House challenge
//  const products = [
//     { id: 1, name: "Snake Plant", price: 150, stock: 4 },
//     { id: 2, name: "Aloe Vera", price: 80, stock: 0 },
//     { id: 3, name: "Monstera", price: 250, stock: 7 }
// ];
//
//
//
// function  calculateSubtotal(price, stock) {
//   return  price * stock;
// }
//
// const subtotal = calculateSubtotal(250, 2);
// console.log("Subtotal:", subtotal);
//
// //Checking whether product is in Stock
// function isInStock(product) {
//
//   return product.stock > 0;
// }
//
// const targetProduct = isInStock(products, 2);
// console.log("In stock", targetProduct);
//
//
// //find product by id
//
// function findProductById(products, id) {
//   for (const product of products) {
//     if (product.id === id) {
//       return product;
//     }
//   }
// }
//
// const productFound = findProductById(products, 3);
// console.log(productFound.name);
//
// //Fucntion expression
// const findProductByIds = function (products, id) {
//   for (const product of products) {
//     if (product.id === id) {
//       return product;
//     }
//   }
//   return undefined;
// }
//
// const product = findProductByIds(products, 2)
// console .log(product.name);
//
// //Exprssion practice exercise -1
// const calculateTotal = function (price, quantity) {
//   return price * quantity;
// }
//
// const subTotal = calculateTotal(120, 3);
// console.log(subTotal);
//
// //practice-2 store a function
//
// const greets = function () {
//   return "Hello, there.";
// }
//
// const welcome = greets;
// console.log(welcome());
//
// //practice-3 find a product by id:
//
// const findProductsById  = function (products, id) {
//   for (const product of products) {
//     if (product.id === id) {
//       return product;
//     }
//   }
//     return undefined;
// }
//
//   const foundProduct = findProductsById(products, 3);
//   console.log(foundProduct.name);
//
//
// //practical Challenge
//
// const calculateDiscountPrice = function (price, discountRate) {
//   const discount = price * discountRate;
//   return price - discount;
// }
//
// const finalPrice = calculateDiscountPrice(500, 0.10);
// console.log (finalPrice);

//Arrow Functions

const products = [
  { id: 1, name: "Snake Plant", price: 150, stock: 4 },
  { id: 2, name: "Aloe Vera", price: 80, stock: 0 },
  { id: 3, name: "Monstera", price: 250, stock: 7 },
  { id: 4, name: "Peace Lily", price: 120, stock: 3 }
];

//Task A

// const calculateDiscount =  (price, discountRate) => price * discountRate;
//  const discount = calculateDiscount(500, 0.10);
//  console.log(discount);
//
// //Task  B
//
// const availableProducts = products.filter(
//    product => product.stock > 0
// );
//
// console.log(availableProducts);
//
// //Task C
//
// const displayProductNames = products.map(
//   product => product.name
// )
//
// console.log(displayProductNames);
//
// //Task D
//
// const createProduct = (id, name, price, stock) => ({id, name, price, stock});
// console.log(createProduct(5, "Rubber Plant", 180, 6));
//
// //Parameter
//
// const calculateFinalPrice = (price, quantity, discountRate) => {
//   const subtotal = price * quantity;
//   const discount = subtotal * discountRate;
//   const finalAmount = subtotal - discount;
//   return finalAmount;
// }
//
// console.log(calculateFinalPrice(500, 2, 0.10));
//
// //Arggument Challenge
//
// const calculateOrderTotal = (price, quantity, deliveryFee) => {
//   const subtotal = price * quantity;
//   const totalAmountPayable = subtotal + deliveryFee;
//
//   return totalAmountPayable;
// }
//
// console.log(calculateOrderTotal(250, 2, 30));
//
// //change prooduct
//
// const changeProduct = product => {
//   product = {
//     name: "Peace Lily",
//     price: 120
//   };
// };
//
// const aplant = {
//   name: "Snake Plant",
//   price: 150
// };
//
// changeProduct(aplant);
//
// console.log(aplant.name);
//
// //Object mutation
//
// const updateStock = product => {
//   product.stock = 10;
// };
//
// const plant = {
//   name: "Aloe Vera",
//   stock: 3
// };
//
// updateStock(plant);
//
// console.log(plant.stock);
//
//
// //Default values
//  function greet(name="Guest") {
//    return `Hello ${name}`
//  };
//
//  console.log(greet());
//
//  //
//  function calculateTotal(...prices) {
//   let total = 0;
//
//   for (const price of prices) {
//     total += price;
//   }
//
//   return total;
// }
//
// calculateTotal(10, 20, 30);
//
// //Object mutation and reassignment
//
// const oldPlant = {
//   name: "Monstera",
//   stock: 7
// };
//
// const replacePlant = (product) => {
//   product = {
//     name: "Aloe Vera",
//     stock: 20
//   };
// };
//
// replacePlant(oldPlant);
//
// console.log(oldPlant.name);
// console.log(oldPlant.stock);
//
// ///Creating a new product without mutating the old
// const updateStock = (product, newStock) => {
//   return {
//     ...product,
//     stock: newStock,
//   };
// };

//Return values

const calculateTotal = (price, quantity) => {
  return price * quantity;
};

const total = calculateTotal (150, 3);

console.log(total);

//
const findProduct = (products, id) => {
  for (const product of products) {
    if (product.id === id) {
      return product;
    }
  }

  console.log("Search completed, no product found.");
};

const foundAMatch = findProduct(products, 3);
console.log(foundAMatch);

//calculations into different Functions

const calculateSubtotal = (price, quantity) => {
  return price * quantity;
};

const calculateDiscount = (subtotal, discountRate) => {
  return subtotal * discountRate;
};

const calculateFinalPrice = (subtotal, discount) => {
  return subtotal - discount;
};


//default parameters
function greetCustomer(name="Customer") {
  return `welcome, ${name}`;
}
console.log(greetCustomer("Prince"));

//default value practical challenge
function createCartItem(product, quantity = 1) {
  if (!product || typeof product.price !== "number") {
    throw new Error("A valid product with a numeric price is required.");
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error("Quantity must be a positive integer.");
  }

  return {
    product,
    quantity,
    subtotal: product.price * quantity,
  };
}

//Rest parameters

const calculateTotalPrices = (...prices) => {
  let total = 0;

  for (const price of prices) {
    total += price;
  }

  return total;
};

console.log(calculateTotalPrices(80, 100, 57));


//Rest parameter practical challenge-1

const calculateOverallTotal = (...prices) => {
  let total = 0;

  for (const price of prices) {
    total += price;
  }

  return total;
};

console.log(calculateOverallTotal(450, 670, 100, 300, 543));


//Rest parameter practical challennrge-2

 const calculateAverage = (...scores) => {

   let total = 0;

   for (const score of scores) {
     total += score;
   }

   if (scores.length === 0) {
     return 0;
   }
   return total / scores.length;
 };

 console.log(calculateAverage(4, 5));

//Global scope

const storeName = "Jungle House";

function displayStoreName() {
  return storeName;
}

console.log(displayStoreName());
console.log(storeName);

//Funtion scope
function createOrder() {
  const customerName = "Peter";
  const quantity = 3;

  return {
    customerName,
    quantity
  };
}

const order = createOrder();

console.log(order.customerName); // Peter
// console.log(customerName); ReferenceError


//scope chain
const newStoreName = "Jungle House";

function displayStore() {
  const category = "Indoor Plants";

  function displayCategory() {
    const product = "Monstera";

    console.log(product);
    console.log(category);
    console.log(newStoreName);
  }

  displayCategory();
}

displayStore();

//Inner and outer scope

function displayStore() {
  function displayCategory() {
    const product = "Monstera";
  }

  displayCategory();

  // console.log(product);  ReferenceError
}

//Lexical scope

function createCounter() {
  let count = 0;

  function increment() {
    count++;
    return count;
  }

  return increment;
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

//closures

function createCounter() {
  let count = 0;

  function increment() {
    count++;
    return count;
  }

  return increment;
}

const counters = createCounter();

console.log(counters()); // 1
console.log(counters()); // 2
console.log(counters()); // 3

//High Order Functions

//Discount calculat

const createDiscountCalculator = (discountRate) => {
  return (price) => {
    return price - (price * discountRate);
  };
};

const newDiscount = createDiscountCalculator(0.10);

console.log(newDiscount(500));
