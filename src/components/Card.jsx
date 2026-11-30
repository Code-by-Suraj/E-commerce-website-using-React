import { Link } from "react-router-dom";
import { useStore } from "../Store";

export default function Card({ product }) {
  const { addToCart } = useStore();

  return (
    <article className="card">
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>
      <div>
        <small>{product.category}</small>
        <h3>{product.name}</h3>
        <b>₹{product.price.toLocaleString("en-IN")}</b>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </article>
  );
}
