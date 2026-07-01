import addToCart from "./modules/addToCart.js";
import removeFromCart from "./modules/removeFromCart.js";
import listCart from "./modules/listCart.js";
import calculateTotal from "./modules/calculateTotal.js";

addToCart(1, 1);
addToCart(3, 2);
addToCart(4, 1);

console.log("--- Initial Cart ---");
listCart();
console.log(`Total: $${calculateTotal()}`);

removeFromCart(3);

console.log("\n--- Cart After Removal ---");
listCart();
console.log(`Total: $${calculateTotal()}`);