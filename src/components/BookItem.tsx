import React from 'react';
import { Book, ReadStatus } from '../types/Book';

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => Promise<void>;
  onToggleStatus?: (id: string, newStatus: ReadStatus) => Promise<void>;
}

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggleStatus }) => {
  return (
    <li className="book-item">
      <div>
        <strong>{book.title}</strong> — {book.author}
      </div>
      <div>
        <span>{book.status}</span>
        {onToggleStatus && (
          <button
            onClick={() =>
              onToggleStatus(
                book._id,
                book.status === 'Lido' ? 'Não lido' : 'Lido'
              )
            }
          >
            {book.status === 'Lido' ? 'Marcar como não lido' : 'Marcar como lido'}
          </button>
        )}
        <button onClick={() => onDelete(book._id)}>Remover</button>
      </div>
    </li>
  );
};

export default BookItem;
