import { API_URL } from './config';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch (e) {
    throw new Error('Não foi possível conectar à API. Verifique a URL e a rede.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Erro na requisição');
  return data;
}

export const listBooks = () => request('/books');
export const createBook = (book) => request('/books', { method: 'POST', body: JSON.stringify(book) });
export const updateBook = (id, book) => request(`/books/${id}`, { method: 'PUT', body: JSON.stringify(book) });
export const deleteBook = (id) => request(`/books/${id}`, { method: 'DELETE' });
