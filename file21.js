const products = [
    {_id: 1 ,name: "S25 Ultra", description: "Samsung", price: 10000, category: "Mobile"},
    {_id: 2 ,name: "Pavilion", description: "HP", price: 100000, category: "Laptop"},
    {_id: 3 ,name: "Nirvana", description: "Boat", price: 1000, category: "Speaker"},
    {_id: 4 ,name: "Iphone 17", description: "Apple", price: 11000, category: "Mobile"},
    {_id: 5 ,name: "Omen", description: "HP", price: 200000, category: "Laptop"},
    {_id: 6 ,name: "Tuf", description: "Asus", price: 90000, category: "Laptop"},
]

let category = "ProductId"
let text = 1

const resultArray = products.find((product) => product._id === text)
console.log(resultArray);