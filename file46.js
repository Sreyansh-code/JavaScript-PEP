



function getStudentInfo(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Student info")
        }, 2000);
    })
}



function getExamInfo(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Exam info resolved")
        }, 3000);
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
    const result = await Promise.all([
        getStudentInfo(),
        getAttendenceInfo(),
        getExamInfo()
    ])
    console.log(result);
    console.log("Program completed successfully");
    
}
main()