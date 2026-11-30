import { useEffect, useRef, useState } from 'react';

export default function SearchBar({ onSearch, placeholder = 'Search…', delay = 300 }) {
  const [value, setValue] = useState('');
  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchRef.current(value);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <div className="search-bar">
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="Search books"
        className="search-bar__input"
      />
      {value && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={() => setValue('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}