import { getBlogBySlug } from '../../../lib/blog';
import MarkdownRenderer from '../../../components/MarkdownRenderer';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getBlogBySlug(params.slug);
  return {
    title: post ? post.title : 'Blog',
    description: post ? post.summary : 'Các bài viết về du học Đài Loan và học tiếng Trung',
  };
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = getBlogBySlug(params.slug);
  if (!post) return <div>Không tìm thấy bài viết</div>;
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-dt-purple mb-2">{post.title}</h1>
      <div className="text-xs text-dt-orange mb-4">{post.date}</div>
      <MarkdownRenderer content={post.content} />
    </div>
  );
}
