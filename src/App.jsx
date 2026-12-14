import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";
import { useState } from "react";
import { clearAuth, getAuth, saveAuth } from "./auth/authStorage";
import LoginPage from "./pages/LoginPage";

function App() {
  const [auth, setAuth] = useState(getAuth);
  function handleLogin(newAuth) {
    saveAuth(newAuth);
    setAuth(newAuth);
  }

  function handleLogout() {
    clearAuth();
    setAuth(null);
  }
  return (
    <div className="container">
      <header className="site-header">
        <Link to="/">Blog Của Tôi</Link>
        <nav className="user-menu">
          {auth ? (
            <>
              <span>Xin chào, {auth.username}</span>
              <button onClick={handleLogout}>Đăng xuất</button>
            </>
          ) : (
            <Link to={"/login"}>Đăng nhập</Link>
          )}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts/:id" element={<PostPage />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="*" element={<p>Không tìm thấy trang.</p>} />
        </Routes>
      </main>
    </div>
  );
}
export default App;
