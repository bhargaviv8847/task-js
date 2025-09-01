// Task 2: Check vowel or consonant
const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Enter a single character: ", ch => {
  ch = ch.toLowerCase();

  //  Check if input is a single alphabet letter
  if (!/^[a-z]$/.test(ch)) {
    console.log(" Not a valid alphabet character");
  } else if ("aeiou".includes(ch)) {
    console.log(`${ch} is a vowel `);
  } else {
    console.log(`${ch} is a consonant `);
  }

  readline.close();
});
