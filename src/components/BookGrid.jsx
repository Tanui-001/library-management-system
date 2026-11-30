import { useEffect, useMemo, useState } from 'react';
import { fetchBooks } from '../api/books.js';
import BookCard from './BookCard.jsx';
import SkeletonCard from './SkeletonCard.jsx';

export default function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('title');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchBooks({ genreId, search })
      .then((data) => {
        if (!cancelled) setBooks(Array.isArray(data) ? data : data.books ?? []);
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
  }, [genreId, search]);

  const sorted = useMemo(() => {
    const copy = [...books];
    copy.sort((a, b) => {
      if (sortBy === 'author') {
        const aAuth = (a.author ?? '').localeCompare(b.author ?? '');
        if (aAuth !== 0) return aAuth;
      }
      return (a.title ?? '').localeCompare(b.title ?? '');
    });
    return copy;
  }, [books, sortBy]);

  if (loading) {
    return (
      <div className="book-grid-container">
        <div className="book-grid" aria-busy="true" aria-label="Loading books">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state state--error" role="alert">
        <p>Unable to load books: {error}</p>
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div className="state state--empty">
        <p>No books found. Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="book-grid-container">
      <div className="book-grid__toolbar">
        <span className="book-grid__count">{sorted.length} book{sorted.length === 1 ? '' : 's'}</span>
        <label className="book-grid__sort">
          Sort by
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="title">Title</option>
            <option value="author">Author</option>
          </select>
        </label>
      </div>
      <div className="book-grid">
        {sorted.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}