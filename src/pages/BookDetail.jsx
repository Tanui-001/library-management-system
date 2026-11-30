import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchBook } from '../api/books.js';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setBook(null);

    fetchBook(id)
      .then((data) => {
        if (!cancelled) setBook(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="detail detail--loading">
        <div className="skeleton skeleton--cover" />
        <div className="detail__info">
          <div className="skeleton skeleton--line skeleton--xl" />
          <div className="skeleton skeleton--line skeleton--sm" />
          <div className="skeleton skeleton--line skeleton--sm" />
          <div className="skeleton skeleton--line skeleton--md" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="detail detail--error">
        <p role="alert">{error}</p>
        <Link to="/" className="detail__back">← Back to catalog</Link>
      </main>
    );
  }

  if (!book) {
    return (
      <main className="detail detail--empty">
        <p>No book found.</p>
        <Link to="/" className="detail__back">← Back to catalog</Link>
      </main>
    );
  }

  return (
    <main className="detail">
      <Link to="/" className="detail__back">← Back to catalog</Link>
      <div className="detail__layout">
        <div className="detail__cover">
          {book.coverUrl ? (
            <img src={book.coverUrl} alt={`Cover of ${book.title}`} />
          ) : (
            <div className="detail__cover-placeholder">{book.title?.[0] ?? '?'}</div>
          )}
        </div>
        <div className="detail__info">
          <h1>{book.title}</h1>
          <p className="detail__author">by {book.author}</p>
          <dl className="detail__facts">
            {book.genre?.name && (
              <>
                <dt>Genre</dt>
                <dd>{book.genre.name}</dd>
              </>
            )}
            {book.publishedYear && (
              <>
                <dt>Published</dt>
                <dd>{book.publishedYear}</dd>
              </>
            )}
            {book.isbn && (
              <>
                <dt>ISBN</dt>
                <dd>{book.isbn}</dd>
              </>
            )}
            {typeof book.availableCopies === 'number' && (
              <>
                <dt>Availability</dt>
                <dd>
                  {book.availableCopies > 0
                    ? `${book.availableCopies} available`
                    : 'Currently unavailable'}
                </dd>
              </>
            )}
          </dl>
          {book.description && (
            <section className="detail__description">
              <h2>Description</h2>
              <p>{book.description}</p>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}