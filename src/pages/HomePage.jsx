import { useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import GenreFilter from '../components/GenreFilter.jsx';
import BookGrid from '../components/BookGrid.jsx';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');

  return (
    <main className="home">
      <header className="home__header">
        <h1>Library Catalog</h1>
        <p className="home__subtitle">Browse and discover books in our collection.</p>
      </header>

      <section className="home__controls">
        <SearchBar onSearch={setSearch} placeholder="Search by title or author…" />
        <GenreFilter value={genreId} onChange={setGenreId} />
      </section>

      <BookGrid genreId={genreId} search={search} />
    </main>
  );
}