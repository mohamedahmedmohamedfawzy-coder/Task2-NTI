import cart from "../data/cart.js";

function listCart() {
  if (cart.length === 0) {
    console.log("The cart is empty.");
    return;
  }
  cart.forEach(item => {
    console.log(`${item.name} - $${item.price} x ${item.quantity}`);
  });
}

export default listCart;