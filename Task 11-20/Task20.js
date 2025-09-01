// Task 20 - Advanced JavaScript ES6
// Execute this file in Node.js or browser console

console.log("=== Task 20 - Advanced JavaScript ES6 ===\n");

// Sample data arrays
const numbers = [15, 25, 8, 42, 17, 30, 12, 35];
const objects = [
    { id: 1, name: "Object 1", value: 100 },
    { id: 2, name: "Object 2", value: 200 },
    { id: 3, name: "Object 3", value: 300 },
    { id: 4, name: "Object 4", value: 400 },
    { id: 5, name: "Object 5", value: 500 }
];
const checkArray = [90, 89, 56, 45];

// Task 1 & 2: Find elements using array helper functions
console.log("=== TASK 1 & 2: Array Find Operations ===");
const findElements = () => {
    // Using find() method with arrow functions
    const greaterThan20 = numbers.find(num => num > 20);
    const lessThan20 = numbers.find(num => num < 20);

    // Using some() to check if conditions exist
    const hasGreaterThan20 = numbers.some(num => num > 20);
    const hasLessThan20 = numbers.some(num => num < 20);

    console.log(`Array: [${numbers.join(', ')}]`);
    console.log(`First element > 20: ${greaterThan20 || 'None found'}`);
    console.log(`First element < 20: ${lessThan20 || 'None found'}`);
    console.log(`Has elements > 20: ${hasGreaterThan20}`);
    console.log(`Has elements < 20: ${hasLessThan20}\n`);
};

findElements();

// Task 3: Filter by random ID using spread operator and filter
console.log("=== TASK 3: Filter by Random ID ===");
const filterById = () => {
    // Generate random ID using spread operator
    const availableIds = [...objects.map(obj => obj.id)];
    const randomId = availableIds[Math.floor(Math.random() * availableIds.length)];
    
    // Filter objects by random ID
    const filteredObjects = objects.filter(obj => obj.id === randomId);
    
    console.log(`Random ID selected: ${randomId}`);
    console.log("Filtered objects:");
    
    filteredObjects.forEach(obj => {
        console.log(`- ID: ${obj.id}, Name: ${obj.name}, Value: ${obj.value}`);
    });
    console.log();
};

filterById();

// Task 4: Check odd/even using map and forEach
console.log("=== TASK 4: Check Odd/Even ===");
const checkOddEven = () => {
    // Using map to transform array with odd/even info
    const oddEvenInfo = checkArray.map(num => ({
        number: num,
        isEven: num % 2 === 0,
        status: num % 2 === 0 ? 'Even' : 'Odd'
    }));
    
    // Using every to check if all are even
    const allEven = checkArray.every(num => num % 2 === 0);
    
    console.log(`Array: [${checkArray.join(', ')}]`);
    console.log("Odd/Even Analysis:");
    
    oddEvenInfo.forEach(item => {
        console.log(`${item.number} is ${item.status}`);
    });
    
    console.log(`All numbers are even: ${allEven}\n`);
};

checkOddEven();

// Task 5: Book Class using ES6 class syntax
console.log("=== TASK 5: Book Class ===");
class Book {
    constructor(title, author, type, pages, pageType) {
        this.title = title;
        this.author = author;
        this.type = type;
        this.pages = pages;
        this.pageType = pageType;
    }

    // Arrow function method
    getBookInfo = () => {
        return {
            title: this.title,
            author: this.author,
            type: this.type,
            pages: this.pages,
            pageType: this.pageType
        };
    };

    // Method using template literals
    displayInfo() {
        return `
Book Title: ${this.title}
Author: ${this.author}
Type: ${this.type}
Pages: ${this.pages}
Page Type: ${this.pageType}`;
    }

    // Method to check if book is long
    isLongBook = () => this.pages > 300;
}

// Create book instances
const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", "Fiction", 180, "Paperback");
const book2 = new Book("JavaScript: The Good Parts", "Douglas Crockford", "Programming", 176, "Hardcover");
const book3 = new Book("War and Peace", "Leo Tolstoy", "Fiction", 1225, "Hardcover");

