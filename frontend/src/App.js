import "./App.css";
import { useEffect, useState } from "react";
import ArticleForm from "./components/ArticleForm";
import ArticleList from "./components/ArticleList";

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // FETCH ARTICLES
  useEffect(() => {
    fetch("http://localhost:5000/articles")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch articles");
        }
        return res.json();
      })
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("FETCH ERROR:", err);
        setError("Unable to load articles");
        setLoading(false);
      });
  }, []);

  // ADD ARTICLE
  const handleAdd = (newArticle) => {
    fetch("http://localhost:5000/articles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newArticle),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to add");
        return res.json();
      })
      .then((data) => {
        setArticles((prev) => [...prev, data]);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  // DELETE ARTICLE
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/articles/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Delete failed");
        setArticles((prev) => prev.filter((a) => a.id !== id));
      })
      .catch((err) => {
        console.error(err);
      });
  };

  // EDIT ARTICLE
  const handleEdit = (article) => {
    const newTitle = prompt("Enter new title", article.title);
    const newContent = prompt("Enter new content", article.content);

    if (!newTitle || !newContent) return;

    fetch(`http://localhost:5000/articles/${article.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: newTitle,
        content: newContent,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Update failed");
        return res.json();
      })
      .then((updated) => {
        setArticles((prev) =>
          prev.map((a) => (a.id === updated.id ? updated : a))
        );
      })
      .catch((err) => {
        console.error(err);
      });
      
  };
  const handleLike = (id) => {
  fetch(`http://localhost:5000/articles/${id}/like`, {
    method: "PUT",
  })
    .then(res => res.json())
    .then(updated => {
      setArticles(prev =>
        prev.map(a => (a.id === updated.id ? updated : a))
      );
    })
    .catch(err => console.error(err));
};

  // UI STATES
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container">
      <h1>Newsroom CMS</h1>

      <ArticleForm onAdd={handleAdd} />

      <hr />

      {articles.length === 0 ? (
        <p>No articles found</p>
      ) : (
        <ArticleList
          articles={articles}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onLike={handleLike}
        />
      )}
    </div>
  );
}

export default App;