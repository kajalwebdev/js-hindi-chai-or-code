let userName = "Kajal";
let fullName = " Kajal Prakash Kamble";
console.log(userName);
console.log(fullName);

//Length - returns length of string
console.log(userName.length);

//Uppercase - string converted to uppercase
let uppercase = userName.toUpperCase();
console.log(uppercase);

//Lowercase - string converted to lowercase
console.log(userName.toLowerCase());

//CharAt - returns character of the specific index in the string 
console.log(userName.charAt(-1)); //output empty
console.log(userName.at(-1)); //output is last character

//Replace - returns replaced new string
console.log(userName.replace("Kajal","Friend")); 
console.log(fullName.replaceAll("K", "Middle")); 

//Remove whitespace of both the side of string
console.log(fullName.trim());

//Remove whitespace only from start of the string
console.log(fullName.trimStart());

//Remove whitespace only from end of the string
console.log(fullName.trimEnd());

//Extracts part of string and returns extracted part in new string 
//Slice included in start position and end position (End not included) 
console.log(userName.slice(0, 1)); //Kaja

//substring() is similar to slice().
//The difference is that start and end values less than 0 are treated as 0 in substring().
//The difference is that the second parameter specifies the length of the extracted part.
console.log(userName.substring(0, 1)); //0 is start position and 2 is legnth of string means 2 character only

//Equals to (==)
let n = "5"; let s = 5;
console.log(s == n);
console.log(true == 1); 
console.log(null == undefined); 

//Triple Equals to (===) / strongly equals
console.log(s === n);
console.log(true === 1); 
console.log(null === undefined); 

