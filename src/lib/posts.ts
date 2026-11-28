import { getCollection } from 'astro:content';

// Posts del más nuevo al más viejo.
export async function postsOrdenados() {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.number - a.data.number);
}
