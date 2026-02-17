// function makePayment(f){
//     setTimeout(() => {
//         console.log("Payment has been processed")
//         f()
//     }, 5000)
// }

// function sendConfirmation(){
//     console.log("Order has been placed successfully");
    
// }
// makePayment(sendConfirmation)                       // callback hell




function makePayment(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        console.log("Payment has been received")
        resolve()
        }, 5000)
    })
}

function sendConfirmation(){
    console.log("Order has been placed successfully");
    
}

makePayment()
    .then(() => sendConfirmation())
    .catch((err) => console.log(err))