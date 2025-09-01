//1. create an object for animal, car.
let animal = {
  name: "Dog",
  type: "Mammal",
  sound: "Bark",
  age: 3
};

let car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022,
  start: function () {
    console.log("Car started ");
  }
};

console.log(animal);
console.log(car);
car.start();

//2. find the duplicate in a string() (use array)- optional
let str = "programming";
let arr = str.split("");  
let duplicates = arr.filter((char, index) => arr.indexOf(char) !== index);

console.log([...new Set(duplicates)]); 

//3. reverse a string (use array method)
let str3 = "hello";
let reversed = str3.split("").reverse().join("");
console.log(reversed);  

//4. find the highest and lowest value in array
let numbers = [34, 12, 89, 45, 2, 67];

let highest = Math.max(...numbers);
let lowest = Math.min(...numbers);

console.log("Highest:", highest); 
console.log("Lowest:", lowest);   

//5. sorting of an array- optional
let nums = [45, 2, 78, 12, 34];
nums.sort((a, b) => a - b);  
console.log("Ascending:", nums);

nums.sort((a, b) => b - a); 
console.log("Descending:", nums);





//7. Remove 4th (index) element and add 2 elements there
let arr1 = ["a", "b", "c", "d", "e", "f"];


arr1.splice(4, 1, "x", "y");

console.log(arr);  


