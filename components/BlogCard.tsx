type BlogMeta = { slug: string; title: string; date: string; summary: string };
export default function BlogCard({ post }: { post: BlogMeta }) {
  return (
    <a href={`/blog/${post.slug}`} className="block bg-white rounded-xl shadow p-6 border-t-4 border-dt-pink mb-4 hover:scale-105 transition">
      <h3 className="text-xl font-bold text-dt-purple mb-1">{post.title}</h3>
      <div className="text-xs text-dt-orange mb-2">{post.date}</div>
      <div className="text-neutral-700 mb-2">{post.summary}</div>
      <span className="text-dt-pink font-semibold">Đọc thêm →</span>
    </a>
  );
}
