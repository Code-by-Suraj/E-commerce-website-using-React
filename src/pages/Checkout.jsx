import { Link } from "react-router-dom";
import { useState } from "react";
import { useStore } from "../Store";

export default function Checkout() {
  const { cart, total, clearCart, user } = useStore();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [isOrdered, setIsOrdered] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const isValidPhone = /^\d{10}$/.test(phone);
    if (cart.length === 0 || !name || !email || !isValidPhone || !address) {
      setError("Enter all details and a valid 10 digit phone number.");
      return;
    }

    setIsOrdered(true);
    clearCart();
  }

  if (isOrdered) {
    return (
      <section className="wrap">
        <h1>Order placed successfully!</h1>
        <p>Thank you {name}. Your order has been confirmed.</p>
        <Link to="/products">Continue shopping</Link>
      </section>
    );
  }

  return (
    <section className="wrap auth">
      <form onSubmit={handleSubmit}>
        <h1>Checkout</h1>

        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Phone (10 digits)</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} />

        <label>Delivery Address</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>

        {error && <p className="error">{error}</p>}

        <button>Place Order</button>
      </form>
    </section>
  );
}
