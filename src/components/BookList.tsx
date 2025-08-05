import React from 'react';
import { Book } from '../types/Book';
import BookItem from './BookItem';

interface BookListProps {
  books: Book[];
  onDelete: (id: string) => Promise<void>;
  onToggleStatus?: (id: string, newStatus: Book['status']) => Promise<void>;
}

const BookList: React.FC<BookListProps> = ({ books, onDelete, onToggleStatus }) => {
  return (
    <ul className="book-list">
      {books.map(book => (
        <BookItem
          key={book._id}
          book={book}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </ul>
  );
};

export default BookList;
