import { useEffect, useState } from 'react';
import { fetchGenres } from '../api/books.js';

export default function GenreFilter({ value, onChange }) {
  const [genres, setGenres] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchGenres()
      .then((data) => {
        if (!cancelled) setGenres(Array.isArray(data) ? data : data.genres ?? []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="genre-filter">
      <label htmlFor="genre-select" className="genre-filter__label">
        Genre
      </label>
      <select
        id="genre-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={!!error}
        className="genre-filter__select"
      >
        <option value="">All genres</option>
        {genres.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>
      {error && <span className="genre-filter__error">Could not load genres.</span>}
    </div>
  );
}