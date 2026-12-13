import { useEffect, useState } from "react";
import { getPosts } from "../api/posts";
import { formatDate } from "../utils/formatDate";
import { Link, useSearchParams } from "react-router";

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageNumber = Math.max(Number(searchParams.get("page")) || 1, 1);
  const page = pageNumber - 1;
  const [result, setResult] = useState({ page: null, data: null, error: null });

  useEffect(() => {
    let ignore = false;
    getPosts(page)
      .then((data) => {
        if (!ignore) setResult({ page, data, error: null });
      })
      .catch((err) => {
        if (!ignore) setResult({ page: page, data: null, error: err.message });
      });
    return () => {
      ignore = true;
    };
  }, [page]);

  const loading = result.page !== page;
  const { data, error } = result;

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p className="error">Không tải được bài viết: {error}</p>;

  return (
    <>
      <h1>Bài viết mới nhất</h1>
      {data.content.length === 0 && <p>Chưa có bài viết nào.</p>}
      {data.content.map((post) => (
        <article key={post.id} className="post-card">
          <h2>
            <Link to={`/posts/${post.id}`} state={{ fromPage: pageNumber }}>
              {post.title}
            </Link>
          </h2>
          <p className="meta">
            {post.authorName} | {formatDate(post.createdAt)}
          </p>
          <p>{post.excerpt}</p>
        </article>
      ))}

      <nav className="pagination">
        <button
          onClick={() => setSearchParams({ page: pageNumber - 1 })}
          disabled={page === 0}
        >
          Trang trước
        </button>
        <span>
          Trang {data.page + 1} / {Math.max(data.totalPages, 1)}
        </span>
        <button
          onClick={() => setSearchParams({ page: pageNumber + 1 })}
          disabled={data.last}
        >
          Trang sau
        </button>
      </nav>
    </>
  );
}
export default HomePage;
