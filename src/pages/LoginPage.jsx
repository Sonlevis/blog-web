import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../api/auth";

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError(null);
    try {
      const auth = await login(username, password);
      onLogin(auth);
      navigate("/");
    } catch (err) {
      setError(err.message);
      setSending(false);
    }
  }

  return (
    <form className="post-card comment-form" onSubmit={handleSubmit}>
      <h1>Đăng nhập</h1>
      <input
        placeholder="Tên đăng nhập"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Mật khẩu"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={sending}>
        {sending ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
    </form>
  );
}
export default LoginPage;
