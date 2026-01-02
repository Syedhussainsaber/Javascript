
function checkValue(a, b){
return a ?? b
}

const sum = function(a, b){
return a + b
}

const difference = (a, b) => {
return a - b
}

// IIFE - Immediately Invoked Function Execution
// (
// function(){
// console.log("This is IIFE ---!");
// }
// )()

// console.log(difference(4, 8));


const arr = [2, 34, 4, 5, 3];


const newArr = [...arr];


function maxOfArr(...arr){
    const newArr = [...arr];
  return Math.max(...newArr)
}

console.log(maxOfArr(...arr));

const user = {
    name: "Syed",
    address: {
        city: "Hyderabad"
    }
}

const newUser = {
 ...user   
}

const {
name,
...rest
} = newUser


const [num1, num2, ...otherNums] = [1, 4, 65, 356, 5]

// console.log(name, rest)


console.log(num1, num2, otherNums);
// console.log(newUser);

