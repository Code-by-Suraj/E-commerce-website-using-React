import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../Store";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, total } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <section className="wrap">
        <h1>Your cart is empty</h1>
        <Link to="/products">Shop products</Link>
      </section>
    );
  }

  return (
    <section className="wrap">
      <h1>Shopping Cart</h1>

      <div className="cart-layout">
        <div>
          {cart.map((item) => (
            <div className="cartrow" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <b>₹{item.price.toLocaleString("en-IN")}</b>
                <p>
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>{" "}
                  {item.qty}{" "}
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>{" "}
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </p>
              </div>
            </div>
          ))}
        </div>

        <aside>
          <h2>Order Summary</h2>
          <p>
            Total: <b>₹{total.toLocaleString("en-IN")}</b>
          </p>
          <button onClick={() => navigate("/checkout")}>Checkout</button>
        </aside>
      </div>
    </section>
  );
}