console.log("Book 1:");
console.log(book1.displayInfo());
console.log(`Is Long Book (>300 pages): ${book1.isLongBook()}`);
console.log("Book Info Object:", book1.getBookInfo());

console.log("\nBook 2:");
console.log(book2.displayInfo());
console.log(`Is Long Book (>300 pages): ${book2.isLongBook()}`);

console.log("\nBook 3:");
console.log(book3.displayInfo());
console.log(`Is Long Book (>300 pages): ${book3.isLongBook()}\n`);

// Task 6: Animal Class using ES6 class syntax
console.log("=== TASK 6: Animal Class ===");
class Animal {
    constructor(name, gender, disease = 'None') {
        this.name = name;
        this.gender = gender;
        this.disease = disease;
    }

    // Arrow function methods
    walk = () => `${this.name} is walking`;
    eat = () => `${this.name} is eating`;
    climb = () => `${this.name} is climbing`;

    // Method using template literals
    getAnimalInfo() {
        return `
Name: ${this.name}
Gender: ${this.gender}
Disease: ${this.disease}`;
    }

    // Method to check if animal is healthy
    isHealthy = () => this.disease === 'None';
}

// Create animal instances
const dog = new Animal("Buddy", "Male", "None");
const cat = new Animal("Whiskers", "Female", "Cold");
const bird = new Animal("Tweety", "Male", "None");

console.log("Dog:");
console.log(dog.getAnimalInfo());
console.log(`Actions: ${dog.walk()}, ${dog.eat()}, ${dog.climb()}`);
console.log(`Is Healthy: ${dog.isHealthy()}`);

console.log("\nCat:");
console.log(cat.getAnimalInfo());
console.log(`Actions: ${cat.walk()}, ${cat.eat()}, ${cat.climb()}`);
console.log(`Is Healthy: ${cat.isHealthy()}`);

console.log("\nBird:");
console.log(bird.getAnimalInfo());
console.log(`Actions: ${bird.walk()}, ${bird.eat()}, ${bird.climb()}`);
console.log(`Is Healthy: ${bird.isHealthy()}\n`);

// Additional ES6 demonstrations
console.log("=== ADDITIONAL ES6 FEATURES ===");

// Destructuring with arrays
const [first, second, ...rest] = numbers;
console.log(`Destructuring - First: ${first}, Second: ${second}, Rest: [${rest.join(', ')}]`);

// Destructuring with objects
const { name, value } = objects[0];
console.log(`Object destructuring - Name: ${name}, Value: ${value}`);

// Template literals with expressions
const currentTime = new Date().toLocaleString();
console.log(`Current time: ${currentTime}`);

// Default parameters
const greet = (name = "World") => `Hello, ${name}!`;
console.log(greet());
console.log(greet("JavaScript"));

// Rest parameters
const sum = (...numbers) => numbers.reduce((total, num) => total + num, 0);
console.log(`Sum of 1,2,3,4,5: ${sum(1, 2, 3, 4, 5)}`);

// Array methods demonstration
console.log("\n=== ARRAY METHODS DEMONSTRATION ===");
const fruits = ["apple", "banana", "cherry", "date"];

// Map
const upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log("Uppercase fruits:", upperFruits);

// Filter
const longFruits = fruits.filter(fruit => fruit.length > 5);
console.log("Long fruits (>5 chars):", longFruits);

// Reduce
const totalLength = fruits.reduce((total, fruit) => total + fruit.length, 0);
console.log("Total length of all fruits:", totalLength);

// Some and Every
const hasLongFruit = fruits.some(fruit => fruit.length > 6);
const allShortFruits = fruits.every(fruit => fruit.length < 10);
console.log("Has long fruit (>6 chars):", hasLongFruit);
console.log("All short fruits (<10 chars):", allShortFruits);

console.log("\n=== TASK 20 COMPLETED SUCCESSFULLY ===");
console.log("All ES6 features demonstrated:");
console.log("✓ const and let keywords");
console.log("✓ Arrow functions");
console.log("✓ Classes");
console.log("✓ Spread and rest operators");
console.log("✓ Array helper functions (map, filter, some, every, forEach)");
console.log("✓ Template literals");
console.log("✓ Destructuring");
console.log("✓ Default parameters");
