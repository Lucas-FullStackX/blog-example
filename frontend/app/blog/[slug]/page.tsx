import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchStrapi, getStrapiMedia } from '@/lib/strapi';

async function getPost(slug: string) {
    try {
        const response = await fetchStrapi('posts', {
            'filters[slug][$eq]': slug,
            populate: '*'
        });
        return response.data?.[0];
    } catch (error) {
        console.error('Error fetching post:', error);
        return null;
    }
}

export default async function PostPage({ params }: { params: { slug: string } }) {
    const { slug } = await params;
    const post = await getPost(slug);

    if (!post) {
        return notFound();
    }

    return (
        <article className="min-h-screen bg-background pb-20">
            {/* Navigation */}
            <nav className="container mx-auto px-6 py-8">
                <Link
                    href="/"
                    className="inline-flex items-center text-sm font-medium text-muted hover:text-primary transition-colors"
                >
                    &larr; Volver al inicio
                </Link>
            </nav>

            {/* Header */}
            <header className="container mx-auto px-6 max-w-4xl pt-8 pb-12">
                <div className="flex items-center gap-4 mb-6">
                    {post.category && (
                        <span className="px-3 py-1 text-sm font-semibold text-primary bg-primary/10 rounded-full">
                            {post.category.name}
                        </span>
                    )}
                    <span className="text-muted">
                        {new Date(post.publishedDate || post.createdAt).toLocaleDateString(undefined, {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </span>
                </div>

                <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
                    {post.title}
                </h1>

                {post.author && (
                    <div className="flex items-center gap-3">
                        {post.author.avatar ? (
                            <img
                                src={getStrapiMedia(post.author.avatar.url) || ''}
                                alt={post.author.name}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                {post.author.name.charAt(0)}
                            </div>
                        )}
                        <span className="font-medium">{post.author.name}</span>
                    </div>
                )}
            </header>

            {/* Cover Image */}
            {post.cover && (
                <div className="container mx-auto px-6 max-w-5xl mb-16">
                    <div className="aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl">
                        <img
                            src={getStrapiMedia(post.cover.url) || ''}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            )}

            {/* Content */}
            <main className="container mx-auto px-6 max-w-3xl">
                <div className="prose prose-lg dark:prose-invert max-w-none">
                    {/* Simple content render, for real apps use something like react-markdown or Strapi Blocks renderer */}
                    <div className="whitespace-pre-wrap leading-relaxed">
                        {post.content}
                    </div>
                </div>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                    <div className="mt-16 flex flex-wrap gap-2 pt-8 border-t border-card-border">
                        {post.tags.map((tag: any) => (
                            <span
                                key={tag.id}
                                className="px-3 py-1 text-xs font-medium bg-muted/10 border border-card-border rounded-lg text-muted"
                            >
                                #{tag.name}
                            </span>
                        ))}
                    </div>
                )}
            </main>
        </article>
    );
}
