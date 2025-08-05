import React, { useState, FormEvent } from 'react';
import { ReadStatus, Book } from '../types/Book';

interface BookFormProps {
  onAdd: (newBook: Omit<Book, '_id'>) => Promise<void>;
}

const BookForm: React.FC<BookFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState<ReadStatus>('Não lido');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;
    await onAdd({ title, author, status });
    setTitle('');
    setAuthor('');
    setStatus('Não lido');
  };

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />
      <select
        value={status}
        onChange={e => setStatus(e.target.value as ReadStatus)}
      >
        <option>Não lido</option>
        <option>Lido</option>
      </select>
      <button type="submit">Adicionar</button>
    </form>
  );
};

export default BookForm;
