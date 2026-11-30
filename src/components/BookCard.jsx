import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  const { id, title, author, coverUrl, genre, publishedYear } = book;

  return (
    <Link to={`/books/${id}`} className="book-card" aria-label={`View details for ${title}`}>
      <div className="book-card__cover">
        {coverUrl ? (
          <img src={coverUrl} alt={`Cover of ${title}`} loading="lazy" />
        ) : (
          <div className="book-card__cover-placeholder" aria-hidden="true">
            {title?.[0] ?? '?'}
          </div>
        )}
      </div>
      <div className="book-card__body">
        <h2 className="book-card__title">{title}</h2>
        <p className="book-card__author">{author}</p>
        <div className="book-card__meta">
          {genre?.name && <span className="book-card__genre">{genre.name}</span>}
          {publishedYear && <span className="book-card__year">{publishedYear}</span>}
        </div>
      </div>
    </Link>
  );
}