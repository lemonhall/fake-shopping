import { useEffect, useState } from "react";
import type { ProductRecord } from "../../lib/commerce-service";
import { client } from "../api-client";
import { ProductGrid } from "../components/ProductGrid";

export function CategoryPage({ slug }: { slug: string }) {
  const [products, setProducts] = useState<ProductRecord[]>([]);

  useEffect(() => {
    void client.products(`?category=${encodeURIComponent(slug)}`).then((data) => setProducts(data.items));
  }, [slug]);

  return (
    <>
      <h1 className="page-title">{slug.replaceAll("-", " ")}</h1>
      <ProductGrid products={products} />
    </>
  );
}
