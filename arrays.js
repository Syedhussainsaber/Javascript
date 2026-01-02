

const arr = [1, 2, 3, 4, 5, 6];


// forEach
// arr.forEach((elm, i) => {
//     console.log(elm, i, "For Each");
// })

// map, filter and reduce
// 2, 4, 6, 8

const doubleArr = arr.map((elm, i, arr) => {
return elm*2
})

const evenNumbers = arr.filter((elm) => {
    return elm%2 === 0
})

//  1, 2, 3, 4
const sum = arr.reduce((acc, curr) => {
    return acc+curr
}, 10);

// console.log(sum)


// console.log(doubleArr);

// for(let i in arr){
// console.log(i, "for in");
// }




// console.log(arr.length)

// // length, map, filter and reduce


// // for, do while and while
// for(let i=0; i < arr.length; i++ ){
//   console.log(arr[i]);
// }

// let j = 0; 

// while(j < arr.length){
// console.log(arr[j], "while loop");
// j++
// }

// let k = 0;

// do {
// console.log(arr[k], "Do while")
// k++;
// }
// while(k < arr.length);




// // forEach
// const str = "This is String!";

// console.log(str.length);











