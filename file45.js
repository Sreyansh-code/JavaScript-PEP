// getStudentInfo should return object name, email and age 


// function getStudentInfo(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const userObj = {
//                 name: "Shrey",
//                 email: "shrey@gmail.com",
//                 age: 21
//             }
//             resolve(userObj)
//         }, 3000);
//     })
// }


// async function main(){
//     const result = await getStudentInfo()
//     console.log(result);
//     console.log("Program completed successfully");
    
// }
// main()





function getStudentInfo(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const userObj = {
                name: "Shrey",
                email: "shrey@gmail.com",
                age: 21
            }
            resolve(userObj)
        }, 3000);
    })
}

function displayInfo({name}){                    // here name has been destructured as I wanted only name to get printed I could've passed email and age too 
    console.log(name)
}

// function displayInfo(userObj){                // here I can pass the whole obj here no need of destructuring
//     console.log(userObj.name)
// }


function getExamInfo(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Exam info resolved")
        }, 2000);
    })
}

function getAttendenceInfo(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Attendence info resolved")
        }, 1000);
    })
}


async function main(){
    // const result = await getStudentInfo()
    const result = await Promise.all([
        getStudentInfo(),
        getAttendenceInfo(),
        getExamInfo()
    ])
    displayInfo(result);
    console.log("Program completed successfully");
    
}
main()