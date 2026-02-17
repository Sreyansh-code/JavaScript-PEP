

function f1(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        console.log("This is F1 functiom")
        resolve()
        }, 5000)
    })
}

function f2(){
    console.log("This is F2 functiom");
    
}

// f1()
//     .then(() => f2())
//     .catch((err) => console.log(err))


async function main(){
    await f1()
    f2()
}
main()

