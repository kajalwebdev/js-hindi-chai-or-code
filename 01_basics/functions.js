//Normal function
function sum(a, b) {  // a and b are parameters
  return a + b;
}
console.log(sum(3, 3)); // 3 and 3 are arguments


function foo(arg1) {
    console.log(arg1);
}

/* The above function will be
   overwritten by the function 
   below, and the below function 
   will be executed for any number
   and any type of arguments */
function foo(arg1, arg2) {
    console.log(arg1, arg2);
}
// Driver code
foo("Geeks"); //Geeks undefined


//Arrow function - An arrow function is a shorter way to write a function in JavaScript.
const sum2 = (a, b) => a + b; // add operation
console.log(sum2(3, 1)); //

const square = (n) => n * n; // square operation
console.log(square(3)); //9

//Anonymous function - without function name implementation immediately
setTimeout(function(){
    console.log("this is anonymous function");
}, 1000);

const greet = function(){ //function () { ... } → anonymous function
    console.log("This is also anonymous function");
}
greet(); //Stored in variable greet and Called using greet()


//Callback functions
function first(second) {
  console.log("hi: this is first function");
  second(); //callbackfunction
}
function second() {
  console.log("Hello: this is second function");
}

first(second);


//Higher order function
function calculate(a, b, operation) {
  return operation(a, b);
}

const add = (x, y) => x + y;
const subtract = (x, y) => x - y;

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, subtract));



import { veggiesCut } from "veggiesCut.js";
import { foodReady } from "foodReady.js";

veggiesCut();
foodReady();
