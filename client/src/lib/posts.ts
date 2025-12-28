import fm from 'front-matter';

export interface Post {
  slug: string;
  title: string;
  date: string;
  image: string;
  tags: string[];
  excerpt?: string;
  category?: string;
  content: string;
}

interface PostAttributes {
  title: string;
  date: string;
  image: string;
  tags?: string[];
  excerpt?: string;
  category?: string;
}

export async function getAllPosts(): Promise<Post[]> {
  const modules = import.meta.glob('../content/posts/*.md', { query: '?raw', import: 'default' });
  const posts: Post[] = [];

  for (const path in modules) {
    try {
      const rawContent = await modules[path]() as string;
      const parsed = fm<PostAttributes>(rawContent);
      const slug = path.split('/').pop()?.replace('.md', '') || '';

      posts.push({
        slug,
        title: parsed.attributes.title,
        date: parsed.attributes.date,
        image: parsed.attributes.image,
        tags: parsed.attributes.tags || [],
        excerpt: parsed.attributes.excerpt,
        category: parsed.attributes.category,
        content: parsed.body,
      });
    } catch (error) {
      console.error(`Error loading post from ${path}:`, error);
    }
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const posts = await getAllPosts();
  return posts.find((post) => post.slug === slug) || null;
}
