import type { ProductRecord } from "../../lib/commerce-service";
import { formatCny } from "../../domain/money";
import { navigate } from "../routes";

export function ProductGrid({ products }: { products: ProductRecord[] }) {
  return (
    <section className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <button onClick={() => navigate(`/product/${product.slug}`)}>
            <img src={product.imageUrl} alt="" />
            <strong>{product.title}</strong>
            <span>{formatCny(product.priceCents)}</span>
            <small>★ {product.rating} · {product.reviewCount} reviews</small>
          </button>
        </article>
      ))}
    </section>
  );
}
