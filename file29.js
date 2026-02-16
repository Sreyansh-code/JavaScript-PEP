// function add(a, b){
//     console.log(a);
//     console.log(b);
    
// }
// add(4, 5)


// function add(){
//     console.log(arguments);
//     console.log(arguments.length);
//     console.log(arguments[2]);
// }
// add(4, 5, 6, 7)


// function add(...arr){
//     let sum = 0
//     for(let i=0; i<arr.length; i++){
//         sum += arr[i]
//     }
//     return sum
// }
// const result = add(4, 5, 6, 7)
// console.log(result);



// function add(...arr){
//     let sum = arr.reduce((total, num) => {
//         return total + num
//     }, 0)
//     return sum
// }
// const result = add(4, 5, 6, 7)
// console.log(result);


const add = (...args) => {
    let sum = args.reduce((total, num) => total + num, 0);
    return sum;
} 
const result = add(4, 5, 6, 7)
console.log(result);