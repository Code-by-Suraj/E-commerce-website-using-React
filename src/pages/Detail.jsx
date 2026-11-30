import { useParams } from "react-router-dom";
import products from "../data";
import { useStore } from "../Store";

export default function Detail() {
  const { id } = useParams();
  const { addToCart } = useStore();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <section className="wrap">Product not found</section>;
  }

  return (
    <section className="wrap detail">
      <img src={product.image} alt={product.name} />
      <div>
        <small>{product.category}</small>
        <h1>{product.name}</h1>
        <h2>₹{product.price.toLocaleString("en-IN")}</h2>
        <p>{product.description}</p>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </section>
  );
}
