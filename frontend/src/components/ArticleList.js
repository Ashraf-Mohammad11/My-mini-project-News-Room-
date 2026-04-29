import ArticleItem from "./ArticleItem";

function ArticleList({ articles, onDelete, onEdit, onLike }) {
  return (
    <div>
      {articles.map(article => (
        <ArticleItem
          key={article.id}
          article={article}
          onDelete={onDelete}
          onEdit={onEdit}
          onLike={onLike}
        />
      ))}
    </div>
  );
}

export default ArticleList;