// 1. Display even numbers up to n number
let n = parseInt(prompt("Enter a number:"));
let evens = [];
for (let i = 2; i <= n; i += 2) {
    evens.push(i);
}
console.log("Even numbers up to " + n + ":", evens.join(", "));

// 2. Check if character is vowel or consonant


// 3. Count of even and odd numbers from 1 to 999
let evenCount = 0, oddCount = 0;
for (let i = 1; i <= 999; i++) {
    if (i % 2 === 0) evenCount++;
    else oddCount++;
}
console.log("Even count from 1 to 999:", evenCount);
console.log("Odd count from 1 to 999:", oddCount);

// 4. Count occurrences of a character in a string
let str = prompt("Enter a string:");
let searchChar = prompt("Enter a character to count:");
let occurrence = 0;
for (let c of str) {
    if (c === searchChar) occurrence++;
}
console.log(`Count of '${searchChar}' in '${str}':`, occurrence);

// 5. Sum and average of array elements [1, 9, 8]
let arr = [1, 9, 8];
let sum = 0;
for (let num of arr) {
    sum += num;
}
let avg = sum / arr.length;
console.log("Sum of array elements:", sum);
console.log("Average of array elements:", avg);

// 6. Largest number in an array (using loops)
let largest = arr;
for (let num of arr) {
    if (num > largest) largest = num;
}
console.log("Largest number in array:", largest);
