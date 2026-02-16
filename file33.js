// const student = {
//     name: "John",
//     age: 21,
//     // city: "Jalandhar"    
// }


// const {name, age} = student  
// console.log(name);
// console.log(age);


// const {n1, n2} = student  
// console.log(n1);
// console.log(n2);                         // this would show undefined we can only use name and age and not n1 and n2 

// const {name: name} = student
// console.log(name);

// const {name: username} = student
// console.log(username);

// const {city= "Amritsar"} = student
// console.log(city);





const student = {
    name: "John",
    age: 21,
    marks: {
        maths: 60,
        science: 90
    }    
}
const {marks} = student
console.log(marks);
const {marks: {maths}} = student
console.log(maths);