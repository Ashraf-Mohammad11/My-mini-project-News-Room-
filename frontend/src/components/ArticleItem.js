import { useState } from "react";

function ArticleItem({ article, onDelete, onEdit, onLike }) {
  const [isPopping, setIsPopping] = useState(false);

  const handleLikeClick = () => {
    setIsPopping(true);
    onLike(article.id);
    setTimeout(() => setIsPopping(false), 280);
  };

  return (
    <div className="article">
      <h2>{article.title}</h2>
      <p>{article.content}</p>
      {article.link && (
        <p>
          <a href={article.link} target="_blank" rel="noopener noreferrer">
            Read more
          </a>
        </p>
      )}

      <div className="article-actions">
        <button className="delete" onClick={() => onDelete(article.id)}>
          Delete
        </button>
        <button className="edit" onClick={() => onEdit(article)}>
          Edit
        </button>
        <button
          className={`like-button ${isPopping ? "pop" : ""}`}
          onClick={handleLikeClick}
          aria-label={`Like ${article.title}`}
        >
          <span className="like-icon" aria-hidden="true">
            ♥
          </span>
          <span className="like-count">{article.like ?? 0}</span>
        </button>
      </div>
    </div>
  );
}

export default ArticleItem;
