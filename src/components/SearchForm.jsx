import { useState } from "react";
import Button from "./Button";
import { Input } from "./Fields";

function SearchForm({ keyword, onSearch }) {
  const [text, setText] = useState(keyword);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(text.trim());
  }
  return (
    <form className="mb-5 flex gap-2" onSubmit={handleSubmit}>
      <Input
        placeholder="Tìm theo tiêu đề..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button variant="primary" type="submit" className="shrink-0">
        Tìm
      </Button>
    </form>
  );
}
export default SearchForm;
