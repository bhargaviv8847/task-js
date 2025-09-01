//1. given number is multiple of 3 or not e.g.10900

function isMultipleOfThree(num) {
  if (num % 3 === 0) {
    console.log(num + " is a multiple of 3");
  } else {
    console.log(num + " is NOT a multiple of 3");
  }
}


isMultipleOfThree(10900); 
isMultipleOfThree(10899); 

//2. check particular sub-word exist in a string or not e.g. i am learning js: 'js' exists or not
function checkSubstring(str, word) {
  if (str.includes(word)) {
    console.log("'" + word + "' exists in the string ");
  } else {
    console.log("'" + word + "' does NOT exist in the string ");
  }
}


checkSubstring("I am learning js", "js");  
checkSubstring("I am learning js", "java"); 

//3. calculate complex interest ((p/r )* t) / 100 ): take principle, rate and time from user
function customInterest(principal, rate, time) {
  return ((principal / rate) * time) / 100;
}

console.log("Custom Interest:", customInterest(10000, 5, 2));

