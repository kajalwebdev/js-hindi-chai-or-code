// Function remembers data/variable of outer lexical scope even after parent execution finished

// Real life example
// When user go to ATM
// After process when remove ATM card
// Still ATM remember balance 

//Program 1
function outerFunction(balance){
   return function innerFunction(amount){
     balance -= amount;
     return balance;
   }
}
const remainingAmount = outerFunction(1000);  
console.log(remainingAmount(200));//800
console.log(remainingAmount(100));//700

//Program 2
function outer(){
    let counter = 0;
    function inner(){
        counter++;
        console.log(counter);
    }
    return inner;
}

let counterPrint = outer();
counterPrint();
counterPrint();
counterPrint();
