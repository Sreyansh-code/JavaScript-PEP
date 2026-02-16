import header from "./Header.js"
import footer from "./Footer.js"
import { getProducts } from "./products.js"

header()
let products = getProducts()
console.table(products);
footer()