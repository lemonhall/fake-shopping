import { useEffect, useState } from "react";
import type { ProductRecord } from "../../lib/commerce-service";
import { formatCny } from "../../domain/money";
import { client } from "../api-client";
import { navigate } from "../routes";

export function ProductPage({ slug }: { slug: string }) {
  const [product, setProduct] = useState<ProductRecord | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    void client.product(slug).then(setProduct);
  }, [slug]);

  if (!product) return <p>Loading product...</p>;

  async function add() {
    try {
      await client.addCart(product!.id, 1);
      setMessage("已加入购物车");
    } catch {
      navigate("/login");
    }
  }

  return (
    <section className="product-detail">
      <img src={product.imageUrl} alt="" />
      <div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <strong className="price">{formatCny(product.priceCents)}</strong>
        <p>★ {product.rating} · {product.reviewCount} reviews · 库存 {product.stock}</p>
        <button onClick={add}>加入购物车</button>
        {message && <p>{message}</p>}
      </div>
    </section>
  );
}
