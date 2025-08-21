// Example: /app/products/page.jsx
import Link from "next/link";
import products from "../../data/products.json";

export default function ProductsPage() {
  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            <p>{p.price}$</p>
            <Link href={`/products/${p.id}`}>Details</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
