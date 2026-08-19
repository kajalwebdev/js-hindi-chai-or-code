// <!-- Event Delegation -->
document.getElementById("calendar").addEventListener("click", (event) => {
  if (event.target.classList.contains("date")) {
    alert(`clicked date" ${event.target.innerText}`);
  }
});

// <!-- Prevent Default -->
document.getElementById("clickme").addEventListener("click", (event) => {
  event.preventDefault();
});


// <!-- stopImmediatePropagation -->
var x = document.getElementById("clickme");
x.addEventListener("click", myFunction);
x.addEventListener("click", someOtherFunction);

function myFunction(event) {
  alert("Hello World!");
  event.stopImmediatePropagation();
}

// This function will not be executed
function someOtherFunction() {
  alert("I will not get to say Hello World");
}



// <!-- stopPropagation -->
var parentVar = document.getElementById("parentDiv");
var formVar = document.getElementById("formDiv");
var childVar = document.getElementById("childDiv");
var childchildVar = document.getElementById("childofchild");

// parentVar.addEventListener("click", parentFun);
// formVar.addEventListener("click", formFun);
// childVar.addEventListener("click", childFun);
// childchildVar.addEventListener("click", childchildFun);

// function parentFun(event) {
//   console.log("parentDiv");
// }

// function formFun(event) {
//    console.log("formDiv");
//    event.stopPropagation();//event STOPS here
// }

// function childFun(event) {
//    console.log("Button");
//    event.stopPropagation();//event STOPS here
// }

// function childchildFun(event) {
//    console.log("childofchild");
//    event.stopPropagation();//event STOPS here

// }


// <!-- Bubbling -->
// function parentFun(event) {
//   console.log("parentDiv");
// }

// function formFun(event) {
//    console.log("formDiv");
// }

// function childFun(event) {
//    console.log("Button");
// }

// function childchildFun(event) {
//    console.log("childofchild");
// }


// <!-- capturing -->
parentVar.addEventListener("click", () => console.log("Loaded parent"), true);
formVar.addEventListener("click", () => console.log("Loaded form"), true);
childVar.addEventListener("click", () => console.log("Loaded button"), true);
//childchildVar.addEventListener("click", () => console.log("Loaded child"), true);
childchildVar.addEventListener(
  "click",
  (event) => {
    console.log("Loaded child");
    event.stopPropagation(); // STOP HERE
  },
  true
);




