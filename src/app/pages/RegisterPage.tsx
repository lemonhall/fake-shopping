import { useState } from "react";
import { client, type User } from "../api-client";
import { navigate } from "../routes";

export function RegisterPage({ onUser }: { onUser: (user: User) => void }) {
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");

  async function submit() {
    const user = await client.register({ email, displayName, password });
    await client.login({ email, password });
    onUser(user);
    navigate("/");
  }

  return (
    <section className="form-panel">
      <h1>注册</h1>
      <label>邮箱<input value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label>昵称<input value={displayName} onChange={(event) => setDisplayName(event.target.value)} /></label>
      <label>密码<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      <button onClick={submit}>创建账号</button>
    </section>
  );
}
