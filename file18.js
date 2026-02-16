// const products = ["product1", "product2", "product3"]

const products = [
    {_id: 1 ,name: "Mobile", description: "Samsung", price: 10000},
    {_id: 2 ,name: "Laptop", description: "HP", price: 100000},
    {_id: 3 ,name: "Speaker", description: "Boat", price: 1000}
]

let cart = []

// products.forEach((product) => console.log(product))

products.forEach((product) => {
    // product.quantity = 1
    // product.total = product.price * product.quantity
    // cart.push(product)
    // cart = [...cart, product]
    const obj = {
        ...product,
        quantity: 1,
        total: product.price * product.quantity
    }
    cart = [...cart, obj]
})

console.log(cart);
