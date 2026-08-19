console.log("Hey Js start here");


//Variable var
var a=8;
var a=6;
console.log(a); //6
function printFunction(){
     a += a;
     console.log(a);
     a=24; 
}
console.log(a);//6
printFunction();//12
console.log(a);//24

// Output : 6 6 12 24

console.log("-----------------Program-------------------");
var a=6;
function printFunction(){
     a += a;
     console.log(a);
     var a=24; 
}
printFunction();//NAN

// Output : NAN

console.log("-----------------Program-------------------");

var a=6;
function printFunction(){
     a += a;
     console.log(a);
}
console.log(printFunction()); 

// Output : 12 undefined
