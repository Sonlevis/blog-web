import { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "react-router";
import { getComments, getPost } from "../api/posts";
import { formatDate } from "../utils/formatDate";
import CommentForm from "../components/CommentForm";

function PostPage() {
  const { id } = useParams();
  const location = useLocation();
  const fromPage = location.state?.fromPage ?? 1;
  const [result, setResult] = useState({
    id: null,
    post: null,
    comments: [],
    error: null,
  });

  useEffect(() => {
    let ignore = false;
    Promise.all([getPost(id), getComments(id)])
      .then(([post, comments]) => {
        if (!ignore) setResult({ id, post, comments, error: null });
      })
      .catch((err) => {
        if (!ignore)
          setResult({ id, post: null, comments: [], error: err.message });
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  const loading = result.id !== id;
  const { post, comments, error } = result;

  function handleCommentCreated(comment) {
    setResult((old) => ({ ...old, comments: [comment, ...old.comments] }));
  }

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p className="error">Không tải được bài viết: {error}</p>;

  return (
    <>
      <Link to={`/?page=${fromPage}`}>← Về danh sách</Link>

      <article className="post-card">
        <h1>{post.title}</h1>
        <p className="meta">
          {post.authorUsername} | {formatDate(post.createdAt)}
        </p>
        <p className="post-content">{post.content}</p>
      </article>

      <h2>Bình luận ({comments.length})</h2>
      <CommentForm key={id} postId={id} onCreated={handleCommentCreated} />
      {comments.length === 0 && <p>Chưa có bình luận nào.</p>}
      {comments.map((comment) => (
        <div key={comment.id} className="post-card">
          <p className="meta">
            {comment.authorName} | {formatDate(comment.createdAt)}
          </p>
          <p className="post-content">{comment.content}</p>
        </div>
      ))}

      <Link to={`/?page=${fromPage}`}>← Về danh sách</Link>
    </>
  );
}

export default PostPage;
