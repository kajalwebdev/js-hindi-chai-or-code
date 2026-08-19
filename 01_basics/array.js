//Array declaration
const counter = [1, 2, 3, 4, 5];
console.log(counter);

//print elements one by one
for(i=0; i < counter.length; i++){
    console.log(counter[i]);
}

//includes - returns true/false
console.log(counter.includes(3));//true
console.log(counter.includes(6));//false

//Index of  - returns index of elements and -1 when not found
console.log(counter.indexOf(3));//2
console.log(counter.indexOf(6));//-1

//find - returns that object and when not found it returns error 
const users = [{id:1, name:"kajal"}, {id:2, name:"komal"}];
const user = users.find(u => u.name ==="komal");
console.log(user);//{id: 2, name: 'kajal2'} - object
console.log(user.name);//kajal2

//some  - returns true/false
const user2 = users.some(u => u.name ==="komal");
console.log(user2);//true

//Map - returns new, same size array - array that you want to change somethig else
//Real life example - Price in dollar and Price in rupees
const mainArray = [1, 2, 3];
const mapItem = mainArray.map( item => item * 10);
console.log(mapItem);//[10, 20, 30]

//filter - returns new, small size array - returns array based on matching condition
//Real life example - display 40% students
const filterItem = mainArray.filter( item => item < 3);
console.log(filterItem);//[1, 2]

//reduce - returns single value/result, combine multiple elements
//Real life example - dmart bill
const reduceItem = mainArray.reduce((totalBill, item) => totalBill+item , 0);
console.log(reduceItem);//6



