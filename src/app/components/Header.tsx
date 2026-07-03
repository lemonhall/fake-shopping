import type { User } from "../api-client";
import { navigate } from "../routes";

export function Header({ user }: { user: User | null }) {
  return (
    <header className="site-header">
      <button className="brand" onClick={() => navigate("/")}>Fake Shopping</button>
      <nav>
        <button onClick={() => navigate("/cart")}>购物车</button>
        <button onClick={() => navigate("/orders")}>订单</button>
        {user ? <span>{user.displayName}</span> : <button onClick={() => navigate("/login")}>登录</button>}
        {!user && <button onClick={() => navigate("/register")}>注册</button>}
      </nav>
    </header>
  );
}
