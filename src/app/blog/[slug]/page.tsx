
import { blogData } from '@/data/blog-data';
import { notFound } from 'next/navigation';
import { BlogPostView } from '@/components/blog-post-view';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogData.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return <BlogPostView post={post} />;
}

export async function generateStaticParams() {
    return blogData.map((post) => ({
      slug: post.slug,
    }));
}
