import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

export function getBlogSlugs() {
  return fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.md')).map(f => f.replace(/\.md$/, ''));
}

export function getBlogList() {
  return getBlogSlugs().map(slug => {
    const { data } = matter(fs.readFileSync(path.join(BLOG_DIR, slug + '.md'), 'utf8'));
    return { slug, ...data };
  });
}

export function getBlogBySlug(slug: string) {
  const file = fs.readFileSync(path.join(BLOG_DIR, slug + '.md'), 'utf8');
  const { data, content } = matter(file);
  return { slug, ...data, content };
}
