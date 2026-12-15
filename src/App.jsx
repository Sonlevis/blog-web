import { Link, Route, Routes, Navigate } from "react-router";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";
import { useState } from "react";
import { clearAuth, getAuth, saveAuth } from "./auth/authStorage";
import LoginPage from "./pages/LoginPage";
import PostFormPage from "./pages/PostFormPage";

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

  const isAdmin = auth?.role === "ADMIN";

  return (
    <div className="container">
      <header className="site-header">
        <Link to="/">Blog Của Tôi</Link>
        <nav className="user-menu">
          {auth ? (
            <>
              <span>Xin chào, {auth.username}</span>
              {isAdmin && <Link to="/posts/new">Viết bài</Link>}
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
          <Route path="/posts/:id" element={<PostPage isAdmin={isAdmin} />} />
          <Route
            path="/posts/new"
            element={
              isAdmin ? <PostFormPage key="new" /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/posts/:id/edit"
            element={
              isAdmin ? <PostFormPage key="edit" /> : <Navigate to="/login" />
            }
          />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="*" element={<p>Không tìm thấy trang.</p>} />
        </Routes>
      </main>
    </div>
  );
}
export default App;
