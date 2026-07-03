import { useState } from "react";
import { client, type User } from "../api-client";
import { navigate } from "../routes";

export function LoginPage({ onUser }: { onUser: (user: User) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit() {
    try {
      const user = await client.login({ email, password });
      onUser(user);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "登录失败");
    }
  }

  return (
    <section className="form-panel">
      <h1>登录</h1>
      <label>邮箱<input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label>密码<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      <button onClick={submit}>登录</button>
      {error && <p className="error">{error}</p>}
    </section>
  );
}
