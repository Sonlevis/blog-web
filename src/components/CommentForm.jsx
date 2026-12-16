import { useState } from "react";
import { createComment } from "../api/posts";
import Button from "./Button";
import Card from "./Card";
import { Input, Textarea } from "./Fields";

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
    <Card as="form" className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <Input
        placeholder="Tên của bạn"
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)}
        maxLength={100}
        required
      />
      <Textarea
        placeholder="Viết bình luận..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={1000}
        required
      />
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <Button
        variant="primary"
        type="submit"
        disabled={sending}
        className="self-end"
      >
        {sending ? "Đang gửi..." : "Gửi bình luận"}
      </Button>
    </Card>
  );
}
export default CommentForm;
