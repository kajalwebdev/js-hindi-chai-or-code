// (Temporary Dead Zone) – Means time between hoisting and initialization, between this zone we can’t use/access variables.
// Ex: 
// // TDZ starts
// console.log(x); // ❌ ERROR
// let a = 10;
// // TDZ ends

// Why TDZ is Actually GOOD
// TDZ:
// •	Prevents using/accessing variables before they are ready
// •	Avoids hard-to-find bugs
// •	Forces clean coding



//Risky
if (true) {
  var isLoggedIn = true;
}
console.log(isLoggedIn);
//Output - true

//Good Practice
if (true) {
  let isLoggedIn = true;
}
console.log(isLoggedIn); 

//Output ReferenceError: isLoggedIn is not defined
