
//1. extract first five letters from a string (' gfuh ieiuei ')
let str = " gfuh ieiuei ";
let cleanStr = str.trim();   
let firstFive = cleanStr.substring(0, 5);
console.log(firstFive); 

//2. get the length of a string and make it uppercase ('hduej dij')
let str2 = "hduej dij";
console.log("Length:", str2.length); 
console.log("Uppercase:", str2.toUpperCase()); 

//3. take a string, make it lowercase and trim it (' biji jdo ')
let str3 = " biji jdo ";
let result3 = str3.trim().toLowerCase();
console.log(result3);

//4. replace specified word in a string ('', '')
let str4 = "I like apples";
let replaced = str4.replace("apples", "mangoes");
console.log(replaced);

//5. random statements in implicit coercion e.g. (89 + 'hello' + 90 / 9)
console.log(89 + "hello" + 90 / 9);    
console.log("5" - 2);                  
console.log("5" + 2);                  
console.log(true + 1);                 
console.log(false + "test");           
console.log("abc" * 3);  