import { useState } from "react";
import { createComment } from "../api/posts";

function CommentForm({ postId, onCreated }) {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError(null);
    try {
      const comment = await createComment(postId, { authorName, content });
      onCreated(comment);
      setContent("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="post-card comment-form" onSubmit={handleSubmit}>
      <input
        placeholder="Tên của bạn"
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)}
        maxLength={100}
        required
      />
      <textarea
        placeholder="Viết bình luận..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={1000}
        required
      />
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={sending}>
        {sending ? "Đang gửi..." : "Gửi bình luận"}
      </button>
    </form>
  );
}
export default CommentForm;
