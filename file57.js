// const employees = ["john", "Cathy", "Mike"]
// for(let e of employees){
//     console.log(e);
// }

const students = {
    name: "John",
    age: 21
}
for(let s of Object.keys(students)){
    console.log(s);
    console.log(students[s]);
}