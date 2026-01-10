import { getBlogList } from '../../lib/blog';
import BlogCard from '../../components/BlogCard';

export const metadata = {
  title: 'Blog',
  description: 'Các bài viết về du học Đài Loan và học tiếng Trung.',
};

export default function BlogPage() {
  const posts = getBlogList();
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-dt-purple mb-6">Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
