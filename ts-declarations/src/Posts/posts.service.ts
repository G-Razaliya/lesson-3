import axios from 'axios';
import { IPost } from './posts.interface';

// Функция получает посты с тестового API
// Возвращает промис с массивом постов
export async function getPosts(): Promise<IPost[]> {
  // Дженерик <IPost[]> типизирует ответ от сервера
  const response = await axios.get<IPost[]>('https://jsonplaceholder.typicode.com/posts');
  return response.data;
}