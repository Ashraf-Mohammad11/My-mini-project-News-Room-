import { useState } from "react";

function ArticleForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  // const [link, setLink] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // 🔥 prevents auto submit

    if (!title.trim() || !content.trim()) {
  alert("Fill all fields");
  return;
}

onAdd({ title, content});

    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Enter content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button type="submit">Add Article</button>
    </form>
  );
}

export default ArticleForm;