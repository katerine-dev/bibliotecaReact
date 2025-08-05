import axios from 'axios';
import { Book, ReadStatus } from '../types/Book';

const API_URL = 'https://crudcrud.com/api/ec733bb00aad46db9a52a7f042f1cbb9/livros';

export const getBooks = async (): Promise<Book[]> => {
  try {
    const res = await axios.get<Book[]>(API_URL);
    return res.data;
  } catch (error) {
    console.error('Erro ao buscar livros:', error);
    throw error;
  }
};

export const addBook = async (
  book: Omit<Book, '_id'>
): Promise<Book> => {
  try {
    const res = await axios.post<Book>(API_URL, book);
    return res.data;
  } catch (error) {
    console.error('Erro ao adicionar livro:', error);
    throw error;
  }
};

export const deleteBook = async (id: string): Promise<void> => {
  try {
    await axios.delete(`${API_URL}/${id}`);
  } catch (error) {
    console.error('Erro ao remover livro:', error);
    throw error;
  }
};

export const updateBookStatus = async (
  id: string,
  status: ReadStatus
): Promise<Book> => {
  try {
    const res = await axios.put<Book>(`${API_URL}/${id}`, { status });
    return res.data;
  } catch (error) {
    console.error('Erro ao atualizar status:', error);
    throw error;
  }
};
