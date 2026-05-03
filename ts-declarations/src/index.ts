// Импорт функции получения постов
import { getPosts } from './Posts';
// Импорт функции приветствия из legacy-модуля
import { greet } from './LegacyModule';
// Импорт lodash для обработки данных
import _ from 'lodash';

async function main() {
  // Вывод приветствия
  console.log(greet('TypeScript'));

  // Получение постов через API
  const posts = await getPosts();
  console.log('Posts:', posts);

  // _.capitalize — первая буква заглавная, остальные строчные
  const firstPostTitle = _.capitalize(posts[0].title);
  console.log('First post title:', firstPostTitle);
}


main();