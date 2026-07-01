import cart from "../data/cart.js";

function calculateTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

export default calculateTotal;