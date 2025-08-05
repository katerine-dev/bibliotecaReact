import React, { useEffect, useState } from 'react';
import { Book } from './types/Book';
import { getBooks, addBook, deleteBook, updateBookStatus } from './api/bookService';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  const loadBooks = async () => {
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (err) {
      console.error("Carregamento não funcionou")
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleAdd = async (newBook: Omit<Book, '_id'>) => {
    const created = await addBook(newBook);
    setBooks(prev => [...prev, created]);
  };

  const handleDelete = async (id: string) => {
    await deleteBook(id);
    setBooks(prev => prev.filter(b => b._id !== id));
  };

  const handleToggleStatus = async (id: string, status: Book['status']) => {
    // opcional: atualizar também no servidor
    await updateBookStatus(id, status);
    setBooks(prev =>
      prev.map(b => (b._id === id ? { ...b, status } : b))
    );
  };

  return (
    <div className="app-container">
      <h1>Catálogo de Livros</h1>
      <BookForm onAdd={handleAdd} />
      <BookList
        books={books}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
};

export default App;
