import { useState } from "react";
import products from "../data";
import Card from "../components/Card";

export default function Listing() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="wrap">
      <h1>All Products</h1>

      <div className="filters">
        <input
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="grid">
        {filteredProducts.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && <p>No products found.</p>}
    </section>
  );
}
