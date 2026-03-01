import { useStore } from "../context/StoreContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, cartTotal } = useStore();

  if (cart.length === 0) {
    return (
      <div className="container">
        <h1>Your Cart 🛒</h1>
        <p>Your cart is empty</p>
        <Link to="/">
          <button>Continue Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Your Cart 🛒</h1>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p>{item.price} SAR × {item.quantity}</p>
              <p className="item-total">{item.price * item.quantity} SAR</p>
            </div>
            <button onClick={() => removeFromCart(item.id)} className="remove-btn">
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h2>Total: {cartTotal} SAR</h2>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
}

export default Cart;
