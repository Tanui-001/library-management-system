const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function fetchBooks({ genreId, search } = {}) {
  const params = new URLSearchParams();
  if (genreId) params.set('genreId', genreId);
  if (search) params.set('search', search);
  const qs = params.toString();
  const res = await fetch(`${API_URL}/books${qs ? `?${qs}` : ''}`);
  if (!res.ok) throw new Error(`Failed to load books (${res.status})`);
  return res.json();
}

export async function fetchBook(id) {
  const res = await fetch(`${API_URL}/books/${id}`);
  if (!res.ok) {
    if (res.status === 404) throw new Error('Book not found');
    throw new Error(`Failed to load book (${res.status})`);
  }
  return res.json();
}

export async function fetchGenres() {
  const res = await fetch(`${API_URL}/genres`);
  if (!res.ok) throw new Error(`Failed to load genres (${res.status})`);
  return res.json();
}