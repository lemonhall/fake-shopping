import { useEffect, useState } from "react";
import type { ProductRecord } from "../../lib/commerce-service";
import { client, type Category } from "../api-client";
import { ProductGrid } from "../components/ProductGrid";
import { navigate } from "../routes";

export function HomePage() {
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    void client.products().then((data) => setProducts(data.items));
    void client.categories().then((data) => setCategories(data.items));
  }, []);

  async function search() {
    const data = await client.products(`?q=${encodeURIComponent(query)}`);
    setProducts(data.items);
  }

  return (
    <>
      <section className="hero-band">
        <div>
          <h1>Everything store, nothing real.</h1>
          <p>全品类 fake 电商，流程认真，商品随缘。</p>
        </div>
        <div className="search-row">
          <input aria-label="搜索商品" role="searchbox" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="耳机、咖啡、书..." />
          <button onClick={search}>搜索</button>
        </div>
      </section>
      <section className="category-row">
        {categories.map((category) => (
          <button key={category.id} onClick={() => navigate(`/category/${category.slug}`)}>{category.name}</button>
        ))}
      </section>
      <ProductGrid products={products} />
    </>
  );
}
