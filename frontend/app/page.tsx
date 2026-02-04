import Link from 'next/link';
import { fetchStrapi, getStrapiMedia } from '@/lib/strapi';

async function getPosts() {
  try {
    const response = await fetchStrapi('posts', {
      populate: '*',
      sort: 'publishedDate:desc'
    });
    return response.data || [];
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="text-gradient">Nuestro Blog</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Explora las últimas noticias, tutoriales y artículos sobre tecnología y desarrollo.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.length > 0 ? (
            posts.map((post: any) => (
              <article
                key={post.id}
                className="group bg-card-bg border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="aspect-video relative overflow-hidden bg-muted/20">
                    {post.cover ? (
                      <img
                        src={getStrapiMedia(post.cover.url) || ''}
                        alt={post.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-muted">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      {post.category && (
                        <span className="px-3 py-1 text-xs font-semibold text-primary bg-primary/10 rounded-full">
                          {post.category.name}
                        </span>
                      )}
                      <span className="text-xs text-muted">
                        {new Date(post.publishedDate || post.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted line-clamp-3 text-sm">
                      {post.content ? post.content.substring(0, 150) + '...' : 'Sin contenido...'}
                    </p>
                  </div>
                </Link>
              </article>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="bg-card-bg border border-card-border p-8 rounded-2xl max-w-md mx-auto">
                <h3 className="text-xl font-bold mb-2">No hay blogs todavía</h3>
                <p className="text-muted mb-6">
                  Parece que aún no has creado ningún post en Strapi o el servidor está apagado.
                </p>
                <code className="block bg-black/5 dark:bg-white/5 p-4 rounded text-left text-xs mb-6">
                  1. Inicia Strapi: npm run develop<br />
                  2. Crea un Post en el Admin<br />
                  3. Ve a Settings - Roles - Public y activa 'find' para Posts.
                </code>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-card-border py-12">
        <div className="container mx-auto px-6 text-center text-muted text-sm">
          &copy; {new Date().getFullYear()} Mi Increíble Blog. Construido con Next.js y Strapi.
        </div>
      </footer>
    </div>
  );
}
