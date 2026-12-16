import { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { createPost, getPost, updatePost } from "../api/posts";
import Button from "../components/Button";
import Card from "../components/Card";
import { Input, Textarea } from "../components/Fields";

function PostFormPage() {
  const { id } = useParams();
  const isEdit = id !== undefined;
  const navigate = useNavigate();
  const location = useLocation();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(isEdit);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isEdit) return;
    let ignore = false;
    getPost(id)
      .then((post) => {
        if (ignore) return;
        setTitle(post.title);
        setContent(post.content);
        setLoading(false);
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.message);
        setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id, isEdit]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError(null);
    try {
      const post = { title, content };
      const saved = isEdit
        ? await updatePost(id, post)
        : await createPost(post);
      navigate(`/posts/${saved.id}`, { state: location.state });
    } catch (err) {
      setError(err.message);
      setSending(false);
    }
  }

  if (loading) return <p>Đang tải...</p>;

  return (
    <Card as="form" className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900">
        {isEdit ? "Sửa bài viết" : "Viết bài mới"}
      </h1>
      <Input
        placeholder="Tiêu đề"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={200}
        required
      />
      <Textarea
        placeholder="Nội dung"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={12}
        required
      />
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <Button
        variant="primary"
        type="submit"
        disabled={sending}
        className="self-end"
      >
        {sending ? "Đang lưu..." : "Lưu bài"}
      </Button>
    </Card>
  );
}
export default PostFormPage;
