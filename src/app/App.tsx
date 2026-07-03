import "./styles.css";
import { useEffect, useState } from "react";
import { client, type User } from "./api-client";
import { Header } from "./components/Header";
import { CartPage } from "./pages/CartPage";
import { CategoryPage } from "./pages/CategoryPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { OrderDetailPage } from "./pages/OrderDetailPage";
import { OrdersPage } from "./pages/OrdersPage";
import { ProductPage } from "./pages/ProductPage";
import { RegisterPage } from "./pages/RegisterPage";
import { matchRoute } from "./routes";

export function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [user, setUser] = useState<User | null>(null);
  const route = matchRoute(path);

  useEffect(() => {
    const listener = () => setPath(window.location.pathname);
    window.addEventListener("popstate", listener);
    void client.me().then(setUser).catch(() => setUser(null));
    return () => window.removeEventListener("popstate", listener);
  }, []);

  const page =
    route.name === "category" ? <CategoryPage slug={route.params.slug} /> :
    route.name === "product" ? <ProductPage slug={route.params.slug} /> :
    route.name === "cart" ? <CartPage /> :
    route.name === "login" ? <LoginPage onUser={setUser} /> :
    route.name === "register" ? <RegisterPage onUser={setUser} /> :
    route.name === "checkout" ? <CheckoutPage /> :
    route.name === "orders" ? <OrdersPage /> :
    route.name === "orderDetail" ? <OrderDetailPage orderId={route.params.orderId} /> :
    <HomePage />;

  return (
    <>
      <Header user={user} />
      <main className="app-shell">{page}</main>
    </>
  );
}
