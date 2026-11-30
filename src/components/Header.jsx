import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../Store";

export default function Header() {
  const { cart, user, logout } = useStore();
  const navigate = useNavigate();

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header>
      <Link className="logo" to="/">
        Everyday Store
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </nav>

      {user ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <Link className="pill" to="/login">
          Login
        </Link>
      )}
    </header>
  );
}
