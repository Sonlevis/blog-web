import { useEffect, useState } from "react";
import { Link, useParams, useLocation, useNavigate } from "react-router";
import { deleteComment, deletePost, getComments, getPost } from "../api/posts";
import { formatDate } from "../utils/formatDate";
import CommentForm from "../components/CommentForm";
import Button from "../components/Button";
import Card from "../components/Card";

function PostPage({ isAdmin }) {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const fromPage = location.state?.fromPage ?? 1;
  const fromKeyword = location.state?.fromKeyword ?? "";
  const listParams = new URLSearchParams({ page: fromPage });
  if (fromKeyword) listParams.set("keyword", fromKeyword);
  const listUrl = `/?${listParams}`;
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

  async function handleDeletePost() {
    if (!window.confirm("Xóa bài này? Bình luận của bài cũng bị xóa.")) return;
    try {
      await deletePost(id);
      navigate(listUrl);
    } catch (err) {
      window.alert(err.message);
    }
  }

  async function handleDeleteComment(commentId) {
    if (!window.confirm("Xóa bình lận này?")) return;
    try {
      await deleteComment(commentId);
      setResult((old) => ({
        ...old,
        comments: old.comments.filter((c) => c.id !== commentId),
      }));
    } catch (err) {
      window.alert(err.message);
    }
  }

  if (loading) return <p>Đang tải...</p>;
  if (error)
    return (
      <p className="text-sm text-rose-600">Không tải được bài viết: {error}</p>
    );

  return (
    <>
      <Link to={listUrl} className="mb-4 inline-block">
        ← Về danh sách
      </Link>

      <Card as="article">
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900">
          {post.title}
        </h1>
        <p className="mb-3 text-sm text-slate-500">
          {post.authorUsername} | {formatDate(post.createdAt)}
        </p>
        <p className="whitespace-pre-wrap leading-relaxed">{post.content}</p>
        {isAdmin && (
          <div className="mt-4 flex items-center justify-end gap-3 text-sm">
            <Link to={`/posts/${id}/edit`} state={location.state}>
              Sửa bài
            </Link>
            <Button variant="danger" onClick={handleDeletePost}>
              Xóa bài
            </Button>
          </div>
        )}
      </Card>

      <h2 className="mb-3 mt-8 text-xl font-semibold text-slate-900">
        Bình luận ({comments.length})
      </h2>
      <CommentForm key={id} postId={id} onCreated={handleCommentCreated} />
      {comments.length === 0 && <p>Chưa có bình luận nào.</p>}
      {comments.map((comment) => (
        <Card key={comment.id}>
          <p className="mb-3 text-sm text-slate-500">
            {comment.authorName} | {formatDate(comment.createdAt)}
          </p>
          <p className="whitespace-pre-wrap leading-relaxed">
            {comment.content}
          </p>
          {isAdmin && (
            <div className="mt-4 flex items-center gap-3 text-sm">
              <Button
                variant="danger"
                onClick={() => handleDeleteComment(comment.id)}
              >
                Xóa
              </Button>
            </div>
          )}
        </Card>
      ))}

      <Link to={listUrl} className="inline-block">
        ← Về danh sách
      </Link>
    </>
  );
}

export default PostPage;
