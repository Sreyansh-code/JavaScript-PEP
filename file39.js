// Hoisting 
// console.log(name);
// var name = "John"

// var name
// console.log(name);
// name = "John"



// Hoisting with let and conse
// console.log(name);
// let name = "John"

// let name
// console.log(name);
// name = "John"


// functions are fully hoisted
// greet()
// function greet(){
//     console.log("hello World"); 
// }


const greet = () => {
    console.log("Hello World");
}
greet()