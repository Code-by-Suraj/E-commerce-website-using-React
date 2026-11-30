import { Link } from "react-router-dom";
import products from "../data";
import Card from "../components/Card";

export default function Home() {
  const popularProducts = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div>
          <small>WELCOME TO EVERYDAY STORE</small>
          <h1>
            Useful products.
            <br />
            <em>Everyday prices.</em>
          </h1>
          <p>
            Find something helpful for your home, college and daily routine.
          </p>
          <Link className="pill" to="/products">
            Shop Now
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900"
          alt="Everyday Store"
        />
      </section>

      <section className="wrap">
        <h2>Popular Products</h2>
        <div className="grid">
          {popularProducts.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
        <p>
          <Link to="/products">View all products →</Link>
        </p>
      </section>
    </>
  );
}
