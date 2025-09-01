//1. Create parameterized method/function to multiply 3 numbers
function multiplyThreeNumbers(a, b, c) {
  return a * b * c;
}


let result = multiplyThreeNumbers(2, 3, 4);
console.log("Multiplication Result:", result);  

// 2. create parameterized method to divide 2 numbers

function divideTwoNumbers(a, b) {
  if (b === 0) {
    return "Error: Division by zero is not allowed!";
  }
  return a / b;
}

// Example usage:
console.log(divideTwoNumbers(10, 2));  
console.log(divideTwoNumbers(64, 8));  

// 3. create a method to add background color to div element
function setDivBackgroundColor(divId, color) {
  const div = document.getElementById(divId);
  if (div) {
    div.style.backgroundColor = color;
  }
}

// 4. write function to generate random background color of body (hint:
 Math.random())
function setRandomBodyBackgroundColor() {
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
}

