const numbers = [10, 20, 30, 40, 50]
// let n1 = numbers[0]
// let n2 = numbers[1]
// const [n1, n2] = numbers           // this mehthod of extraction is called destructuring introduced in ES6(ECMAScript)
// console.log(n1);
// console.log(n2);



// rest operator
// const [n1, n2, ...n3] = numbers
// console.log(n1);
// console.log(n2);
// console.log(n3);

// skip value
// const [n1, , n2] = numbers
// console.log(n1);
// console.log(n2);

// default value
const [n1, n2, n3=10] = [12, 15, 20]  //[12, 15]
console.log(n1);
console.log(n2);
console.log(n3);
