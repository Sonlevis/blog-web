import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../api/auth";
import Button from "../components/Button";
import Card from "../components/Card";
import { Input } from "../components/Fields";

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
    <Card as="form" className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900">
        Đăng nhập
      </h1>
      <Input
        placeholder="Tên đăng nhập"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <Input
        type="password"
        placeholder="Mật khẩu"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <Button variant="primary" type="submit" disabled={sending}>
        {sending ? "Đang đăng nhập..." : "Đăng nhập"}
      </Button>
    </Card>
  );
}
export default LoginPage;
