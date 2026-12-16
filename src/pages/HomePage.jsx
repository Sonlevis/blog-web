import { useEffect, useState } from "react";
import { getPosts } from "../api/posts";
import { formatDate } from "../utils/formatDate";
import { Link, useSearchParams } from "react-router";
import Button from "../components/Button";
import Card from "../components/Card";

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
  if (error)
    return (
      <p className="text-sm text-rose-600">Không tải được bài viết: {error}</p>
    );

  return (
    <>
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900">
        Bài viết mới nhất
      </h1>
      {data.content.length === 0 && <p>Chưa có bài viết nào.</p>}
      {data.content.map((post) => (
        <Card
          as="article"
          key={post.id}
          className="hover:-translate-y-1 hover:shadow-indigo-500/20"
        >
          <h2 className="mb-1 text-xl font-semibold">
            <Link
              to={`/posts/${post.id}`}
              state={{ fromPage: pageNumber }}
              className="text-slate-900 hover:text-indigo-600 hover:no-underline"
            >
              {post.title}
            </Link>
          </h2>
          <p className="mb-3 text-sm text-slate-500">
            {post.authorName} | {formatDate(post.createdAt)}
          </p>
          <p>{post.excerpt}</p>
        </Card>
      ))}
      <nav className="mt-8 flex items-center justify-center gap-4 text-sm text-slate-600">
        <Button
          onClick={() => setSearchParams({ page: pageNumber - 1 })}
          disabled={page === 0}
        >
          Trang trước
        </Button>
        <span>
          Trang {data.page + 1} / {Math.max(data.totalPages, 1)}
        </span>
        <Button
          onClick={() => setSearchParams({ page: pageNumber + 1 })}
          disabled={data.last}
        >
          Trang sau
        </Button>
      </nav>
    </>
  );
}
export default HomePage;
