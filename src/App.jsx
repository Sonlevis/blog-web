import { Link, Route, Routes, Navigate } from "react-router";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";
import { useState } from "react";
import { clearAuth, getAuth, saveAuth } from "./auth/authStorage";
import LoginPage from "./pages/LoginPage";
import PostFormPage from "./pages/PostFormPage";
import Button from "./components/Button";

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
    <div className="mx-auto max-w-3xl px-4 pb-16">
      <header
        className="sticky top-4 z-10 my-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl 
      border border-white/70 bg-white/60 px-5 py-3 shadow-lg shadow-indigo-500/10 backdrop-blur-xl"
      >
        <Link
          to="/"
          className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-2xl 
        font-bold text-transparent hover:no-underline"
        >
          Blog Của Tôi
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          {auth ? (
            <>
              <span>Xin chào, {auth.username}</span>
              {isAdmin && (
                <Link
                  to="/posts/new"
                  className="rounded-xl bg-indigo-50 px-3 py-1.5 font-medium hover:bg-indigo-100 hover:no-underline"
                >
                  Viết bài
                </Link>
              )}
              <Button onClick={handleLogout}>Đăng xuất</Button>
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
