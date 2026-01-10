import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');
type BlogFrontMatter = {
  title?: string;
  summary?: string;
  date?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  content: string;
};

export type BlogMeta = Pick<BlogPost, 'slug' | 'title' | 'summary' | 'date'>;

export function getBlogSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => fileName.replace(/\.md$/, ''));
}

export function getBlogList(): BlogMeta[] {
  return getBlogSlugs().map((slug) => {
    const file = fs.readFileSync(path.join(BLOG_DIR, slug + '.md'), 'utf8');
    const { data } = matter(file);
    const frontMatter = data as BlogFrontMatter;

    return {
      slug,
      title: frontMatter.title ?? 'Untitled',
      summary: frontMatter.summary ?? '',
      date: frontMatter.date ?? '',
    };
  });
}

export function getBlogBySlug(slug: string): BlogPost | null {
  const file = fs.readFileSync(path.join(BLOG_DIR, slug + '.md'), 'utf8');
  const { data, content } = matter(file);
  const frontMatter = data as BlogFrontMatter;

  if (!frontMatter.title) {
    return null;
  }

  return {
    slug,
    title: frontMatter.title,
    summary: frontMatter.summary ?? '',
    date: frontMatter.date ?? '',
    content,
  };
}
